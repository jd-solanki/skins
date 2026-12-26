import sidebar from "../specs/sidebar.ts";
import type { AppName, CustomState, Gap, PixelsOnly, StateContext } from "./spec.ts";

const { panel, footer, label, chevron, subMenu, subButton, menu, menuItem, tooltip, rail } =
  sidebar.parts;

/** What the pages of the sidebar blocks have in common. A spec picks the parts its block has. */
export const parts = {
  container: {
    reference: '[data-slot="sidebar-container"]',
    skinned: 'aside > [data-slot="container"]',
  },
  panel,
  header: {
    reference: '[data-slot="sidebar-header"]',
    skinned: '[data-slot="inner"] > [data-slot="header"]',
  },
  body: {
    reference: '[data-slot="sidebar-content"]',
    skinned: '[data-slot="inner"] > [data-slot="body"]',
  },
  footer,
  label,
  chevron,
  // Nuxt UI's toggle, or the buttons a block puts in it.
  action: {
    reference: '[data-sidebar="menu-action"]',
    skinned:
      '[data-slot="linkTrailing"][aria-expanded]:not(:has(> [data-slot="base"])), [data-slot="linkTrailing"] > [data-slot="base"]',
  },
  subMenu,
  subButton,
  menu,
  menuItem,
  tooltip,
  rail,
  // Only inside the sidebar: the links of a breadcrumb have the same slot name.
  menuButton: {
    reference: '[data-sidebar="menu-button"]',
    skinned:
      'aside [data-slot="link"]:not([data-slot="childList"] *), aside :is([data-slot="header"], [data-slot="footer"], li) > [data-slot="base"]',
  },
  icon: {
    reference: '[data-sidebar="content"] [data-sidebar="menu-button"] > svg:first-child',
    skinned: '[data-slot="body"] [data-slot="linkLeadingIcon"]',
  },
  logo: {
    reference: ".aspect-square.bg-sidebar-primary",
    skinned: ".aspect-square.bg-sidebar-primary",
  },
  avatar: { reference: '[data-slot="avatar"]', skinned: 'span[data-slot="root"]:has(> img)' },
  main: { reference: '[data-slot="sidebar-inset"]', skinned: "[data-example] main" },
  pageHeader: { reference: "main > header", skinned: "main > header" },
  trigger: {
    reference: '[data-slot="sidebar-trigger"]',
    skinned: 'main [aria-label="Toggle Sidebar"]',
  },
  divider: {
    reference: 'main > header [data-slot="separator"]',
    skinned: 'main > header [data-slot="border"]',
  },
  breadcrumbLink: {
    reference: '[data-slot="breadcrumb-link"]',
    skinned: 'main ol a[data-slot="link"]',
  },
  breadcrumbPage: {
    reference: '[data-slot="breadcrumb-page"]',
    skinned: 'main ol li:last-child [data-slot="link"]',
  },
  breadcrumbSeparator: {
    reference: '[data-slot="breadcrumb-separator"] svg',
    skinned: '[data-slot="separatorIcon"]',
  },
  placeholder: {
    reference: "main > div [class*='bg-muted/50']",
    skinned: "main > div [class*='bg-muted/50']",
  },
} as const;

/** For a spec with a breadcrumb whose first page hides on phones. */
export const breadcrumbLinkBox: PixelsOnly = {
  parts: ["breadcrumbLink"],
  properties: ["y", "height"],
  reason:
    "The block shows the first item of its breadcrumb with `md:block`, which leaves shadcn/ui's link inline and its box 17px high. Nuxt UI's link is a flex box of 20px around the same text.",
};

export const collapsedText: Gap = {
  states: ["collapsed"],
  parts: ["container", "panel", "body", "menuButton"],
  properties: [
    "textX",
    "textY",
    "textWidth",
    "textHeight",
    "color",
    "fontFamily",
    "fontSize",
    "fontWeight",
    "lineHeight",
    "letterSpacing",
    "textDecoration",
  ],
  reason:
    "Nothing to see: shadcn/ui cuts the text off a sidebar collapsed to icons, Nuxt UI does not render it.",
};

/** For the state in which the pointer is still on the button that opened a menu. */
export const openedByPointer = (states: readonly string[], ...triggerParts: string[]): Gap => ({
  states,
  parts: [...triggerParts, "screenshot"],
  properties: ["color", "background", "pixels"],
  reason:
    "The button under the pointer that opened its menu. Nuxt UI turns off pointer events on the page while a menu is open, so its button is not hovered, and shadcn/ui's is. Only the `modal` prop changes that, and it also changes how the menu behaves.",
});

export type SidebarPart = keyof typeof parts;

export function pickParts<Name extends SidebarPart>(...names: Name[]) {
  return Object.fromEntries(names.map((name) => [name, parts[name]])) as Pick<typeof parts, Name>;
}

export const element = ({ app, page }: StateContext, part: SidebarPart, index = 0) =>
  page.locator(parts[part][app]).nth(index);

export const toggleSidebar = (context: StateContext) => element(context, "trigger").click();

/** Hover and keyboard focus of one element. */
export function hoverAndFocus(
  example: string,
  part: SidebarPart,
  index = 0,
  prepare: (context: StateContext) => Promise<unknown> = async () => {},
): CustomState[] {
  return [
    {
      name: `hover ${part} ${index}`,
      examples: [example],
      enter: async (context) => {
        await prepare(context);
        await element(context, part, index).hover();
      },
    },
    {
      name: `focus ${part} ${index}`,
      examples: [example],
      enter: async (context) => {
        await prepare(context);
        // A key press makes the browser show keyboard focus.
        await context.page.keyboard.press("Shift");
        await element(context, part, index).focus();
      },
    },
  ];
}

/** Opens the menu of one element, then moves the pointer onto one of its items. `name` is one word, so a gap can point at it. */
export function openMenu(
  example: string,
  name: string,
  trigger: { part: SidebarPart } & Record<AppName, number>,
  hoveredItem = 0,
): CustomState[] {
  const open = async (context: StateContext) => {
    const target = element(context, trigger.part, trigger[context.app]);
    // A menu action shows on hover.
    await target.hover({ force: true });
    await target.click();
    await element(context, "menu").waitFor();
  };
  return [
    { name: `opened ${name}`, examples: [example], enter: open },
    {
      name: `opened ${name} with-hovered-item`,
      examples: [example],
      enter: async (context) => {
        await open(context);
        await element(context, "menuItem", hoveredItem).hover();
      },
    },
  ];
}
