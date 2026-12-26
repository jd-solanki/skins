import type { CustomState, Gap, PartSelectors, PixelsOnly, StateContext } from "./spec.ts";

/** What the blocks with one sidebar beside a page share. A block adds the parts only it has. */
export const sidebarBlockParts = {
  container: { reference: '[data-slot="sidebar-container"]', skinned: '[data-slot="container"]' },
  panel: { reference: '[data-slot="sidebar-inner"]', skinned: '[data-slot="inner"]' },
  header: { reference: '[data-slot="sidebar-header"]', skinned: '[data-slot="header"]' },
  body: { reference: '[data-slot="sidebar-content"]', skinned: '[data-slot="body"]' },
  // By `data-sidebar`, because a menu around the button replaces its `data-slot`.
  menuButton: {
    reference: '[data-sidebar="menu-button"]',
    skinned:
      '[data-slot="link"]:not([data-slot="childList"] *, main *), [data-slot="header"] > [data-slot="base"]',
  },
  logo: { reference: ".bg-sidebar-primary", skinned: ".bg-sidebar-primary" },
  inset: { reference: "main", skinned: "main" },
  pageHeader: { reference: "main > header", skinned: "main > header" },
  trigger: { reference: "main button", skinned: "main button" },
  separator: { reference: 'main [data-slot="separator"]', skinned: 'main [data-slot="border"]' },
  breadcrumbLink: {
    reference: 'main [data-slot="breadcrumb-link"]',
    skinned: 'main a[data-slot="link"]',
  },
  breadcrumbPage: {
    reference: 'main [data-slot="breadcrumb-page"]',
    skinned: 'main li:last-child [data-slot="link"]',
  },
  breadcrumbSeparator: {
    reference: 'main [data-slot="breadcrumb-separator"] svg',
    skinned: 'main [data-slot="separatorIcon"]',
  },
  placeholder: { reference: "main .bg-muted\\/50", skinned: "main .bg-muted\\/50" },
} satisfies Record<string, PartSelectors>;

export const submenuParts = {
  subMenu: { reference: '[data-slot="sidebar-menu-sub"]', skinned: '[data-slot="childList"]' },
  subButton: {
    reference: '[data-slot="sidebar-menu-sub-button"]',
    skinned: '[data-slot="childList"] [data-slot="link"]',
  },
} satisfies Record<string, PartSelectors>;

export const searchParts = {
  search: { reference: '[data-slot="sidebar-input"]', skinned: "#search" },
  searchIcon: { reference: "form svg", skinned: "form .iconify" },
} satisfies Record<string, PartSelectors>;

const element = ({ app, page }: StateContext, part: PartSelectors, index: number) =>
  page.locator(part[app]).nth(index);

/** Hover, press and focus of one element, because a sidebar has too many to visit them all. */
export function sweepOne(
  block: string,
  name: string,
  part: PartSelectors,
  index = 0,
): CustomState[] {
  const examples = [block];
  return [
    {
      name: `hover ${name} ${index}`,
      examples,
      enter: (context) => element(context, part, index).hover(),
    },
    {
      name: `press ${name} ${index}`,
      examples,
      enter: async (context) => {
        await element(context, part, index).hover();
        await context.page.mouse.down();
      },
    },
    {
      name: `focus ${name} ${index}`,
      examples,
      enter: async (context) => {
        // A key press first makes the browser treat the focus as keyboard focus.
        await context.page.keyboard.press("Shift");
        await element(context, part, index).focus();
      },
    },
  ];
}

export function clickOne(block: string, name: string, part: PartSelectors, index = 0): CustomState {
  return {
    name,
    examples: [block],
    enter: async (context) => {
      await element(context, part, index).click();
      // Away from what was clicked, so the state shows no hover.
      await context.page.mouse.move(0, 799);
    },
  };
}

export const collapse = (block: string) => clickOne(block, "collapsed", sidebarBlockParts.trigger);

const versionMenu = {
  menu: { reference: '[role="menu"]', skinned: '[role="menu"]' },
  version: { reference: '[role="menuitem"]', skinned: '[role="menuitem"]' },
  versionCheck: { reference: '[role="menuitem"] svg', skinned: '[role="menuitem"] .iconify' },
} satisfies Record<string, PartSelectors>;

/** The version switcher of the first two blocks. */
export const versionSwitcherParts = {
  ...versionMenu,
  chevrons: {
    reference: '[data-slot="sidebar-header"] .lucide-chevrons-up-down',
    skinned: '[data-slot="header"] [data-slot="trailingIcon"]',
  },
} satisfies Record<string, PartSelectors>;

export function versionSwitcherStates(block: string): CustomState[] {
  const open = async (context: StateContext) => {
    await element(context, sidebarBlockParts.menuButton, 0).click();
    await element(context, versionMenu.menu, 0).waitFor();
  };
  const [hover, , focus] = sweepOne(block, "switcher", sidebarBlockParts.menuButton);
  return [
    hover!,
    focus!,
    { name: "version menu", examples: [block], enter: open },
    {
      name: "hovered version",
      examples: [block],
      enter: async (context) => {
        await open(context);
        await element(context, versionMenu.version, 1).hover();
      },
    },
  ];
}

export const breadcrumbLinkBox: PixelsOnly = {
  parts: ["breadcrumbLink"],
  properties: ["y", "height"],
  reason:
    "The link of the breadcrumb. The block shows its item with `md:block`, which leaves shadcn/ui's link inline, so its box is as tall as the letters (17px). Nuxt UI's link is a flex box, as tall as the line (20px). The text is at the same place, and only the focus outline shows the box.",
};

export const versionSwitcherGaps: readonly Gap[] = [
  {
    states: ["hovered"],
    parts: ["menuButton", "chevrons", "screenshot"],
    properties: ["background", "color", "pixels"],
    reason:
      "The button of the open version menu. The block highlights it with `data-open`, which Base UI never sets on the trigger of a menu, so shadcn/ui's is plain once the pointer leaves it. Nuxt UI's stays highlighted.",
  },
  {
    states: ["light"],
    parts: ["screenshot"],
    properties: ["pixels"],
    reason:
      'A few pixels on the edge of the first "1" in "v1.0.1". React renders the "v" and the number as two texts, Vue as one, and the browser rounds where each one starts.',
  },
];
