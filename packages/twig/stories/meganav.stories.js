import MegaNav from "../src/components/meganav/meganav.twig";
import MegaNavPatterns from "../src/components/meganav/meganav.component.yml";
import DefaultTemplate from "./meganav/default.twig";
import MinimalTemplate from "./meganav/minimal.twig";
import TransparentTemplate from "./meganav/transparent.twig";
import AlternativeTemplate from "./meganav/alternative.twig";
import CustomShellTemplate from "./meganav/customshell.twig";
import CustomMenuTemplate from "./meganav/custommenu.twig";
import CustomMobileTemplate from "./meganav/custommobile.twig";
import DefaultSource from "./meganav/default.twig?raw";
import ItemsSource from "./meganav/items.twig?raw";
import MinimalSource from "./meganav/minimal.twig?raw";
import TransparentSource from "./meganav/transparent.twig?raw";
import AlternativeSource from "./meganav/alternative.twig?raw";
import CustomShellSource from "./meganav/customshell.twig?raw";
import CustomMenuSource from "./meganav/custommenu.twig?raw";
import CustomMobileSource from "./meganav/custommobile.twig?raw";
import { Maestro } from "@ilo-org/maestro";

const story = Maestro.create(MegaNav, MegaNavPatterns);

story.meta.parameters.githubLink = {
  url: "/meganav/meganav.twig",
};
story.meta.parameters.layout = "fullscreen";
story.meta.parameters.docs.description.component = `The main navigation with mega menu panels, composed from parts. Every \`parts/item.twig\` renders where it is written. Its \`panel\` block holds up to three \`parts/column.twig\` or markup of your own, and the item renders the link and the toggle that opens it. The links inside \`parts/links.twig\` are collected, so **More** and the mobile drawer list the same items.

\`meganav.twig\` is the root: embed it and put the parts inside its \`content\` block. On desktop the default layout has the top area (language toggle, logo and tagline) and the dark bar with the menu and search, the items that don't fit the bar move under **More**. Below \`lg\` the bar shows the logo and the burger, which opens the drawer listing the same items.

![MegaNav anatomy: the parts on desktop and mobile](/images/meganav.png)

### Parts

\`embed\` a part to fill its blocks (\`content\`, or \`panel\` and \`trigger\` on \`parts/item.twig\`), \`include\` it for its default content. Every part takes \`className\`, for that part only. The script finds each part by its \`data-meganav-*\` attribute, wherever it is inside the root.

| Part | What it does |
| --- | --- |
| \`meganav.twig\` | The root, every part goes inside it. Takes \`branding\`, \`widgets\` and \`labels\`, which the parts read from the Twig context, \`nav_id\` (prefix of the ids, unique per page), \`as\` (\`header\` by default), \`transparent\` (no backgrounds, for a header over an image), \`hover_open\` and \`hover_close\` |
| \`parts/top.twig\` | The top area: \`branding.logo.main\`, \`branding.tag\` and the language toggle from \`widgets.language\` |
| \`parts/bar.twig\` | The dark bar. \`logo\` decides where the logo is shown: \`mobile\` (default), \`always\` or \`none\` |
| \`parts/menu.twig\` | The \`nav\` landmark with the items and **More**, which holds the items that don't fit |
| \`parts/item.twig\` | One entry of the menu: \`label\`, \`href\`, an optional \`id\` and \`current\`. The \`panel\` block fills its panel, without it the item is a plain link. The \`trigger\` block replaces the link and the toggle with one button holding your markup. \`trigger_class\` and \`panel_class\` add classes to them |
| \`parts/column.twig\` | A column of the panel, up to three from \`xl\`, two below |
| \`parts/links.twig\` | A group of links: an optional \`title\` and \`links\`, each \`{ label, href, target, current }\`. \`label\` is plain text, shown in the panel, under **More** and in the drawer. \`current\` works like the item's. Its links are collected for **More** and the drawer |
| \`parts/search.twig\` | The search button and its panel, renders only when \`widgets.search\` is set |
| \`parts/burger.twig\` | Opens the mobile menu, shown below \`lg\` |
| \`parts/drawer.twig\` | The mobile drawer, listing the collected items, with the language toggle and search. Leave it out for a mobile menu of your own |
| \`parts/container.twig\` | Content of your own, aligned with the bar and the panels |

\`current\` sets \`aria-current\` on an item or a link, and **More** and the drawer keep it: \`"page"\` for the current page itself, \`true\` for a section on the path to it, like Drupal's \`in_active_trail\`.

### Usage

A header with the top area, the bar and the drawer. The first item has three columns: a promo card, a group of links and a featured promo card. The second has two groups of links in one column, the third has no panel and is a plain link. Only the links are collected for **More** and the mobile drawer, the promo cards show on desktop only.

\`\`\`twig
{% embed "@components/meganav/meganav.twig" with { branding: branding, widgets: widgets, labels: labels } %}
  {% block content %}
    {% include "@components/meganav/parts/top.twig" %}
    {% embed "@components/meganav/parts/bar.twig" %}
      {% block content %}
        {% embed "@components/meganav/parts/menu.twig" %}
          {% block content %}

            {% embed "@components/meganav/parts/item.twig" with { label: "About the ILO", href: "/about" } %}
              {% block panel %}
                {% embed "@components/meganav/parts/column.twig" %}
                  {% block content %}
                    {% include "@components/card_promo/card_promo.twig" with {
                      prefix: prefix,
                      image: { alt: "", url: [{ breakpoint: "(min-width: 0px)", src: "/images/ilo-headquarters.jpg" }] },
                      title: "About the ILO",
                      intro: "The ILO brings together governments, employers and workers of 187 Member States.",
                      link: "/about",
                      cta: { label: "Learn more about the ILO", url: "/about" },
                    } only %}
                  {% endblock %}
                {% endembed %}
                {% embed "@components/meganav/parts/column.twig" %}
                  {% block content %}
                    {% include "@components/meganav/parts/links.twig" with {
                      title: "Who we are",
                      links: [
                        { label: "Mission and impact", href: "/mission" },
                        { label: "How the ILO works", href: "/structure" },
                        { label: "Director-General", href: "/director-general" },
                      ],
                    } %}
                  {% endblock %}
                {% endembed %}
                {% embed "@components/meganav/parts/column.twig" %}
                  {% block content %}
                    {% include "@components/card_promo/card_promo.twig" with {
                      prefix: prefix,
                      eyebrow: "Featured",
                      title: "Centenary Declaration for the Future of Work",
                      intro: "The roadmap for a human-centred future of work.",
                      link: "/centenary",
                    } only %}
                  {% endblock %}
                {% endembed %}
              {% endblock %}
            {% endembed %}

            {% embed "@components/meganav/parts/item.twig" with { label: "Research and publications", href: "/research", current: true } %}
              {% block panel %}
                {% embed "@components/meganav/parts/column.twig" %}
                  {% block content %}
                    {% include "@components/meganav/parts/links.twig" with {
                      title: "Publications",
                      links: [
                        { label: "Flagship reports", href: "/flagship", current: "page" },
                        { label: "All publications", href: "/publications" },
                      ],
                    } %}
                    {% include "@components/meganav/parts/links.twig" with {
                      title: "Data",
                      links: [
                        { label: "ILOSTAT", href: "https://ilostat.ilo.org", target: "_blank" },
                      ],
                    } %}
                  {% endblock %}
                {% endembed %}
              {% endblock %}
            {% endembed %}

            {% include "@components/meganav/parts/item.twig" with { label: "Data and statistics", href: "/data" } %}

          {% endblock %}
        {% endembed %}
        {% include "@components/meganav/parts/search.twig" %}
        {% include "@components/meganav/parts/burger.twig" %}
      {% endblock %}
    {% endembed %}
    {% include "@components/meganav/parts/drawer.twig" %}
  {% endblock %}
{% endembed %}
\`\`\`

### Script

The root element has the instance as \`element.megaNav\`: \`megaNav.items\` are the collected items, \`megaNav.links(item)\` their links, and \`megaNav.state.open\` / \`megaNav.state.drawerOpen\` open and close the panels and the mobile menu. \`meganav:drawer\` bubbles from the root with \`{ open, megaNav }\` when the mobile menu opens or closes.

### Setup and tips

**In Drupal.** Embed \`meganav.twig\` in a theme template, for example the header of \`page.html.twig\`, and render the menu with the parts. Inside \`parts/menu.twig\`, a menu with two levels:

\`\`\`twig
{% set menu = drupal_menu('main', 1, 2) %}
{# Keeps the menu's cache tags on the page, so editing the menu refreshes it #}
{{ { '#cache': menu['#cache'] } }}
{% for link in menu['#items'] %}
  {% embed "@components/meganav/parts/item.twig" with { label: link.title, href: link.url.toString(), current: link.in_active_trail } %}
    {% block panel %}
      {% if link.below %}
        {% embed "@components/meganav/parts/column.twig" %}
          {% block content %}
            {% include "@components/meganav/parts/links.twig" with {
              links: link.below|map(c => { label: c.title, href: c.url.toString(), current: c.in_active_trail }),
            } %}
          {% endblock %}
        {% endembed %}
      {% endif %}
    {% endblock %}
  {% endembed %}
{% endfor %}
\`\`\`

\`drupal_menu()\` comes from the Twig Tweak module. Reading only its \`#items\` drops the menu's cache metadata, print its \`#cache\` as above. Rendering the items in \`menu--main.html.twig\` instead leaves caching, access and the active trail to the menu block.

**How it loads.** The HTML holds the whole menu: items, panels, labels and ids. The script then measures what fits, fills **More** and builds the drawer from that same HTML, so the empty lists and the \`<template>\` elements in the markup are filled on the client. Keep the \`data-meganav-*\` attributes and the \`<template>\` elements when altering the markup.

- Pass \`branding\`, \`widgets\` and \`labels\` once, to the root, the parts read them from the Twig context. \`labels.toggle\` takes the item label as \`@label\`, so \`'@label submenu'|t\` works with Drupal's translations.
- Give each MegaNav on a page its own \`nav_id\`, it prefixes the ids of the toggles and panels. \`id\` is reserved by UI Patterns.
- Don't use \`only\` on an \`embed\` whose blocks read outer variables, like \`link\` in a loop: the blocks run in the embedded template and won't see them. \`only\` is fine on \`include\`.
- Components included with \`only\` need \`prefix\` passed explicitly.
- Drupal menu links are \`Url\` objects, pass \`link.url.toString()\` as \`href\`.
- Links are data, for richer content (an icon, a description) use markup of your own in a column. Only the \`links.twig\` groups are collected for **More** and the drawer.
- \`className\` applies to the part it's passed to only, not to the parts inside it.
- For a mobile menu of your own, leave out \`parts/drawer.twig\` and listen to \`meganav:drawer\`.
- Markup added later, for example by AJAX, is picked up when \`Drupal.attachBehaviors()\` runs.`;

