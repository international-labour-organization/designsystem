import MegaNav from "../src/components/meganav/meganav.twig";
import MegaNavPatterns from "../src/components/meganav/meganav.component.yml";
import MinimalTemplate from "./meganav/minimal.twig";
import AlternativeTemplate from "./meganav/alternative.twig";
import CustomShellTemplate from "./meganav/customshell.twig";
import CustomMenuTemplate from "./meganav/custommenu.twig";
import CustomMobileTemplate from "./meganav/custommobile.twig";
import { Maestro } from "@ilo-org/maestro";

const story = Maestro.create(MegaNav, MegaNavPatterns);

story.meta.parameters.githubLink = {
  url: "/meganav/meganav.twig",
};
story.meta.parameters.layout = "fullscreen";
story.meta.parameters.docs.description.component = `The main navigation with mega menu panels. Every item renders where it is written: its trigger opens its panel, which holds up to three columns or markup of your own. The links inside \`parts/links.twig\` are collected, so **More** and the mobile drawer list the same items.

\`meganav.twig\` is the default layout. On desktop it has the top area (language toggle, logo and tagline) and the dark bar with the menu and search, the items that don't fit the bar move under **More**. Below \`lg\` the bar shows the logo and the burger, which opens the drawer built from the same items. It only needs \`branding\`, \`widgets\` and \`items\`.

### Parts

\`meganav.twig\` is \`parts/root.twig\` with \`top\`, \`bar\`, \`menu\`, \`items\`, \`search\`, \`burger\` and \`drawer\`. Every part is also available on its own, to compose other layouts inside \`parts/root.twig\` with \`embed\`, like the stories below. The script finds each part by its \`data-meganav-*\` attribute, wherever it is inside the root.

| Part | What it does |
| --- | --- |
| \`root\` | Holds the state, every other part goes inside it. \`as\` sets the element, \`header\` by default |
| \`container\` | Content of your own, aligned with the bar and the panels |
| \`top\` | The top area: language toggle, logo and tagline |
| \`bar\` | The dark bar. \`logo\`: \`mobile\` (default), \`always\` or \`none\` |
| \`menu\` | The nav landmark with the items and **More** |
| \`items\` | The items from data, built from \`item\`, \`trigger\`, \`panel\`, \`column\` and \`links\` |
| \`item\` | One entry of the menu, a plain link without content |
| \`trigger\` | The item's link and a toggle button, or with \`custom: true\` one button holding the \`content\` block |
| \`panel\` | The item's panel |
| \`column\` | A column of the panel, up to three |
| \`links\` | A group of links, collected for **More** and the drawer |
| \`link\` | A link of a group, the \`content\` block can hold richer content than its \`label\` |
| \`search\` | The search button and its panel |
| \`burger\` | Opens the mobile menu, below \`lg\` |
| \`drawer\` | The mobile drawer, built from the collected items. Leave it out for a mobile menu of your own |

The root element has the instance as \`element.megaNav\` and fires \`meganav:drawer\` with \`{ open, items }\` when the burger opens or closes the mobile menu.`;

const Meta = {
  title: "Components/Navigation/MegaNav",
  tags: ["autodocs"],
  ...story.meta,
};

const [Default] = story.stories;

const describe = (text) => ({
  docs: { description: { story: text }, source: { code: null } },
});

const Minimal = {
  render: MinimalTemplate,
  args: { ...Default.args, id: "meganav-minimal" },
  parameters: describe(
    "The leanest shell: the bar and the menu only, no top area, search or mobile drawer."
  ),
};

const Alternative = {
  render: AlternativeTemplate,
  args: { ...Default.args, id: "meganav-alternative" },
  parameters: describe(
    "Two colours: a light top area of the site's own, with the language toggle, the logo and the tagline on white, over the standard dark bar. `parts/top.twig` is left out, so the top can look however the site needs."
  ),
};

