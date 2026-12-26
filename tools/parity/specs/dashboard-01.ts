import { type CustomState, defineParity, type StateContext } from "../src/spec.ts";

const parts = {
  sidebar: {
    reference: '[data-slot="sidebar-container"]',
    skinned: 'aside > [data-slot="container"]',
  },
  main: { reference: '[data-slot="sidebar-inset"]', skinned: "[data-example] main" },
  siteHeader: { reference: "[data-example] header", skinned: "[data-example] header" },
  sidebarTrigger: { reference: "header button", skinned: "header button" },
  headerSeparator: {
    reference: 'header [data-slot="separator"]',
    skinned: 'header [data-slot="border"]',
  },
  heading: { reference: "h1", skinned: "h1" },
  // By `data-sidebar`, because a tooltip or a menu around the button replaces its `data-slot`.
  menuButton: {
    reference: '[data-sidebar="menu-button"]',
    skinned: 'aside [data-slot="link"], aside [data-slot="footer"] > [data-slot="base"]',
  },
  menuIcon: {
    reference: '[data-sidebar="menu-button"] > svg:first-child',
    skinned: 'aside [data-slot="linkLeadingIcon"]',
  },
  menuLabel: {
    reference: '[data-slot="sidebar-group-label"]',
    skinned: 'aside [data-slot="item"] > [data-slot="label"]',
  },
  menuAction: {
    reference: '[data-sidebar="menu-action"]',
    skinned: 'aside [data-slot="linkTrailing"] > [data-slot="base"]',
  },
  inbox: {
    reference: '[data-slot="sidebar-content"] [data-slot="button"]',
    skinned: 'aside [aria-label="Inbox"]',
  },
  avatar: {
    reference: '[data-slot="avatar"]',
    skinned: '[data-slot="footer"] .grayscale, [role="menu"] span:has(> img)',
  },
  card: { reference: '[data-slot="card"]', skinned: 'main [class~="@container/card"]' },
  cardHeader: {
    reference: '[data-slot="card-header"]',
    skinned: 'main [class~="@container/card"] > [data-slot="header"]',
  },
  cardText: {
    reference: '[data-slot="card-description"], [data-slot="card-title"]',
    skinned: 'main [class~="@container/card"] > [data-slot="header"] > div:not(.row-start-1)',
  },
  cardFooter: { reference: '[data-slot="card-footer"]', skinned: 'main [data-slot="footer"]' },
  cardBody: { reference: '[data-slot="card-content"]', skinned: 'main [data-slot="body"]' },
  badge: {
    reference: 'main [data-slot="badge"]',
    skinned: 'main span[data-slot="base"], main [data-slot="trailingBadge"]',
  },
  badgeIcon: {
    reference: 'main [data-slot="badge"] svg',
    skinned: 'main span[data-slot="base"] .iconify',
  },
  range: {
    reference: '[data-slot="toggle-group-item"]',
    skinned: '[data-slot="item"][data-state]:is(button)',
  },
  chart: { reference: '[data-slot="chart"]', skinned: '[data-slot="root"][data-measured]' },
  tab: { reference: '[role="tab"]', skinned: '[role="tab"]' },
  tabList: { reference: '[role="tablist"]', skinned: '[role="tablist"]' },
  toolbarButton: {
    reference: "main .justify-between > .gap-2 > button",
    skinned: "main .justify-between > .gap-2 > button",
  },
  tableFrame: { reference: "div:has(> * > table)", skinned: "div:has(> * > table)" },
  // Nuxt UI's separator is also a table row.
  row: { reference: "tr", skinned: 'tr:not([data-slot="separator"])' },
  tableHeader: { reference: "thead", skinned: "thead" },
  head: { reference: "th", skinned: "th" },
  cell: { reference: "td", skinned: "td" },
  handle: { reference: "td:first-child button", skinned: "td:first-child button" },
  handleIcon: { reference: "td:first-child svg", skinned: "td:first-child .iconify" },
  checkbox: { reference: '[role="checkbox"]', skinned: '[role="checkbox"]' },
  rowName: { reference: "td:nth-child(3) button", skinned: "td:nth-child(3) button" },
  numberInput: { reference: "td form input", skinned: "td form input" },
  rowSelect: { reference: 'td [role="combobox"]', skinned: 'td [role="combobox"]' },
  rowAction: { reference: "td:last-child button", skinned: "td:last-child button" },
  pageSize: { reference: "#rows-per-page", skinned: "#rows-per-page" },
  pageButton: { reference: ".ml-auto > button", skinned: ".ml-auto > button" },
  menu: { reference: '[role="menu"]', skinned: '[role="menu"]' },
  menuItem: { reference: '[role^="menuitem"]', skinned: '[role^="menuitem"]' },
  drawer: { reference: '[role="dialog"]', skinned: '[role="dialog"]' },
  drawerText: {
    reference: '[role="dialog"] :is(h2, h2 + p)',
    skinned: '[role="dialog"] :is(h2, h2 + p)',
  },
  drawerLabel: { reference: '[role="dialog"] label', skinned: '[role="dialog"] label' },
  drawerInput: {
    reference: '[role="dialog"] input[data-slot="input"]',
    skinned: '[role="dialog"] input[data-slot="base"]',
  },
  drawerSelect: {
    reference: '[role="dialog"] [role="combobox"]',
    skinned: '[role="dialog"] [role="combobox"]',
  },
  drawerButton: {
    reference: '[role="dialog"] [data-slot="drawer-footer"] button',
    skinned: '[role="dialog"] [data-slot="footer"] button',
  },
  placeholder: { reference: ".border-dashed", skinned: ".border-dashed" },
};