const Meta = {
  title: "Components/Navigation/MegaNav",
  tags: ["autodocs"],
  ...story.meta,
};

const [{ args }] = story.stories;

const describe = (text, ...sources) => ({
  docs: {
    description: { story: text },
    source: { code: sources.join("\n\n"), language: "twig" },
  },
});

const Default = {
  render: DefaultTemplate,
  args,
  parameters: describe(
    "The default layout: the top area, the bar with the menu, search and the burger, and the drawer. The items are the shared `items.twig` of these stories, shown below the layout.",
    DefaultSource,
    `{# items.twig #}\n${ItemsSource}`
  ),
};

const Transparent = {
  render: TransparentTemplate,
  args: { ...args, nav_id: "meganav-transparent" },
  parameters: describe(
    "`transparent: true` on the root drops the backgrounds of the top area and the bar, for a header over an image. The text stays white, so the page has to give it enough contrast, here with a dark gradient over the image. The panels, the hover states and the drawer keep their backgrounds.",
    TransparentSource
  ),
};

const Minimal = {
  render: MinimalTemplate,
  args: { ...args, nav_id: "meganav-minimal" },
  parameters: describe(
    "The leanest shell: the bar and the menu only, no top area, search or mobile drawer.",
    MinimalSource
  ),
};

const Alternative = {
  render: AlternativeTemplate,
  args: { ...args, nav_id: "meganav-alternative" },
  parameters: describe(
    "Two colours: a light top area of the site's own, with the language toggle, the logo and the tagline on white, over the standard dark bar. `parts/top.twig` is left out, so the top can look however the site needs.",
    AlternativeSource
  ),
};

