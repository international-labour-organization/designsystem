import {
  StatefulComponent,
  createBreakpointObserver,
  createDataFinder,
  createFocusTrap,
  setHidden,
} from "../../utils";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Finds a MegaNav part by its `data-meganav-<name>` attribute
const find = createDataFinder("meganav");

/**
 * Clones a row from a template and fills its link or button
 *
 * @param {HTMLTemplateElement} template - The template holding the row
 * @param {string} label - The label of the row
 * @param {string|null} href - The URL, for links
 * @param {string|null} target - The link target
 * @param {string|null} current - The `aria-current` value
 * @returns {HTMLElement} The row
 */
const row = (template, label, href, target, current) => {
  const node = template.content.firstElementChild.cloneNode(true);
  const control = node.querySelector("a, button");
  control.prepend(label);
  if (href != null) control.setAttribute("href", href);
  if (target) control.setAttribute("target", target);
  if (current) control.setAttribute("aria-current", current);
  return node;
};

/**
 * The MegaNav component. The markup is rendered by the Twig parts, this class
 * measures which items fit, fills the "More" panel and builds the mobile drawer.
 *
 * @extends StatefulComponent
 */
export default class MegaNav extends StatefulComponent {
  /**
   * Creates a new MegaNav instance
   *
   * @param {HTMLElement} element - The root element of the MegaNav
   */
  constructor(element) {
    // Initialize state for our component
    const initialState = {
      // The open entry: an item, this.more, this.search or null
      open: null,
      isDesktop: true,
      visibleCount: Infinity,
      // The item whose links "More" shows
      selected: null,
      drawerOpen: false,
      // An item, "language" or null
      nested: null,
    };

    // Initial state must be passed to the constructor for the StatefulComponent to work
    super(element, initialState);

    const { dataset } = element;
    this.classes = {
      hidden: "ilo--mega-nav__item--hidden",
      open: "ilo--mega-nav__item--open",
      searchOpen: "ilo--mega-nav__search--open",
      selected: "ilo--mega-nav-more__entry--selected",
      drawerOpen: "ilo--nav-mobile-drawer--open",
    };
    this.delay = {
      open: Number(dataset.hoverOpen ?? 100),
      close: Number(dataset.hoverClose ?? 300),
    };

    // Placeholders for DOM references for elements that haven't been added to the DOM yet
    this.drawer = null;
    this.nestedDrawer = null;

    // Set up a breakpoint observer to track viewport size changes
    this.breakpointObserver = createBreakpointObserver((breakpoint) => {
      this.state.isDesktop = ["xl", "xxl"].includes(breakpoint);
    });

    element.megaNav = this;
    this.init();
  }

  /**
   * Initializes the component by caching DOM references, enabling handlers,
   * registering state handlers, starting the observers and measuring the menu
   *
   * @returns {MegaNav} The instance for method chaining
   */
  init = () => {
    this.cacheDomReferences()
      .enableHandlers()
      .registerStateHandlers()
      .startBreakpointObserver()
      .startResizeObserver()
      .measure();

    return this;
  };

  /**
   * Starts the breakpoint observer
   *
   * @returns {MegaNav} The instance for method chaining
   */
  startBreakpointObserver = () => {
    this.breakpointObserver.start();
    return this;
  };

  /**
   * Caches references to the parts, and builds the "More" rows of the items
   *
   * @returns {MegaNav} The instance for method chaining
   */
  cacheDomReferences = () => {
    const { element } = this;
    this.menu = find(element, "menu");
    this.burger = find(element, "burger");
    this.drawerTemplate = element.querySelector(
      "template[data-meganav-drawer]"
    );

    this.items = Array.from(
      this.menu?.querySelectorAll("[data-meganav-item]") ?? []
    ).map((node) => {
      const panel = find(node, "panel");
      return {
        node,
        label: node.dataset.label ?? "",
        href: node.dataset.href ?? "",
        current: node
          .querySelector(":scope > [aria-current]")
          ?.getAttribute("aria-current"),
        link: find(node, "link"),
        toggle: node.querySelector(
          "[data-meganav-toggle], [data-meganav-trigger]"
        ),
        panel,
        groups: Array.from(
          panel?.querySelectorAll("[data-meganav-links]") ?? []
        ).filter((group) => group.querySelector("a[href]")),
      };
    });

    const more = find(this.menu, "more");
    if (more) {
      this.more = {
        node: more,
        toggle: find(more, "more-toggle"),
        panel: find(more, "more-panel"),
        main: find(more, "more-main"),
      };
      const list = find(more, "more-list");
      for (const item of this.items) {
        const hasLinks = item.groups.length > 0;
        item.moreRow = row(
          find(more, hasLinks ? "more-entry" : "more-link"),
          item.label,
          hasLinks ? null : item.href,
          null,
          item.current
        );
        item.moreRow.hidden = true;
        item.moreRow.querySelector("button")?.addEventListener("click", () => {
          this.state.selected = item;
        });
        list.append(item.moreRow);
      }
    }

    const searchToggle = find(element, "search");
    if (searchToggle) {
      this.search = {
        toggle: searchToggle,
        panel: find(element, "search-panel"),
      };
    }

    this.entries = [
      ...this.items.filter((item) => item.toggle && item.panel),
      this.more,
      this.search,
    ].filter(Boolean);

    return this;
  };

