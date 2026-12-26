import { type CustomState, defineParity, type StateContext } from "../src/spec.ts";

const parts = {
  gap: { reference: '[data-slot="sidebar-gap"]', skinned: '[data-slot="gap"]' },
  container: { reference: '[data-slot="sidebar-container"]', skinned: '[data-slot="container"]' },
  panel: {
    reference: '[data-slot="sidebar-inner"], [data-slot="sidebar"]:not([data-state])',
    skinned: '[data-slot="inner"]',
  },
  header: { reference: '[data-slot="sidebar-header"]', skinned: '[data-slot="header"]' },
  body: { reference: '[data-slot="sidebar-content"]', skinned: '[data-slot="body"]' },
  footer: { reference: '[data-slot="sidebar-footer"]', skinned: '[data-slot="footer"]' },
  inset: { reference: '[data-slot="sidebar-inset"]', skinned: "[data-example] main" },
  // A sidebar collapsed to icons hides its labels: shadcn/ui fades them out, Nuxt UI omits them.
  label: {
    reference:
      '[data-slot="sidebar"]:not([data-collapsible="icon"]) [data-slot="sidebar-group-label"]',
    skinned: '[data-slot="item"] > [data-slot="label"]',
  },
  // By `data-sidebar`, because a tooltip or a menu around the button replaces its `data-slot`.
  menuButton: {
    reference: '[data-sidebar="menu-button"]',
    skinned:
      '[data-slot="link"]:not([data-slot="childList"] *), aside :is([data-slot="header"], [data-slot="footer"]) > [data-slot="base"]',
  },
  icon: {
    reference: '[data-sidebar="menu-button"] > svg:first-child',
    skinned: '[data-slot="linkLeadingIcon"]',
  },
  /** The square beside the name of the team. */
  logo: { reference: ".bg-sidebar-primary", skinned: ".bg-sidebar-primary" },
  // Cut off, and so not to be seen, in a sidebar collapsed to icons.
  chevron: {
    reference:
      '[data-slot="sidebar"]:not([data-collapsible="icon"]) [data-sidebar="menu-button"] > svg:last-child:not(:first-child)',
    skinned:
      'aside:not([data-collapsible="icon"]) :is([data-slot="linkTrailing"]:not([aria-expanded]) > [data-slot="linkTrailingIcon"], [data-slot="trailingIcon"])',
  },
  action: {
    reference: '[data-sidebar="menu-action"]',
    skinned:
      '[data-slot="linkTrailing"][aria-expanded], [data-slot="linkTrailing"] > [data-slot="base"]',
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
  separator: {
    reference: '[data-slot="sidebar-separator"]',
    skinned: 'aside [data-slot="separator"]',
  },
  trigger: {
    reference: '[data-slot="sidebar-trigger"]',
    skinned: '[data-example] main [data-slot="base"]',
  },
  rail: { reference: '[data-slot="sidebar-rail"]', skinned: '[data-slot="rail"]' },
  tooltip: {
    reference: '[data-slot="tooltip-content"]',
    skinned: '[data-slot="content"]:has(> [data-slot="text"])',
  },
  menu: { reference: '[role="menu"]', skinned: '[role="menu"]' },
  menuItem: { reference: '[role="menuitem"]', skinned: '[role="menuitem"]' },
};

const element = ({ app, page }: StateContext, part: keyof typeof parts, index = 0) =>
  page.locator(parts[part][app]).nth(index);

const toggle = (context: StateContext) => element(context, "trigger").click();
// Dispatched, because the frame cuts off the half of the rail that the pointer would hit.
const toggleWithRail = (context: StateContext) => element(context, "rail").dispatchEvent("click");
/** Without the open submenu, whose chevron does not turn in shadcn/ui's example. */
async function closeSubmenu(context: StateContext) {
  await context.example.getByRole("button", { name: "Playground" }).first().click();
  await element(context, "subButton").waitFor({ state: "hidden" });
}

/** Hover, press and focus of one element. */
function sweep(
  example: string,
  part: keyof typeof parts,
  index = 0,
  prepare: (context: StateContext) => Promise<unknown> = async () => {},
): CustomState[] {
  const hover = async (context: StateContext) => {
    await prepare(context);
    // Forced, because a disabled button lets the pointer through.
    await element(context, part, index).hover({ force: true });
  };
  return [
    { name: `hover ${part} ${index}`, examples: [example], enter: hover },
    {
      name: `press ${part} ${index}`,
      examples: [example],
      enter: async (context) => {
        await hover(context);
        await context.page.mouse.down();
      },
    },
    {
      name: `focus ${part} ${index}`,
      examples: [example],
      enter: async (context) => {
        await prepare(context);
        // Away from what was clicked, and a key press makes the browser show keyboard focus.
        await context.page.mouse.move(0, 0);
        await context.page.keyboard.press("Shift");
        await element(context, part, index).focus();
      },
    },
  ];
}

const isNoPress = ({ name }: CustomState) => !name.startsWith("press");

async function openTeamMenu(context: StateContext) {
  await closeSubmenu(context);
  await element(context, "menuButton").click();
  await element(context, "menu").waitFor();
}

async function openProjectMenu(context: StateContext) {
  await closeSubmenu(context);
  await element(context, "menuButton", 5).hover();
  await element(context, "action").click();
  await element(context, "menu").waitFor();
}

export default defineParity({
  slug: "sidebar",
  parts,
  states: [
    { name: "submenu closed", examples: ["Demo"], enter: closeSubmenu },
    // No press on what opens a menu: shadcn/ui's opens on the press, Nuxt UI's on the click.
    ...sweep("Demo", "menuButton", 0, closeSubmenu).filter(isNoPress),
    ...sweep("Demo", "menuButton", 1, closeSubmenu),
    ...sweep("Demo", "menuButton", 5, closeSubmenu),
    ...sweep("Demo", "menuButton", 8, closeSubmenu),
    ...sweep("Demo", "action", 0, closeSubmenu).filter(isNoPress),
    ...sweep("Demo", "trigger", 0, closeSubmenu),
    { name: "team menu", examples: ["Demo"], enter: openTeamMenu },
    {
      name: "hovered team",
      examples: ["Demo"],
      enter: async (context) => {
        await openTeamMenu(context);
        await element(context, "menuItem", 1).hover();
      },
    },
    {
      name: "hovered add",
      examples: ["Demo"],
      enter: async (context) => {
        await openTeamMenu(context);
        await element(context, "menuItem", 3).hover();
      },
    },
    { name: "project menu", examples: ["Demo"], enter: openProjectMenu },
    {
      name: "hovered project action",
      examples: ["Demo"],
      enter: async (context) => {
        await openProjectMenu(context);
        await element(context, "menuItem", 1).hover();
      },
    },
    {
      name: "user menu",
      examples: ["Demo"],
      enter: async (context) => {
        await closeSubmenu(context);
        await element(context, "menuButton", 9).click();
        await element(context, "menu").waitFor();
      },
    },
    { name: "collapsed", examples: ["Demo", "Inset"], enter: toggle },
    {
      name: "collapsed with tooltip",
      examples: ["Demo"],
      enter: async (context) => {
        await toggle(context);
        await element(context, "menuButton", 2).hover();
        await element(context, "tooltip").waitFor();
      },
    },
    ...sweep("Separator", "menuButton", 0),
    ...sweep("Separator", "menuButton", 3),
    ...sweep("Separator", "menuButton", 4).slice(0, 2),
    ...sweep("Submenu", "menuButton", 0),
    ...sweep("Submenu", "action", 0).slice(0, 2),
    ...sweep("Submenu", "subButton", 0),
    ...sweep("Submenu", "subButton", 1),
    {
      name: "submenu closed",
      examples: ["Submenu"],
      enter: (context) => element(context, "action").click(),
    },
    ...sweep("Badge", "menuButton", 1),
    ...["Floating", "Right"].flatMap((example) => sweep(example, "rail").slice(0, 1)),
    { name: "collapsed by rail", examples: ["Floating", "Right"], enter: toggleWithRail },
    {
      name: "hover collapsed rail",
      examples: ["Floating"],
      enter: async (context) => {
        await toggleWithRail(context);
        await element(context, "rail").hover();
      },
    },
  ],
  gaps: [
    {
      examples: ["Demo"],
      states: ["rest"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "The chevron of the open submenu. The docs example asks for a turned one with `data-[state=open]`, which Base UI never sets, so shadcn/ui's keeps pointing right. Nuxt UI's turns.",
    },
    {
      examples: ["Demo"],
      states: ["hovered"],
      parts: ["menuButton", "chevron", "screenshot"],
      properties: ["background", "color", "pixels"],
      reason:
        "The button of the open team menu. The docs example highlights it with `data-[state=open]`, which Base UI never sets, so shadcn/ui's is plain. Nuxt UI's is highlighted.",
    },
    {
      examples: ["Demo"],
      states: ["hovered"],
      parts: ["action"],
      properties: ["background"],
      reason:
        "The button of the open project menu. The skin keeps the background of an open ghost button. shadcn/ui's sidebar blocks ask for it with a class, but this example does not, and an app config cannot tell the two apart.",
    },
    {
      examples: ["Demo"],
      states: ["8"],
      parts: ["icon", "screenshot"],
      properties: ["color", "pixels"],
      reason:
        'The icon of the hovered "More" item. Nuxt UI sets the colour of an icon again on hover, so the faded colour the example gives it does not hold there.',
    },
    {
      examples: ["Demo", "Floating"],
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
    },
    {
      examples: ["Badge"],
      parts: ["menuButton"],
      properties: ["textWidth"],
      reason:
        "Nothing to see: Nuxt UI puts the badge inside the link, shadcn/ui beside it, so the link's text includes the badge.",
    },
    {
      examples: ["Separator"],
      parts: ["separator"],
      properties: ["width"],
      reason:
        "Nothing to see: shadcn/ui's separator is as wide as the sidebar and starts 8px in, so its end is cut off and its content scrolls sideways. The skin ends the line at the edge.",
    },
  ],
});
