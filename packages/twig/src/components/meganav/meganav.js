import { StatefulComponent, createFocusTrap } from "../../utils";

// Same as the lg breakpoint of the styles, where the bar replaces the burger
const DESKTOP_QUERY = "(min-width: 1024px)";
const RESERVED_IDS = ["more", "search"];
const NOT_LETTER_OR_DIGIT = /[^\p{L}\p{N}]+/gu;
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * A readable id from a label, in any script. Empty for the reserved ids
 */
const toId = (label) => {
  const id = label
    .toLowerCase()
    .replace(NOT_LETTER_OR_DIGIT, "-")
    .replace(/^-+|-+$/g, "");
  return RESERVED_IDS.includes(id) ? "" : id;
};

/**
 * Creates an element, text children are set as text, never as HTML
 */
const el = (tag, attributes = {}, children = []) => {
  const element = document.createElement(tag);
  for (const [key, value] of Object.entries(attributes)) {
    if (value == null || value === false) continue;
    element.setAttribute(key, value === true ? "" : value);
  }
  for (const child of [].concat(children)) {
    if (child == null) continue;
    element.append(
      typeof child === "string" ? document.createTextNode(child) : child
    );
  }
  return element;
};

/**
 * The main navigation with mega menu panels.
 *
 * The server renders every piece in place: the items, their triggers and
 * panels. This class finds them by their data-meganav-* attributes, wherever
 * they are inside the root, and collects the items and their links from the
 * DOM. From that collection it builds what only the client can: the items
 * that don't fit the bar move under "More", and the mobile drawer lists them.
 *
 * @extends StatefulComponent
 */
export default class MegaNav extends StatefulComponent {
  constructor(element) {
    const desktop = window.matchMedia(DESKTOP_QUERY);

    super(element, {
      // The id of the open entry: an item, "more", "search" or null
      open: null,
      isDesktop: desktop.matches,
      visibleCount: Infinity,
      moreSelected: null,
      drawerOpen: false,
      // "language", an item id or null
      nested: null,
    });

    const { dataset } = element;
    this.desktop = desktop;
    this.prefix = dataset.prefix || "ilo";
    this.uid = dataset.id || "meganav";
    this.hoverDelay = {
      open: Number(dataset.hoverOpen ?? 100),
      close: Number(dataset.hoverClose ?? 300),
    };
    this.labels = {
      more: dataset.labelMore || "More",
      overview: dataset.labelOverview || "Overview",
    };
    this.hoverTimer = null;
    this.openedByHover = false;
    this.pointerType = "mouse";

    // Reachable from the outside, e.g. element.megaNav.setDrawerOpen(false)
    element.megaNav = this;
    this.init();
  }

  init() {
    this.collect()
      .renderMore()
      .enableHandlers()
      .registerStateHandlers()
      .observe()
      .measure();

    return this;
  }

  // Collection

  /**
   * Reads the items and their links from the DOM, in page order
   */
  collect() {
    const { prefix, uid } = this;
    this.menu = this.element.querySelector("[data-meganav-menu]");
    this.list = this.menu?.querySelector("ul");
    this.moreItem = this.menu?.querySelector("[data-meganav-more]");
    this.moreButton = this.moreItem?.querySelector("button");
    this.searchButton = this.element.querySelector("[data-meganav-search]");
    this.searchPanel = this.element.querySelector(
      "[data-meganav-search-panel]"
    );
    this.burger = this.element.querySelector("[data-meganav-burger]");
    this.drawerTemplate = this.element.querySelector(
      "template[data-meganav-drawer]"
    );

    const seen = new Set();
    this.items = Array.from(
      this.menu?.querySelectorAll("[data-meganav-item]") ?? []
    ).map((node, index) => {
      const label = node.dataset.label ?? "";
      let id = node.dataset.id || toId(label) || `item-${index + 1}`;
      if (seen.has(id)) id = `${id}-${index + 1}`;
      seen.add(id);

      const toggle = node.querySelector(
        "[data-meganav-toggle], [data-meganav-trigger]"
      );
      const panel = node.querySelector("[data-meganav-panel]");
      const groups = Array.from(
        panel?.querySelectorAll("[data-meganav-links]") ?? []
      )
        .map((group) => ({
          title: group.dataset.title,
          links: Array.from(group.querySelectorAll("a[href]")).map((link) => ({
            href: link.getAttribute("href"),
            label: link.dataset.label || link.textContent.trim(),
            target: link.getAttribute("target"),
          })),
        }))
        .filter((group) => group.links.length > 0);

      if (toggle && panel) {
        toggle.id = `${uid}-${id}-toggle`;
        panel.id = `${uid}-${id}-panel`;
        toggle.setAttribute("aria-controls", panel.id);
      }

      return {
        id,
        label,
        href: node.dataset.href ?? "",
        node,
        link: node.querySelector("[data-meganav-link]"),
        toggle,
        panel,
        groups,
      };
    });

    if (this.moreButton) {
      this.moreButton.id = `${uid}-more-toggle`;
      this.morePanel = el("div", {
        id: `${uid}-more-panel`,
        class: `${prefix}--mega-nav-panel ${prefix}--mega-nav-more`,
        hidden: true,
      });
      this.moreButton.setAttribute("aria-controls", this.morePanel.id);
    }

    if (this.searchButton && this.searchPanel) {
      this.searchButton.id = `${uid}-search-toggle`;
      this.searchPanel.id = `${uid}-search-panel`;
      this.searchButton.setAttribute("aria-controls", this.searchPanel.id);
    }

    return this;
  }

