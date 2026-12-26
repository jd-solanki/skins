import {
  element,
  leave,
  listText,
  openMenu,
  pick,
  sidebarParts,
  state,
  sweep,
} from "../src/mixed-sidebar-block.ts";
import { defineParity } from "../src/spec.ts";

const slug = "sidebar-16";

const parts = {
  ...pick("container", "panel", "header", "body", "footer", "label"),
  ...pick("action", "subMenu", "subButton", "avatar", "main", "line", "breadcrumb"),
  ...pick("breadcrumbIcon", "placeholder", "menu", "menuItem"),
  menuButton: {
    reference: `${sidebarParts.menuButton.reference}:not([data-size="sm"])`,
    skinned:
      'aside [data-slot="link"]:not([data-slot="childList"] *, .mt-auto *), aside :is([data-slot="header"], [data-slot="footer"]) > [data-slot="base"]',
  },
  icon: {
    reference: '[data-sidebar="menu-button"]:not([data-size="sm"]) > svg:first-child',
    skinned: 'aside [data-slot="linkLeadingIcon"]:not(.mt-auto *)',
  },
  smallMenuButton: {
    reference: '[data-sidebar="menu-button"][data-size="sm"]',
    skinned: 'aside .mt-auto [data-slot="link"]',
  },
  topBar: { reference: "[data-example] header", skinned: "[data-example] header" },
  trigger: {
    reference: 'header [data-slot="button"]',
    skinned: 'header button[data-slot="base"]',
  },
  search: { reference: "header input", skinned: "header div:has(> input)" },
  searchIcon: { reference: "header form svg", skinned: "header form .iconify" },
  logo: { reference: ".bg-sidebar-primary", skinned: ".bg-sidebar-primary" },
};

/** The buttons of the menu, from the top: the team, four sections and three projects. */
const project = 5;
const user = 9;

export default defineParity({
  slug,
  parts,
  states: [
    ...sweep(slug, "team", parts.menuButton, 0),
    ...sweep(slug, "section", parts.menuButton, 2),
    ...sweep(slug, "section toggle", parts.action, 1).slice(0, 2),
    ...sweep(slug, "page", parts.subButton, 0),
    ...sweep(slug, "project", parts.menuButton, project),
    ...sweep(slug, "secondary link", parts.smallMenuButton, 0),
    state(slug, "submenu opened", async (context) => {
      await element(context, parts.action, 1).click();
      await element(context, parts.subButton, 3).waitFor();
      await leave(context);
    }),
    openMenu(slug, "project menu", parts.action, 4, (context) =>
      element(context, parts.menuButton, project).hover(),
    ),
    openMenu(slug, "user menu", parts.menuButton, user),
    state(slug, "search focused", (context) => context.page.locator("header input").focus()),
    state(slug, "sidebar collapsed", (context) => element(context, parts.trigger).click()),
  ],
  pixelsOnly: [
    listText,
    {
      parts: ["search"],
      properties: [
        "placeholderColor",
        "contentX",
        "color",
        "fontFamily",
        "fontSize",
        "fontWeight",
        "lineHeight",
        "letterSpacing",
        "textDecoration",
      ],
      reason:
        "The field with an icon is one input in shadcn/ui, with the icon laid over it. In Nuxt UI it is a box around the icon and the input.",
    },
  ],
  gaps: [
    {
      parts: ["smallMenuButton", "body"],
      properties: [
        "y",
        "height",
        "radius-top-left",
        "radius-top-right",
        "radius-bottom-right",
        "radius-bottom-left",
        "textY",
        "textWidth",
        "textHeight",
        "fontSize",
        "lineHeight",
      ],
      reason:
        "Support and Feedback are small menu buttons in shadcn/ui. Nuxt UI's NavigationMenu has one size.",
    },
    {
      parts: ["searchIcon"],
      properties: ["x"],
      reason:
        "This block lays its own icon over the field, 1px further left than shadcn/ui's Input Group, which the skin gives a field with an icon.",
    },
    {
      parts: ["screenshot"],
      properties: ["pixels"],
      reason: "The small menu buttons and the search icon, as above.",
    },
  ],
});