  /**
   * Collects the links of an item's panel, one list per group
   *
   * @param {Object} item - The item
   * @returns {Array<Array<Object>>} The links of each group
   */
  links = (item) =>
    item.groups.map((group) =>
      Array.from(group.querySelectorAll("a[href]"), (link) => ({
        href: link.getAttribute("href"),
        label: link.dataset.label || link.textContent.trim(),
        target: link.getAttribute("target"),
        current: link.getAttribute("aria-current"),
      }))
    );

  /**
   * Measures the menu again when it or one of its items changes size
   *
   * @returns {MegaNav} The instance for method chaining
   */
  startResizeObserver = () => {
    // Next frame, measuring changes the observed layout
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(this.frame);
      this.frame = requestAnimationFrame(() => this.measure());
    });
    if (this.menu) observer.observe(this.menu);
    for (const item of this.items) observer.observe(item.node);

    return this;
  };

  /**
   * Counts how many items fit in the menu on desktop, the others go to "More"
   *
   * @returns {MegaNav} The instance for method chaining
   */
  measure = () => {
    const { menu } = this;
    if (!this.state.isDesktop || !menu?.clientWidth) return this;

    const widths = this.items.map((item) => item.node.offsetWidth);
    const styles = getComputedStyle(menu);
    const available =
      menu.clientWidth -
      parseFloat(styles.paddingLeft) -
      parseFloat(styles.paddingRight);

    let fitting = this.items.length;
    if (widths.reduce((sum, width) => sum + width, 0) > available) {
      let used = this.more?.node.offsetWidth ?? 0;
      fitting = 0;
      for (const width of widths) {
        if (used + width > available) break;
        used += width;
        fitting++;
      }
    }

    this.state.visibleCount = fitting;
    // The CSS keeps the items invisible until measured
    menu.dataset.measured = "";

    return this;
  };

  /**
   * Whether an item is moved to "More"
   *
   * @param {Object} item - The item
   * @returns {boolean} True when the item doesn't fit in the menu
   */
  isHidden = (item) => this.items.indexOf(item) >= this.state.visibleCount;

  /**
   * Shows the items that fit, and their "More" rows for the others
   */
  updateVisible = () => {
    const { classes, more } = this;
    let hasMore = false;

    for (const item of this.items) {
      const hidden = this.isHidden(item);
      hasMore ||= hidden;
      item.node.classList.toggle(classes.hidden, hidden);
      setHidden(item.node, hidden);
      if (item.moreRow) item.moreRow.hidden = !hidden;
    }

    if (more) {
      more.node.classList.toggle(classes.hidden, !hasMore);
      setHidden(more.node, !hasMore);
    }

    const { open } = this.state;
    if ((open === more && !hasMore) || this.isHidden(open)) {
      this.state.open = null;
    }
    this.renderSelected();
  };

  /**
   * Shows the links of the selected item in the "More" panel
   */
  renderSelected = () => {
    if (!this.more) return;

    const withLinks = this.items.filter(
      (item) => this.isHidden(item) && item.groups.length > 0
    );
    const selected = withLinks.includes(this.state.selected)
      ? this.state.selected
      : withLinks[0];

    for (const item of withLinks) {
      const button = item.moreRow.querySelector("button");
      button.classList.toggle(this.classes.selected, item === selected);
      button.setAttribute("aria-expanded", item === selected);
    }

    this.more.main.replaceChildren(
      ...(selected?.groups.map((group) => group.cloneNode(true)) ?? [])
    );
    this.more.main.hidden = !selected;
  };

  /**
   * Opens an entry, or closes it when it's open
   *
   * @param {Object} entry - An item, this.more or this.search
   */
  toggle = (entry) => {
    clearTimeout(this.timer);
    this.openedByHover = false;
    this.state.open = this.state.open === entry ? null : entry;
  };

  /**
   * Opens an item's panel on mouse hover, after a delay, and closes it on leave
   *
   * @param {Object} item - The item
   */
  enableHover = (item) => {
    const enter = (event) => {
      if (event.pointerType !== "mouse" || this.isHidden(item)) return;
      clearTimeout(this.timer);
      if (this.state.open === item) return;

      const show = () => {
        this.openedByHover = true;
        this.state.open = item;
      };
      if (this.state.open) {
        show();
      } else {
        this.timer = setTimeout(show, this.delay.open);
      }
    };

    const leave = (event) => {
      if (event.pointerType !== "mouse") return;
      clearTimeout(this.timer);
      if (!this.openedByHover) return;

      this.timer = setTimeout(() => {
        if (this.state.open === item) this.state.open = null;
      }, this.delay.close);
    };

    for (const target of [item.link, item.toggle, item.panel]) {
      target?.addEventListener("pointerenter", enter);
      target?.addEventListener("pointerleave", leave);
    }
  };

  /**
   * Enables event listeners for user interactions
   *
   * @returns {MegaNav} The instance for method chaining
   */
  enableHandlers = () => {
    for (const entry of this.entries) {
      entry.toggle.addEventListener("click", () => this.toggle(entry));
    }

    for (const item of this.items) {
      if (!item.panel) continue;
      this.enableHover(item);

      // On touch, the first tap on the link opens the panel. Keyboard clicks have no detail
      item.link?.addEventListener("pointerdown", (event) => {
        this.pointerType = event.pointerType;
      });
      item.link?.addEventListener("click", (event) => {
        if (
          this.state.open !== item &&
          event.detail > 0 &&
          this.pointerType === "touch"
        ) {
          event.preventDefault();
          this.toggle(item);
        }
      });
    }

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

      if (this.element.contains(document.activeElement)) open.toggle.focus();
      this.state.open = null;
    });

    // No relatedTarget: the focus left the window, clicks close on pointerdown
    this.element.addEventListener("focusout", (event) => {
      const { open } = this.state;
      const next = event.relatedTarget;
      if (!open || !(next instanceof Node)) return;
      const parts = [open.node, open.toggle, open.panel];
      if (parts.some((part) => part?.contains(next))) return;
      this.state.open = null;
    });

    window.addEventListener("resize", () => {
      const { open } = this.state;
      if (open && open !== this.search) this.position(open.panel);
    });

    return this;
  };

  /**
   * Aligns a panel with its item, kept inside the bar
   *
   * @param {HTMLElement} panel - The panel to position
   */
  position = (panel) => {
    const bar = panel.offsetParent;
    const item = panel.closest("li");
    if (!(bar instanceof HTMLElement) || !item) return;

    const styles = getComputedStyle(bar);
    const isRtl = styles.direction === "rtl";
    const start = parseFloat(isRtl ? styles.paddingRight : styles.paddingLeft);
    const end = parseFloat(isRtl ? styles.paddingLeft : styles.paddingRight);
    const barRect = bar.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    const offset = isRtl
      ? barRect.right - itemRect.right
      : itemRect.left - barRect.left;
    const max = barRect.width - end - panel.offsetWidth;

    panel.style.setProperty(
      "--ilo-mega-nav-panel-offset",
      `${Math.max(start, Math.min(offset, max))}px`
    );
  };

  /**
   * Shows the open entry's panel and hides the others
   *
   * @param {Object|null} open - The open entry
   */
  renderOpen = (open) => {
    for (const entry of this.entries) {
      const isOpen = entry === open;
      entry.node?.classList.toggle(this.classes.open, isOpen);
      entry.toggle.setAttribute("aria-expanded", isOpen);
      entry.panel.hidden = !isOpen;
      if (isOpen && entry !== this.search) this.position(entry.panel);
    }

    if (this.search) {
      const isOpen = open === this.search;
      this.search.toggle.classList.toggle(this.classes.searchOpen, isOpen);
      if (isOpen) this.search.panel.querySelector("input")?.focus();
    }
  };

  /**
   * Registers handlers for state changes
   *
   * @returns {MegaNav} The instance for method chaining
   */
  registerStateHandlers = () => {
    this.registerStateHandler("open", (open) => this.renderOpen(open));
    this.registerStateHandler("visibleCount", () => this.updateVisible());
    this.registerStateHandler("selected", () => this.renderSelected());
    this.registerStateHandler("isDesktop", () => {
      this.state.open = null;
      this.state.drawerOpen = false;
      this.measure();
    });
    this.registerStateHandler("drawerOpen", (isOpen) =>
      this.renderDrawer(isOpen)
    );
    this.registerStateHandler("nested", (nested) => {
      this.renderNested(nested, this.previousNested);
      this.previousNested = nested;
    });

    return this;
  };

  /**
   * Builds the mobile drawers from their template, the first time they open
   *
   * @returns {HTMLElement|null} The main drawer
   */
  createDrawer = () => {
    if (this.drawer || !this.drawerTemplate) return this.drawer;

    const content = this.drawerTemplate.content.cloneNode(true);
    const entryTemplate = find(content, "drawer-entry");
    this.linkTemplate = find(content, "drawer-link");
    this.languagesTemplate = find(content, "languages");
    this.drawer = find(content, "drawer-main");
    this.nestedDrawer = find(content, "drawer-nested");

    const menu = find(this.drawer, "drawer-menu");
    this.drawerList = menu.cloneNode(false);
    this.drawerList.removeAttribute("data-meganav-drawer-menu");

    for (const item of this.items) {
      const hasLinks = item.groups.length > 0;
      const node = hasLinks
        ? row(entryTemplate, item.label, null, null, item.current)
        : row(this.linkTemplate, item.label, item.href, null, item.current);
      if (hasLinks) {
        item.drawerButton = node.querySelector("button");
        item.drawerButton.addEventListener("click", () => {
          this.state.nested = item;
        });
      }
      menu.append(node);
    }

    this.languageButton = find(this.drawer, "language");
    this.languageButton?.addEventListener("click", () => {
      this.state.nested = "language";
    });

    for (const drawer of [this.drawer, this.nestedDrawer]) {
      drawer.addEventListener("click", (event) => {
        if (event.target.closest("[data-meganav-close]")) {
          this.state.drawerOpen = false;
        } else if (event.target.closest("[data-meganav-back]")) {
          this.state.nested = null;
        }
      });
      drawer.addEventListener("keydown", (event) => {
        createFocusTrap(event, drawer.querySelectorAll(FOCUSABLE), () => {
          if (this.state.nested) {
            this.state.nested = null;
          } else {
            this.state.drawerOpen = false;
          }
        });
      });
    }

    document.body.append(this.drawer, this.nestedDrawer);

    // Starts the components inside the drawer, the loop is for Storybook
    const { Drupal, drupalSettings } = window;
    if (Drupal?.attachBehaviors) {
      Drupal.attachBehaviors(this.drawer, drupalSettings);
    } else {
      for (const behavior of Object.values(Drupal?.behaviors ?? {})) {
        try {
          behavior.attach?.(this.drawer, drupalSettings ?? {});
        } catch (error) {
          console.error(error);
        }
      }
    }

    return this.drawer;
  };

  /**
   * Opens or closes a drawer
   *
   * @param {HTMLElement} drawer - The drawer
   * @param {boolean} isOpen - Whether the drawer is open
   */
  showDrawer = (drawer, isOpen) => {
    drawer.classList.toggle(this.classes.drawerOpen, isOpen);
    drawer.setAttribute("aria-hidden", !isOpen);
    if (isOpen) {
      drawer.setAttribute("tabindex", "-1");
    } else {
      drawer.removeAttribute("tabindex");
    }
  };

  /**
   * Opens or closes the main drawer, and dispatches the `meganav:drawer` event
   *
   * @param {boolean} isOpen - Whether the drawer is open
   */
  renderDrawer = (isOpen) => {
    const drawer = isOpen ? this.createDrawer() : this.drawer;
    this.burger?.setAttribute("aria-expanded", isOpen);

    this.element.dispatchEvent(
      new CustomEvent("meganav:drawer", {
        bubbles: true,
        detail: { open: isOpen, megaNav: this },
      })
    );

    if (drawer) {
      this.showDrawer(drawer, isOpen);
      if (isOpen) {
        drawer.focus();
      } else {
        this.state.nested = null;
      }
    }
    if (!isOpen && this.state.isDesktop === false) this.burger?.focus();
  };

  /**
   * Shows the links of an item, or the languages, in the nested drawer
   *
   * @param {Object|string|null} nested - An item, "language" or null
   * @param {Object|string|null} previous - The previously nested entry
   */
  renderNested = (nested, previous) => {
    if (!this.nestedDrawer) return;

    const buttonOf = (entry) =>
      entry === "language" ? this.languageButton : entry?.drawerButton;
    buttonOf(previous)?.setAttribute("aria-expanded", false);
    buttonOf(nested)?.setAttribute("aria-expanded", true);

    const title = find(this.nestedDrawer, "nested-title");
    const content = find(this.nestedDrawer, "nested-content");

    if (nested === "language") {
      title.textContent = this.languagesTemplate?.dataset.title ?? "";
      content.replaceChildren(this.languagesTemplate.content.cloneNode(true));
    } else if (nested) {
      const list = (links) => {
        const node = this.drawerList.cloneNode(false);
        for (const link of links) {
          node.append(
            row(
              this.linkTemplate,
              link.label,
              link.href,
              link.target,
              link.current
            )
          );
        }
        return node;
      };
      title.textContent = nested.label;
      content.replaceChildren(
        list([
          {
            label: this.drawerTemplate.dataset.overview,
            href: nested.href,
            current: nested.current === "page" ? "page" : null,
          },
        ]),
        ...this.links(nested).map(list)
      );
    }

    this.showDrawer(this.nestedDrawer, !!nested);
    if (nested) {
      this.nestedDrawer.focus();
    } else {
      buttonOf(previous)?.focus();
    }
  };
}
