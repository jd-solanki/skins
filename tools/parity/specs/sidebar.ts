import { defineParity, type StateContext } from "../src/spec.ts";

async function toggle({ example }: StateContext) {
  await example.getByRole("button", { name: "Toggle Sidebar" }).last().click();
}

async function toggleWithRail({ app, page }: StateContext) {
  const rail = { reference: '[data-slot="sidebar-rail"]', skinned: '[data-slot="rail"]' };
  // Dispatched, because the frame cuts off the half of the rail that the pointer would hit.
  await page.locator(rail[app]).dispatchEvent("click");
}

// By `data-sidebar`, because a tooltip or a collapsible around the button replaces its `data-slot`.
const menuButton = {
  reference: '[data-sidebar="menu-button"]',
  skinned: '[data-slot="link"]:not([data-slot="childList"] *)',
};
const tooltip = {
  reference: '[data-slot="tooltip-content"]',
  skinned: '[data-slot="content"]:has(> [data-slot="text"])',
};

const disabledWithTooltip =
  "shadcn/ui's disabled menu button is not disabled once it has a tooltip: the tooltip's trigger keeps the `disabled` prop for itself. Nuxt UI's stays disabled, as it should.";

export default defineParity({
  slug: "sidebar",
  parts: {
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
    menuButton,
    icon: {
      reference: '[data-sidebar="menu-button"] > svg:first-child',
      skinned: '[data-slot="linkLeadingIcon"]',
    },
    chevron: {
      reference: '[data-sidebar="menu-button"] > svg:last-child:not(:first-child)',
      skinned: '[data-slot="linkTrailingIcon"]',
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
    separator: { reference: '[data-slot="sidebar-separator"]', skinned: '[data-slot="separator"]' },
    trigger: {
      reference: '[data-slot="sidebar-trigger"]',
      skinned: 'main [data-slot="base"]',
    },
    rail: { reference: '[data-slot="sidebar-rail"]', skinned: '[data-slot="rail"]' },
    tooltip,
  },
  interactive: ["menuButton", "subButton", "trigger", "rail"],
  states: [
    { name: "toggled", examples: ["Default", "Icon"], enter: toggle },
    { name: "collapsed by rail", examples: ["Floating", "Right"], enter: toggleWithRail },
    {
      name: "hover collapsed rail",
      examples: ["Floating"],
      enter: async (context) => {
        await toggleWithRail(context);
        const frame = (await context.example.boundingBox())!;
        await context.page.mouse.move(frame.x + 4, frame.y + 200);
      },
    },
    {
      name: "submenu closed",
      examples: ["Submenu"],
      enter: ({ example }) => example.getByRole("button", { name: "Playground" }).click(),
    },
    {
      name: "tooltip",
      examples: ["Icon"],
      enter: async ({ app, page }) => {
        await page.locator(menuButton[app]).nth(1).hover();
        await page.locator(tooltip[app]).waitFor();
      },
    },
  ],
  gaps: [
    {
      examples: ["Icon"],
      states: ["rest", "hover", "press", "focus", "tooltip"],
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
      examples: ["Icon"],
      parts: ["menuButton", "icon"],
      properties: ["opacity", "background", "color"],
      reason: disabledWithTooltip,
    },
    {
      examples: ["Icon"],
      states: ["focus"],
      parts: ["example"],
      properties: ["state"],
      reason: disabledWithTooltip,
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
