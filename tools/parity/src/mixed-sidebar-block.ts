import type { CustomState, PartSelectors, StateContext } from "./spec.ts";

/** What the blocks with a sidebar have in common. A spec picks the parts its block holds. */
export const sidebarParts = {
  container: { reference: '[data-slot="sidebar-container"]', skinned: '[data-slot="container"]' },
  panel: {
    reference: '[data-slot="sidebar-inner"], [data-slot="sidebar"]:not([data-state])',
    skinned: '[data-slot="inner"]',
  },
  header: {
    reference: '[data-slot="sidebar-header"]',
    skinned: '[data-slot="inner"] > [data-slot="header"]',
  },
  body: {
    reference: '[data-slot="sidebar-content"]',
    skinned: '[data-slot="inner"] > [data-slot="body"]',
  },
  footer: {
    reference: '[data-slot="sidebar-footer"]',
    skinned: '[data-slot="inner"] > [data-slot="footer"]',
  },
  label: {
    reference: 'div[data-slot="sidebar-group-label"]',
    skinned: 'aside div[data-slot="label"]',
  },
  // By `data-sidebar`, because a tooltip or a menu around the button replaces its `data-slot`.
  menuButton: {
    reference: '[data-sidebar="menu-button"]',
    skinned:
      'aside [data-slot="link"]:not([data-slot="childList"] *), [data-slot="inner"] > :is([data-slot="header"], [data-slot="footer"]) > [data-slot="base"]',
  },
  icon: {
    reference: '[data-sidebar="menu-button"] > svg:first-child',
    skinned: 'aside [data-slot="linkLeadingIcon"]',
  },
  action: {
    reference: '[data-sidebar="menu-action"]',
    skinned:
      'aside [data-slot="linkTrailing"][aria-expanded]:not(:has(> [data-slot="base"])), aside [data-slot="link"] [data-slot="base"]',
  },
  badge: {
    reference: '[data-slot="sidebar-menu-badge"]',
    skinned: '[data-slot="linkTrailingBadge"]',
  },
  subMenu: { reference: '[data-slot="sidebar-menu-sub"]', skinned: '[data-slot="childList"]' },
  subButton: {
    reference: '[data-slot="sidebar-menu-sub-button"]',
    skinned: '[data-slot="childList"] [data-slot="link"]',
  },
  avatar: { reference: '[data-slot="avatar"]', skinned: 'img[data-slot="image"]' },
  rail: { reference: '[data-slot="sidebar-rail"]', skinned: '[data-slot="rail"]' },
  main: { reference: "main", skinned: "main" },
  topBar: { reference: "main > header", skinned: "main > header" },
  trigger: { reference: '[data-slot="sidebar-trigger"]', skinned: 'main [data-slot="base"]' },
  line: {
    reference: 'header [data-slot="separator"]',
    skinned: 'header [data-orientation="vertical"] > [data-slot="border"]',
  },
  breadcrumb: {
    reference: '[data-slot="breadcrumb-link"], [data-slot="breadcrumb-page"]',
    skinned: 'header ol [data-slot="link"]',
  },
  breadcrumbIcon: {
    reference: '[data-slot="breadcrumb-separator"] > svg',
    skinned: '[data-slot="separatorIcon"]',
  },
  placeholder: { reference: "main .bg-muted\\/50", skinned: "main .bg-muted\\/50" },
  menu: { reference: '[role="menu"]', skinned: '[role="menu"]' },
  menuItem: { reference: '[role="menuitem"]', skinned: '[role="menuitem"]' },
} satisfies Record<string, PartSelectors>;

export const pick = <Part extends keyof typeof sidebarParts>(...names: Part[]) =>
  Object.fromEntries(names.map((name) => [name, sidebarParts[name]])) as Pick<
    typeof sidebarParts,
    Part
  >;

/** Some crumbs are blocks that a phone does not show. */
export const inlineCrumbs = {
  parts: ["breadcrumb"],
  properties: ["y", "height"],
  reason:
    "shadcn/ui's link is inline, so its box is as tall as the letters. Nuxt UI's is as tall as the line. The text is in the same place.",
};

/** The list around some links sets a text size that its links set again. */
export const listText = {
  parts: ["subMenu"],
  properties: ["fontSize", "lineHeight"],
  reason: "Nothing to see: every link of a submenu sets its own text size.",
};

type Enter = (context: StateContext) => Promise<unknown>;

export const element = ({ app, page }: StateContext, selectors: PartSelectors, index = 0) =>
  page.locator(selectors[app]).nth(index);

/** Takes the pointer and the focus off everything. */
export async function leave({ page }: StateContext) {
  await page.mouse.move(0, 0);
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
}

/** Hover, press and focus of one element. */
export function sweep(
  example: string,
  name: string,
  selectors: PartSelectors,
  index = 0,
  prepare: Enter = async () => {},
): CustomState[] {
  const hover: Enter = async (context) => {
    await prepare(context);
    await element(context, selectors, index).hover();
  };
  return [
    state(example, `hover ${name}`, hover),
    state(example, `press ${name}`, async (context) => {
      await hover(context);
      await context.page.mouse.down();
    }),
    state(example, `focus ${name}`, async (context) => {
      await prepare(context);
      // A key press makes the browser show keyboard focus.
      await context.page.keyboard.press("Shift");
      await element(context, selectors, index).focus();
    }),
  ];
}

/** Opens the menu of an element, and leaves the pointer on nothing. */
export function openMenu(
  example: string,
  name: string,
  selectors: PartSelectors,
  index = 0,
  prepare: Enter = async () => {},
): CustomState {
  return state(example, name, async (context) => {
    await prepare(context);
    await element(context, selectors, index).click();
    await element(context, sidebarParts.menu).waitFor();
    await context.page.mouse.move(0, 0);
  });
}

export function state(example: string, name: string, enter: Enter): CustomState {
  return {
    name,
    examples: [example],
    enter: async (context) => {
      await enter(context);
    },
  };
}