const shellLinks = (labels) =>
  labels.map((label) => ({
    label,
    href: `#${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
  }));

const CustomShell = {
  render: CustomShellTemplate,
  args: {
    ...Default.args,
    id: "meganav-shell",
    branding: {
      href: "#",
      label: "ILO Live",
      logo: {
        main: "/images/ilo-live-logo-en-light.png",
        mobile: "/images/ilo-live-logo-en-light.png",
        drawer: "/images/ilo-live-logo-en-dark.png",
      },
    },
    items: [
      { label: "Live now", href: "#live" },
      {
        label: "Upcoming events",
        href: "#upcoming",
        columns: [
          {
            links: {
              title: "By format",
              items: shellLinks([
                "Conferences",
                "Webinars",
                "Panel discussions",
                "Press briefings",
              ]),
            },
          },
          {
            detail: {
              eyebrow: "Next livestream",
              title: "World Employment and Social Outlook: Trends",
              dateExtra: "Geneva | 10:00 CET",
              image: {
                alt: "",
                url: [
                  {
                    breakpoint: "(min-width: 0px)",
                    src: "/images/ilo-live-screenshot.jpg",
                  },
                ],
              },
              link: "#weso",
              size: "narrow",
              isvideo: true,
            },
          },
        ],
      },
      {
        label: "Past events",
        href: "#past",
        columns: [
          {
            links: {
              title: "Recordings",
              items: shellLinks(["2026", "2025", "Full archive"]),
            },
          },
        ],
      },
      {
        label: "Series",
        href: "#series",
        columns: [
          {
            links: {
              items: shellLinks([
                "Future of work",
                "Global Coalition for Social Justice",
                "Innovation Day",
              ]),
            },
          },
        ],
      },
      { label: "Podcasts", href: "#podcasts" },
      { label: "About ILO Live", href: "#about-live" },
    ],
  },
  parameters: describe(
    'Everything in a single bar: the logo, the menu, then a link back to ilo.org, the language toggle and search. Composed from `root`, `bar` with `logo: "always"`, `menu`, `search`, `burger` and `drawer`, with the widgets as markup of its own that only shows on desktop, as the drawer shows them on mobile. `--ilo-mega-nav-menu-gap` shrinks the space kept free after the menu, since the bar has more after it.'
  ),
};

const CustomMenu = {
  render: CustomMenuTemplate,
  args: {
    ...Default.args,
    id: "meganav-app",
    appItems: [
      {
        label: "About the ILO",
        href: "#about",
        icon: "home",
        links: shellLinks([
          "Mission and impact",
          "How the ILO works",
          "Director-General",
        ]),
      },
      {
        label: "Topics and sectors",
        href: "#topics",
        icon: "meeting",
        links: shellLinks([
          "Child Labour",
          "Forced labour",
          "Freedom of Association",
          "Safety and Health at Work",
        ]),
      },
      {
        label: "Countries and regions",
        href: "#countries",
        icon: "globe",
        links: shellLinks([
          "Africa",
          "Arab States",
          "Asia and the Pacific",
          "Europe and Central Asia",
        ]),
      },
      { label: "Data and statistics", href: "#data", icon: "statistics" },
    ],
  },
  parameters: describe(
    'A menu with markup of its own: a single blue header built with `container`, and items written with `item`, `trigger` with `custom: true` and `panel`, with their own classes and icons. The parts bring the behaviour (aria, hover, outside clicks, Escape with the focus back on the trigger, one open at a time with search), and the `links` inside each panel are collected, so "More" and the standard drawer list the same items on smaller screens.'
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
  const { open, items, megaNav } = event.detail;
  const menu = event.target.parentElement.querySelector(
    ":scope > .app-mobile-menu"
  );
  if (!menu) return;

  menu.hidden = !open;
  if (!open) return;

  menu.querySelector(".app-mobile-menu__items").replaceChildren(
    ...items.map((item) => {
      const li = document.createElement("li");
      if (!item.groups.length) {
        li.append(link(item.href, item.label));
        return li;
      }
      const details = document.createElement("details");
      const summary = document.createElement("summary");
      const links = document.createElement("ul");
      summary.textContent = item.label;
      links.style.cssText = "display: grid; gap: 8px; padding: 8px 16px";
      links.append(
        ...[
          { href: item.href, label: "Overview" },
          ...item.groups.flatMap((group) => group.links),
        ].map((entry) => {
          const entryLi = document.createElement("li");
          entryLi.append(link(entry.href, entry.label));
          return entryLi;
        })
      );
      details.append(summary, links);
      li.append(details);
      return li;
    })
  );

  const close = menu.querySelector(".app-mobile-menu__close");
  close.onclick = () => megaNav.setDrawerOpen(false);
  close.focus();
};

document.addEventListener("meganav:drawer", renderMobileMenu);

const CustomMobile = {
  render: CustomMobileTemplate,
  args: { ...Default.args, id: "meganav-mobile" },
  parameters: describe(
    "The default parts with a mobile menu of the site's own instead of `parts/drawer.twig`, opened by the burger. It lists the items from the `meganav:drawer` event, then adds options of its own, and closes with `element.megaNav.setDrawerOpen(false)`. Visible below the lg breakpoint."
  ),
};

export default Meta;
export { Default, Minimal, CustomShell, Alternative, CustomMenu, CustomMobile };