  // Overflow

  observe() {
    // Measured in the next frame, measuring changes the observed layout
    this.resizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(this.measureFrame);
      this.measureFrame = requestAnimationFrame(() => this.measure());
    });
    if (this.menu) this.resizeObserver.observe(this.menu);
    for (const item of this.items) this.resizeObserver.observe(item.node);

    this.desktop.addEventListener("change", (event) => {
      this.state.isDesktop = event.matches;
    });

    return this;
  }

  /**
   * Hides the items that don't fit the bar, they are listed under "More"
   */
  measure() {
    const { menu } = this;
    if (!this.state.isDesktop || !menu?.clientWidth) return this;

    const widths = this.items.map((item) => item.node.offsetWidth);
    const styles = getComputedStyle(menu);
    const available =
      menu.clientWidth -
      parseFloat(styles.paddingLeft) -
      parseFloat(styles.paddingRight);
    const total = widths.reduce((sum, width) => sum + width, 0);

    let fitting = this.items.length;
    if (total > available) {
      let used = this.moreItem?.offsetWidth ?? 0;
      fitting = 0;
      for (const width of widths) {
        if (used + width > available) break;
        used += width;
        fitting++;
      }
    }

    this.state.visibleCount = fitting;
    // Until now the CSS keeps the items invisible, they appear in place
    menu.dataset.measured = "";

    return this;
  }

  /**
   * The collected items without their DOM nodes: id, label, href and the
   * groups of links
   */
  get publicItems() {
    return this.items.map(({ id, label, href, groups }) => ({
      id,
      label,
      href,
      groups,
    }));
  }

  get hiddenItems() {
    return this.items.slice(this.state.visibleCount);
  }

  isHidden(item) {
    return this.items.indexOf(item) >= this.state.visibleCount;
  }

  updateVisible() {
    const { prefix } = this;
    for (const item of this.items) {
      const hidden = this.isHidden(item);
      item.node.classList.toggle(`${prefix}--mega-nav__item--hidden`, hidden);
      item.node.toggleAttribute("aria-hidden", hidden);
      if (hidden) item.node.setAttribute("aria-hidden", "true");
    }

    const hasMore = this.hiddenItems.length > 0;
    this.moreItem?.classList.toggle(
      `${prefix}--mega-nav__item--hidden`,
      !hasMore
    );
    if (hasMore) this.moreItem?.removeAttribute("aria-hidden");
    else this.moreItem?.setAttribute("aria-hidden", "true");

    const open = this.items.find((item) => item.id === this.state.open);
    if (open && this.isHidden(open)) this.state.open = null;
    if (!hasMore && this.state.open === "more") this.state.open = null;

    return this.renderMore();
  }

  // "More"

  /**
   * The hidden items on the start side, the selected item's links on the end side
   */
  renderMore() {
    const { prefix, uid, morePanel } = this;
    if (!morePanel) return this;

    const moreClass = `${prefix}--mega-nav-more`;
    const items = this.hiddenItems;
    const withLinks = items.filter((item) => item.groups.length > 0);
    const selected =
      withLinks.find((item) => item.id === this.state.moreSelected) ??
      withLinks[0];
    const mainId = `${uid}-more-main-panel`;
    // The entries are rebuilt, focus goes back to the same entry
    const focusedId = morePanel.contains(document.activeElement)
      ? document.activeElement.dataset.id
      : null;

    const entries = items.map((item) =>
      el("li", {}, [
        item.groups.length > 0
          ? el(
              "button",
              {
                type: "button",
                class: `${moreClass}__entry${item === selected ? ` ${moreClass}__entry--selected` : ""}`,
                "aria-expanded": String(item === selected),
                "aria-controls": mainId,
                "data-id": item.id,
              },
              [item.label, el("span", { class: `${moreClass}__entry-icon` })]
            )
          : el(
              "a",
              { class: `${moreClass}__entry`, href: item.href },
              item.label
            ),
      ])
    );

    morePanel.replaceChildren(
      el("div", { class: `${moreClass}__items` }, [
        el("p", { class: `${moreClass}__title` }, this.labels.more),
        el("ul", { class: `${moreClass}__list` }, entries),
      ]),
      ...(selected
        ? [
            el(
              "div",
              {
                id: mainId,
                class: `${moreClass}__main ${prefix}--mega-nav-column`,
              },
              selected.groups.map((group) => this.renderLinks(group))
            ),
          ]
        : [])
    );

    if (focusedId) {
      morePanel
        .querySelector(`button[data-id="${CSS.escape(focusedId)}"]`)
        ?.focus();
    }
    if (items.length > 0 && !morePanel.isConnected) {
      this.moreItem.append(morePanel);
    }
    if (this.state.open === "more") this.positionPanel(morePanel);

    return this;
  }

  renderLinks(group) {
    const linksClass = `${this.prefix}--mega-nav-links`;
    return el("div", { class: linksClass }, [
      group.title
        ? el("p", { class: `${linksClass}__title` }, group.title)
        : null,
      el(
        "ul",
        { class: `${linksClass}__list` },
        group.links.map((link) =>
          el("li", { class: `${linksClass}__item` }, [
            el(
              "a",
              {
                class: `${linksClass}__link`,
                href: link.href,
                target: link.target,
              },
              link.label
            ),
          ])
        )
      ),
    ]);
  }

  // Open state

  toggle(id) {
    clearTimeout(this.hoverTimer);
    this.openedByHover = false;
    this.state.open = this.state.open === id ? null : id;
  }

  hoverHandlers(id) {
    return {
      pointerenter: (event) => {
        if (event.pointerType !== "mouse") return;

        clearTimeout(this.hoverTimer);
        if (this.state.open === id) return;

        const show = () => {
          this.openedByHover = true;
          this.state.open = id;
        };

        // Moving to another item while a panel is open doesn't wait
        if (this.state.open) show();
        else this.hoverTimer = setTimeout(show, this.hoverDelay.open);
      },
      pointerleave: (event) => {
        if (event.pointerType !== "mouse") return;

        clearTimeout(this.hoverTimer);
        // A panel opened with a click stays open until it's closed
        if (!this.openedByHover) return;

        this.hoverTimer = setTimeout(() => {
          if (this.state.open === id) this.state.open = null;
        }, this.hoverDelay.close);
      },
    };
  }

  enableHandlers() {
    for (const item of this.items) {
      if (!item.toggle || !item.panel) continue;

      const hover = this.hoverHandlers(item.id);
      const targets = [item.link, item.toggle, item.panel].filter(Boolean);
      for (const target of targets) {
        target.addEventListener("pointerenter", (event) => {
          if (!this.isHidden(item)) hover.pointerenter(event);
        });
        target.addEventListener("pointerleave", hover.pointerleave);
      }

      item.toggle.addEventListener("click", () => this.toggle(item.id));

      // On touch, the first tap on the link opens the panel. Keyboard clicks have no detail
      item.link?.addEventListener("pointerdown", (event) => {
        this.pointerType = event.pointerType;
      });
      item.link?.addEventListener("click", (event) => {
        if (
          this.state.open !== item.id &&
          event.detail > 0 &&
          this.pointerType === "touch"
        ) {
          event.preventDefault();
          this.toggle(item.id);
        }
      });
    }

    this.moreButton?.addEventListener("click", () => this.toggle("more"));
    this.morePanel?.addEventListener("click", (event) => {
      const entry = event.target.closest("button[data-id]");
      if (entry) this.state.moreSelected = entry.dataset.id;
    });
    this.searchButton?.addEventListener("click", () => this.toggle("search"));
    this.burger?.addEventListener("click", () => {
      this.state.drawerOpen = true;
    });

    document.addEventListener("pointerdown", (event) => {
      if (this.state.open && !this.element.contains(event.target)) {
        this.state.open = null;
      }
    });

    document.addEventListener("keydown", (event) => {
      const { open } = this.state;
      if (event.key !== "Escape" || !open) return;

      if (this.element.contains(document.activeElement)) {
        this.toggleFor(open)?.focus();
      }
      this.state.open = null;
    });

    window.addEventListener("resize", () => {
      const panel = this.panelFor(this.state.open);
      if (panel) this.positionPanel(panel);
    });

    return this;
  }

  toggleFor(id) {
    if (id === "more") return this.moreButton;
    if (id === "search") return this.searchButton;
    return this.items.find((item) => item.id === id)?.toggle;
  }

  panelFor(id) {
    if (id === "more") return this.morePanel;
    if (id === "search") return this.searchPanel;
    return this.items.find((item) => item.id === id)?.panel;
  }

  /**
   * Aligns an open panel under its item, kept inside the bar
   */
  positionPanel(panel) {
    const bar = panel.offsetParent;
    const item = panel.closest("li");
    if (!(bar instanceof HTMLElement) || !item) return;

    const styles = getComputedStyle(bar);
    const isRtl = styles.direction === "rtl";
    const paddingStart = parseFloat(
      isRtl ? styles.paddingRight : styles.paddingLeft
    );
    const paddingEnd = parseFloat(
      isRtl ? styles.paddingLeft : styles.paddingRight
    );
    const barRect = bar.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    const start = isRtl
      ? barRect.right - itemRect.right
      : itemRect.left - barRect.left;
    const max = barRect.width - paddingEnd - panel.offsetWidth;

    panel.style.setProperty(
      "--ilo-mega-nav-panel-offset",
      `${Math.max(paddingStart, Math.min(start, max))}px`
    );
  }

  renderOpen(open) {
    const { prefix } = this;
    const openClass = `${prefix}--mega-nav__item--open`;

    for (const item of this.items) {
      if (!item.panel) continue;
      const isOpen = open === item.id && !this.isHidden(item);
      item.node.classList.toggle(openClass, isOpen);
      item.toggle.setAttribute("aria-expanded", String(isOpen));
      item.panel.hidden = !isOpen;
      if (isOpen) this.positionPanel(item.panel);
    }

    if (this.moreButton) {
      const isOpen = open === "more";
      this.moreItem.classList.toggle(openClass, isOpen);
      this.moreButton.setAttribute("aria-expanded", String(isOpen));
      this.morePanel.hidden = !isOpen;
      if (isOpen) this.positionPanel(this.morePanel);
    }

    if (this.searchButton) {
      const isOpen = open === "search";
      this.searchButton.classList.toggle(
        `${prefix}--mega-nav__search--open`,
        isOpen
      );
      this.searchButton.setAttribute("aria-expanded", String(isOpen));
      this.searchPanel.hidden = !isOpen;
      if (isOpen) this.searchPanel.querySelector("input")?.focus();
    }
  }

  registerStateHandlers() {
    this.registerStateHandler("open", (open) => this.renderOpen(open));
    this.registerStateHandler("visibleCount", () => this.updateVisible());
    this.registerStateHandler("moreSelected", () => this.renderMore());
    this.registerStateHandler("isDesktop", () => {
      this.state.open = null;
      this.state.drawerOpen = false;
      this.measure();
    });
    this.registerStateHandler("drawerOpen", (isOpen) =>
      this.renderDrawer(isOpen)
    );
    this.registerStateHandler("nested", (nested) => this.renderNested(nested));

    return this;
  }

  // Mobile drawer

  /**
   * Renders the drawer from its template on first use, its menu from the collected items
   */
  createDrawer() {
    if (this.drawer || !this.drawerTemplate) return this.drawer;

    const { prefix } = this;
    const mobileClass = `${prefix}--nav-mobile`;
    const menuClass = `${prefix}--nav-mobile-menu`;
    const content = this.drawerTemplate.content.cloneNode(true);

    this.drawer = content.querySelector("[data-meganav-drawer-main]");
    this.nestedDrawer = content.querySelector("[data-meganav-drawer-nested]");
    this.languagesTemplate = content.querySelector(
      "template[data-meganav-languages]"
    );

    this.drawer.querySelector("[data-meganav-drawer-menu]").replaceChildren(
      ...this.items.map((item) =>
        item.groups.length > 0
          ? el("li", {}, [
              el(
                "button",
                {
                  type: "button",
                  class: `${mobileClass}__more`,
                  "aria-expanded": "false",
                  "data-meganav-nested": item.id,
                },
                [
                  item.label,
                  el("span", { class: `${mobileClass}__more__icon` }),
                ]
              ),
            ])
          : el("li", { class: `${menuClass}__item` }, [
              el(
                "a",
                { class: `${menuClass}__link`, href: item.href },
                item.label
              ),
            ])
      )
    );

    document.body.append(this.drawer, this.nestedDrawer);

    for (const drawer of [this.drawer, this.nestedDrawer]) {
      drawer.addEventListener("click", (event) => {
        if (event.target.closest("[data-meganav-close]")) {
          this.state.drawerOpen = false;
        } else if (event.target.closest("[data-meganav-back]")) {
          this.state.nested = null;
        } else {
          const button = event.target.closest("[data-meganav-nested]");
          if (button) this.state.nested = button.dataset.meganavNested;
        }
      });
      drawer.addEventListener("keydown", (event) => {
        createFocusTrap(event, drawer.querySelectorAll(FOCUSABLE), () => {
          if (this.state.nested) this.state.nested = null;
          else this.state.drawerOpen = false;
        });
      });
    }

    // The search field in the drawer is a component of its own
    for (const behavior of Object.values(window.Drupal?.behaviors ?? {})) {
      behavior.attach?.(this.drawer);
    }

    return this.drawer;
  }

  showDrawer(drawer, isOpen) {
    drawer.classList.toggle(`${this.prefix}--nav-mobile-drawer--open`, isOpen);
    drawer.setAttribute("aria-hidden", String(!isOpen));
    if (isOpen) drawer.setAttribute("tabindex", "-1");
    else drawer.removeAttribute("tabindex");
  }

  /**
   * Opens or closes the mobile menu, for a mobile menu of your own
   */
  setDrawerOpen(isOpen) {
    this.state.drawerOpen = isOpen;
  }

  renderDrawer(isOpen) {
    const drawer = isOpen ? this.createDrawer() : this.drawer;
    this.burger?.setAttribute("aria-expanded", String(isOpen));

    // Without parts/drawer.twig a mobile menu of your own listens to this
    this.element.dispatchEvent(
      new CustomEvent("meganav:drawer", {
        bubbles: true,
        detail: { open: isOpen, items: this.publicItems, megaNav: this },
      })
    );
    if (!drawer) {
      if (!isOpen && this.state.isDesktop === false) this.burger?.focus();
      return;
    }

    this.showDrawer(drawer, isOpen);
    if (isOpen) drawer.focus();
    else {
      this.state.nested = null;
      if (this.state.isDesktop === false) this.burger?.focus();
    }
  }

  renderNested(nested) {
    const { prefix } = this;
    const previous = this.lastNested;
    this.lastNested = nested;
    if (!this.nestedDrawer) return;

    const menuClass = `${prefix}--nav-mobile-menu`;
    const title = this.nestedDrawer.querySelector(
      "[data-meganav-nested-title]"
    );
    const content = this.nestedDrawer.querySelector(
      "[data-meganav-nested-content]"
    );
    const item = this.items.find((entry) => entry.id === nested);

    for (const button of this.drawer.querySelectorAll(
      "[data-meganav-nested]"
    )) {
      button.setAttribute(
        "aria-expanded",
        String(button.dataset.meganavNested === nested)
      );
    }

    if (nested === "language" && this.languagesTemplate) {
      title.textContent = this.languagesTemplate.dataset.title ?? "";
      content.replaceChildren(this.languagesTemplate.content.cloneNode(true));
    } else if (item) {
      const link = (href, label, target) =>
        el("li", { class: `${menuClass}__item` }, [
          el("a", { class: `${menuClass}__link`, href, target }, label),
        ]);

      title.textContent = item.label;
      content.replaceChildren(
        el("ul", { class: menuClass }, [link(item.href, this.labels.overview)]),
        ...item.groups.map((group) =>
          el(
            "ul",
            { class: menuClass },
            group.links.map((entry) =>
              link(entry.href, entry.label, entry.target)
            )
          )
        )
      );
    }

    this.showDrawer(this.nestedDrawer, !!nested);
    if (nested) this.nestedDrawer.focus();
    else {
      // Back to the button that opened it
      this.drawer
        .querySelector(`[data-meganav-nested="${CSS.escape(previous ?? "")}"]`)
        ?.focus();
    }
  }
}
