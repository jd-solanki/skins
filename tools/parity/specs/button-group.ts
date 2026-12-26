import { defineParity, type StateContext } from "../src/spec.ts";

const popup = {
  reference:
    '[data-slot="tooltip-content"], [data-slot^="dropdown-menu-"][data-slot$="content"], [data-slot="select-content"], [data-slot="popover-content"]',
  skinned: '[data-slot="content"]',
};

const menus = ["Demo", "Dropdown Menu"];

async function openMenu({ page, example }: StateContext) {
  await example.getByRole("button").last().focus();
  await page.keyboard.press("Enter");
  await page.getByRole("menu").waitFor();
}

async function waitForPopup({ app, page }: StateContext) {
  await page.locator(popup[app]).waitFor();
}

async function toggleVoice({ page, example }: StateContext) {
  await example.getByRole("button").last().click();
  await page.mouse.move(0, 0);
  await example.getByPlaceholder("Record and send audio...").waitFor();
}

export default defineParity({
  slug: "button-group",
  parts: {
    button: {
      reference: '[data-example] button:not([role="combobox"], [data-slot="input-group-addon"] *)',
      skinned: '[data-example] button:not([role="combobox"], [data-slot="trailing"] *)',
    },
    icon: {
      reference: '[data-example] svg:not([role="combobox"] *)',
      skinned: '[data-example] .iconify:not([role="combobox"] *)',
    },
    separator: {
      reference: '[data-slot="button-group-separator"]',
      skinned: '[data-slot="border"]',
    },
    input: {
      reference: '[data-slot="input"]',
      skinned: ':not(:has(> [data-slot="trailing"])) > input[data-slot="base"]',
    },
    text: { reference: '[data-slot="button-group-text"]', skinned: 'span[data-slot="base"]' },
    select: { reference: '[data-slot="select-trigger"]', skinned: '[role="combobox"]' },
    inputGroup: {
      reference: '[data-slot="input-group"]',
      skinned: '[data-slot="root"]:has(> [data-slot="trailing"])',
    },
    groupInput: {
      reference: '[data-slot="input-group-control"]',
      skinned: ':has(> [data-slot="trailing"]) > input',
    },
    voiceButton: {
      reference: '[data-slot="input-group-addon"] button',
      skinned: '[data-slot="trailing"] button',
    },
    popup,
    menuItem: { reference: '[role^="menuitem"]', skinned: '[role^="menuitem"]' },
    menuIcon: { reference: '[role^="menuitem"] svg', skinned: '[role^="menuitem"] .iconify' },
    option: { reference: '[role="option"]', skinned: '[role="option"]' },
    optionName: {
      reference: '[role="option"] .text-muted-foreground',
      skinned: '[role="option"] .text-muted-foreground',
    },
    title: { reference: '[data-slot="popover-title"]', skinned: '[data-slot="content"] h2' },
    textarea: { reference: '[data-slot="textarea"]', skinned: "textarea" },
    help: { reference: '[data-slot="field-description"]', skinned: '[data-slot="help"]' },
  },
  interactive: ["button", "input", "groupInput", "select"],
  states: [
    { name: "open menu", examples: menus, enter: openMenu },
    {
      name: "open submenu",
      examples: ["Demo"],
      enter: async (context) => {
        await openMenu(context);
        await context.page.getByRole("menuitem", { name: "Label As..." }).hover();
        await context.page.getByText("Personal").waitFor();
      },
    },
    {
      name: "tooltip",
      examples: ["Nested"],
      enter: async (context) => {
        const icon = { reference: "svg", skinned: ".iconify" }[context.app];
        await context.example.locator(icon).last().hover();
        await waitForPopup(context);
      },
    },
    {
      name: "tooltip",
      examples: ["Input Group"],
      enter: async (context) => {
        await context.example.getByRole("button").last().hover();
        await waitForPopup(context);
      },
    },
    { name: "voice enabled", examples: ["Input Group"], enter: toggleVoice },
    {
      name: "open options",
      examples: ["Select"],
      enter: async ({ page, example }) => {
        await example.getByRole("combobox").focus();
        await page.keyboard.press("Enter");
        await page.locator('[role="option"]:focus').waitFor();
      },
    },
    {
      name: "open popover",
      examples: ["Popover"],
      enter: async (context) => {
        await context.example.getByRole("button").last().click();
        await waitForPopup(context);
        await context.page.locator("textarea:focus").waitFor();
      },
    },
  ],
  gaps: [
    {
      examples: ["Demo", "Dropdown Menu"],
      states: ["press"],
      parts: ["popup", "menuItem", "menuIcon", "screenshot"],
      reason:
        "shadcn/ui opens a menu as soon as the mouse button goes down, Nuxt UI once it is released. The scripts of Base UI and Reka UI decide this.",
    },
    {
      examples: ["Nested"],
      states: ["tooltip"],
      parts: ["popup", "screenshot"],
      properties: ["x", "y", "textX", "textY", "pixels"],
      reason:
        "The docs open the tooltip from the whole addon. Nuxt UI's Input renders that box itself, so the app can only put a Tooltip on the icon inside it, and the tooltip sits closer to that icon.",
    },
    {
      examples: ["Input Group"],
      states: ["enabled"],
      parts: ["icon", "voiceButton", "screenshot"],
      properties: ["opacity", "pixels"],
      reason:
        "shadcn/ui dims an addon when the app also sets `data-disabled` on the group, which the docs do not do here. Nuxt UI has only the input's `disabled`, so the skin dims the slots of every disabled input.",
    },
    {
      examples: ["Dropdown Menu", "Popover"],
      states: ["open"],
      parts: ["popup", "menuItem", "menuIcon", "title", "textarea", "help", "screenshot"],
      properties: ["x", "textX", "contentX", "pixels"],
      reason:
        "Without room to align with the end of its trigger, Base UI's script aligns a popup with the start instead. Reka UI's script keeps the end and moves the popup into the window. In the middle of a page both sit in the same place.",
    },
    {
      examples: ["Popover"],
      states: ["open"],
      parts: ["popup"],
      properties: ["textWidth"],
      reason:
        "shadcn/ui's hidden label sits 1px left of the visible text. The Nuxt UI example names the textarea with `aria-label`, because a FormField keeps a gap below a label nobody sees.",
    },
  ],
});
