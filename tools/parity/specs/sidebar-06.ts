import {
  breadcrumbLinkBox,
  openedByPointer,
  hoverAndFocus,
  openMenu,
  pickParts,
  toggleSidebar,
} from "../src/sidebar-block.ts";
import { defineParity } from "../src/spec.ts";

const example = "sidebar-06";

export default defineParity({
  slug: example,
  parts: {
    ...pickParts(
      "container",
      "panel",
      "header",
      "body",
      "menuButton",
      "menu",
      "menuItem",
      "logo",
      "main",
      "pageHeader",
      "trigger",
      "divider",
      "breadcrumbPage",
      "placeholder",
      "breadcrumbLink",
      "breadcrumbSeparator",
      "footer",
      "rail",
    ),
    ellipsis: {
      reference: '[data-sidebar="content"] [data-sidebar="menu-button"] > svg',
      skinned: 'aside li [data-slot="trailingIcon"]',
    },
    card: {
      reference: '[data-slot="card"]',
      skinned: '[data-slot="footer"] [data-slot="root"]:has(> [data-slot="body"])',
    },
    cardTitle: { reference: '[data-slot="card-title"]', skinned: '[data-slot="title"]' },
    cardDescription: {
      reference: '[data-slot="card-description"]',
      skinned: '[data-slot="description"]',
    },
    input: { reference: '[data-slot="sidebar-input"]', skinned: 'input[data-slot="base"]' },
    subscribe: { reference: "form button", skinned: "form button" },
  },
  interactive: ["trigger"],
  states: [
    ...hoverAndFocus(example, "menuButton", 0),
    ...hoverAndFocus(example, "menuButton", 1),
    ...openMenu(example, "page-menu", { part: "menuButton", reference: 2, skinned: 2 }, 1),
    { name: "collapsed", examples: [example], enter: toggleSidebar },
  ],
  gaps: [openedByPointer(["page-menu"], "menuButton", "ellipsis")],
  pixelsOnly: [breadcrumbLinkBox],
});