const CustomShell = {
  render: CustomShellTemplate,
  args: {
    ...args,
    nav_id: "meganav-shell",
    branding: {
      href: "#",
      label: "ILO Live",
      logo: {
        main: "/images/ilo-live-logo-en-light.png",
        mobile: "/images/ilo-live-logo-en-light.png",
        drawer: "/images/ilo-live-logo-en-dark.png",
      },
    },
  },
  parameters: describe(
    'Everything in a single bar: the logo, the menu, then a link back to ilo.org, the language toggle and search. Composed from the root, `bar` with `logo: "always"`, `menu`, `search`, `burger` and `drawer`, with the widgets as markup of its own that only shows on desktop, as the drawer shows them on mobile. `--ilo-mega-nav-menu-gap` shrinks the space kept free after the menu, since the bar has more after it.',
    CustomShellSource
  ),
};

const CustomMenu = {
  render: CustomMenuTemplate,
  args: { ...args, nav_id: "meganav-app" },
  parameters: describe(
    'A menu with markup of its own: a single blue header built with `container`, and items rendered in a loop over the site\'s own list with `item` with its `trigger` and `panel` blocks, `trigger_class` and `panel_class`, and icons. The parts bring the behaviour (aria, hover, outside clicks, Escape with the focus back on the trigger, one open at a time with search), and the `links` inside each panel are collected, so "More" and the standard drawer list the same items on smaller screens.',
    CustomMenuSource
  ),
};