const examples = ["dashboard-01"];
const element = ({ app, page }: StateContext, part: keyof typeof parts, index = 0) =>
  page.locator(parts[part][app]).nth(index);

const state = (name: string, enter: (context: StateContext) => Promise<unknown>): CustomState => ({
  name,
  examples,
  enter: async (context) => {
    await enter(context);
  },
});
/** Scrolls the table into the picture. */
const showTable = ({ page }: StateContext) =>
  page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));

export default defineParity({
  slug: "dashboard-01",
  parts,
  interactive: ["menuButton"],
  states: [
    state("collapsed sidebar", (context) => element(context, "sidebarTrigger").click()),
    state("document menu", async (context) => {
      await element(context, "menuButton", 7).hover();
      await element(context, "menuAction").click();
      await element(context, "menu").waitFor();
    }),
    state("user menu", async (context) => {
      await context.page.getByRole("button", { name: "shadcn" }).click();
      await element(context, "menu").waitFor();
    }),
    state("last 7 days", async (context) => {
      await context.page.getByText("Last 7 days").first().click();
      await context.page.mouse.move(0, 0);
    }),
    state("table", showTable),
    state("columns menu", async (context) => {
      await showTable(context);
      await element(context, "toolbarButton").click();
      await element(context, "menu").waitFor();
    }),
    state("row menu", async (context) => {
      await showTable(context);
      await element(context, "rowAction", 2).click();
      await element(context, "menu").waitFor();
    }),
    state("row checked", async (context) => {
      await showTable(context);
      await element(context, "checkbox", 1).click();
      await context.page.mouse.move(0, 0);
    }),
    state("all rows checked", async (context) => {
      await showTable(context);
      await element(context, "checkbox").click();
      await context.page.mouse.move(0, 0);
    }),
    state("hovered number", async (context) => {
      await showTable(context);
      await element(context, "numberInput", 2).hover();
    }),
    state("focused number", async (context) => {
      await showTable(context);
      await element(context, "numberInput", 2).focus();
    }),
    state("type hidden", async (context) => {
      await showTable(context);
      await element(context, "toolbarButton").click();
      await element(context, "menuItem").click();
      await context.page.keyboard.press("Escape");
      await element(context, "menu").waitFor({ state: "hidden" });
      await context.page.mouse.move(0, 0);
      await context.page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
      await showTable(context);
    }),
    state("last page", async (context) => {
      await showTable(context);
      await element(context, "pageButton", 3).click();
      await context.page.mouse.move(0, 0);
      await context.page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
      await showTable(context);
    }),
    state("row dragged", async (context) => {
      await showTable(context);
      const from = (await element(context, "handle").boundingBox())!;
      const to = (await element(context, "handle", 2).boundingBox())!;
      const { mouse } = context.page;
      await mouse.move(from.x + 14, from.y + 14);
      await mouse.down();
      await mouse.move(to.x + 14, to.y + 14, { steps: 5 });
      await mouse.up();
      await mouse.move(0, 0);
    }),
    state("empty tab", async (context) => {
      await element(context, "tab", 1).click();
      await context.page.mouse.move(0, 0);
      await showTable(context);
    }),
    state("row details", async (context) => {
      await element(context, "rowName", 2).click();
      await element(context, "drawer").waitFor();
    }),
  ],
  gaps: [
    {
      states: ["dragged"],
      parts: ["cell", "rowName", "badge", "screenshot"],
      properties: ["width", "textWidth", "pixels"],
      reason:
        "Dragging the first row down moves it in shadcn/ui, with the library dnd-kit. Nuxt UI brings no library to reorder rows, so its handles are shown but move nothing.",
    },
    {
      states: ["press"],
      parts: ["menu", "menuItem", "avatar", "screenshot"],
      properties: ["count", "pixels"],
      reason:
        "shadcn/ui's user menu is already open while its button is held down. Reka UI opens a menu only once the button is released, and a skin cannot change when. The chart below differs too.",
    },
    {
      states: ["10"],
      parts: ["menuIcon"],
      properties: ["color"],
      reason:
        'The icon of the hovered "More" item. Nuxt UI sets the colour of an icon again on hover, so the faded colour the block gives it does not hold there.',
    },
    {
      states: ["menu"],
      parts: ["menuButton", "toolbarButton", "rowAction"],
      properties: ["color", "background"],
      reason:
        "shadcn/ui's button keeps its hover look while the menu it opened shows. Nuxt UI turns off pointer events on the page while a menu is open, so its button is not hovered. Only the menu's `modal` prop changes that, and it also changes how the menu behaves.",
    },
    {
      states: ["checked"],
      parts: ["checkbox"],
      properties: ["background"],
      reason:
        "When only some rows are selected, shadcn/ui's header checkbox shows a check mark on the unchecked grey box, which reads as checked. The skin's Checkbox keeps Nuxt UI's dash on a filled box, which reads as partly selected.",
    },
    {
      parts: ["card", "cardBody", "chart"],
      properties: ["textX", "textY", "textWidth", "textHeight"],
      reason:
        "The boxes match. The text inside them is the dates under the chart. A script places them and leaves out those that do not fit: recharts keeps the 32px the block asks for between two dates, and Nuxt UI's Chart has no prop for it.",
    },
    {
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "The area chart, which shows in every state. The block asks recharts for a `natural` curve, and Nuxt UI's Chart has only `linear`, `monotone` and `step`. Its scale, margins, dates and grid lines come from another script too. Outside the chart, only the shading of a few letters differs, where React writes a sentence as several texts and Vue as one.",
    },
  ],
});