/**
 * Builds the site's own mobile menu from the items of the meganav:drawer event.
 * Stories render HTML strings, so it listens on the document
 */
const link = (href, label) => {
  const a = document.createElement("a");
  a.href = href;
  a.textContent = label;
  return a;
};

const renderMobileMenu = (event) => {
  const { open, megaNav } = event.detail;
  const menu = event.target.parentElement.querySelector(
    ":scope > .app-mobile-menu"
  );
  if (!menu) return;

  menu.hidden = !open;
  if (!open) return;

  menu.querySelector(".app-mobile-menu__items").replaceChildren(
    ...megaNav.items.map((item) => {
      const li = document.createElement("li");
      const groups = megaNav.links(item);
      if (!groups.length) {
        li.append(link(item.href, item.label));
        return li;
      }
      const details = document.createElement("details");
      const summary = document.createElement("summary");
      const links = document.createElement("ul");
      summary.textContent = item.label;
      links.style.cssText = "display: grid; gap: 8px; padding: 8px 16px";
      links.append(
        ...[{ href: item.href, label: "Overview" }, ...groups.flat()].map(
          (entry) => {
            const entryLi = document.createElement("li");
            entryLi.append(link(entry.href, entry.label));
            return entryLi;
          }
        )
      );
      details.append(summary, links);
      li.append(details);
      return li;
    })
  );

  const close = menu.querySelector(".app-mobile-menu__close");
  close.onclick = () => {
    megaNav.state.drawerOpen = false;
  };
  close.focus();
};

document.addEventListener("meganav:drawer", renderMobileMenu);

const CustomMobile = {
  render: CustomMobileTemplate,
  args: { ...args, nav_id: "meganav-mobile" },
  parameters: describe(
    "The default parts with a mobile menu of the site's own instead of `parts/drawer.twig`, opened by the burger. It lists `megaNav.items` and `megaNav.links(item)` from the `meganav:drawer` event, then adds options of its own, and closes with `megaNav.state.drawerOpen = false`. Visible below the lg breakpoint.",
    CustomMobileSource,
    `// The site's mobile menu
document.addEventListener("meganav:drawer", ({ detail: { open, megaNav } }) => {
  // render megaNav.items, with megaNav.links(item) for each
  // close: megaNav.state.drawerOpen = false
});`
  ),
};

export default Meta;
export {
  Default,
  Transparent,
  Minimal,
  CustomShell,
  Alternative,
  CustomMenu,
  CustomMobile,
};
