import { defineParity, type StateContext } from "../src/spec.ts";

/** How many items the menu of each example has. */
const itemCounts = {
  Default: 6,
  Icons: 4,
  Shortcuts: 3,
  Destructive: 3,
  Checkboxes: 3,
  "Checkboxes With Icons": 3,
  Submenu: 3,
  "Long Text": 4,
};
const examples = Object.keys(itemCounts);

async function open({ page, example }: StateContext) {
  await example.getByRole("button").click();
  await page.getByRole("menu").waitFor();
}

async function openByKeyboard({ page, example }: StateContext) {
  await example.getByRole("button").focus();
  await page.keyboard.press("Enter");
  await page.getByRole("menu").waitFor();
}

async function openSubmenu(context: StateContext) {
  await open(context);
  await context.page.getByRole("menuitem", { name: "Invite users" }).hover();
  await context.page.getByRole("menuitem", { name: "Email" }).waitFor();
}

async function openNestedSubmenu(context: StateContext) {
  await openSubmenu(context);
  await context.page.getByRole("menuitem", { name: "More options" }).hover();
  await context.page.getByRole("menuitem", { name: "Slack" }).waitFor();
}

const hoverItems = Array.from({ length: Math.max(...Object.values(itemCounts)) }, (_, index) => ({
  name: `hover item ${index}`,
  examples: examples.filter((name) => itemCounts[name as keyof typeof itemCounts] > index),
  enter: async (context: StateContext) => {
    await open(context);
    // Forced, because a disabled item lets the pointer through.
    await context.page.locator('[role^="menuitem"]').nth(index).hover({ force: true });
    if (await isSubmenuTrigger(context, index)) {
      await context.page.getByRole("menu").nth(1).waitFor();
    }
  },
}));

async function isSubmenuTrigger({ page }: StateContext, index: number) {
  const item = page.locator('[role^="menuitem"]').nth(index);
  return (await item.getAttribute("aria-haspopup")) !== null;
}

export default defineParity({
  slug: "dropdown-menu",
  parts: {
    trigger: { reference: "[data-example] button", skinned: "[data-example] button" },
    content: {
      reference: '[data-slot="dropdown-menu-content"], [data-slot="dropdown-menu-sub-content"]',
      skinned: '[data-slot="content"]',
    },
    label: {
      reference: '[data-slot="dropdown-menu-label"]',
      skinned: '[data-slot="content"] [data-slot="label"]',
    },
    separator: {
      reference: '[data-slot="dropdown-menu-separator"]',
      skinned: '[data-slot="separator"]',
    },
    item: { reference: '[role^="menuitem"]', skinned: '[role^="menuitem"]' },
    icon: {
      reference: '[role^="menuitem"] > svg:not(.lucide-chevron-right)',
      skinned: '[data-slot="itemLeadingIcon"]',
    },
    checkOrChevron: {
      reference: '[data-slot$="-indicator"] svg, [role^="menuitem"] > .lucide-chevron-right',
      skinned: '[data-slot="itemTrailingIcon"]',
    },
    shortcut: {
      reference: '[data-slot="dropdown-menu-shortcut"]',
      skinned: '[data-slot="itemTrailingKbds"]',
    },
  },
  interactive: ["trigger"],
  states: [
    { name: "open by pointer", examples, enter: open },
    { name: "open by keyboard", examples, enter: openByKeyboard },
    ...hoverItems,
    {
      name: "press item",
      examples: ["Default"],
      enter: async (context) => {
        await open(context);
        await context.page.getByRole("menuitem").first().hover();
        await context.page.mouse.down();
      },
    },
    {
      name: "hover submenu item",
      examples: ["Submenu"],
      enter: async (context) => {
        await openSubmenu(context);
        await context.page.getByRole("menuitem", { name: "Email" }).hover();
      },
    },
    { name: "open nested submenu", examples: ["Submenu"], enter: openNestedSubmenu },
  ],
  gaps: [
    {
      examples: ["Checkboxes With Icons"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "One pixel on the edge of the bell icon. Nuxt UI draws an icon as a CSS mask and shadcn/ui as an SVG, which the browser smooths differently.",
    },
    {
      examples: ["Shortcuts"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        'A few pixels on the edge of the last letter of "⇧⌘P". Nuxt UI puts each key in an element of its own, and the browser rounds where each one starts. shadcn/ui draws one string.',
    },
    {
      states: ["pointer"],
      parts: ["trigger"],
      properties: ["background"],
      reason:
        "In dark mode, shadcn/ui's trigger keeps its hover background while the menu it opened is under the pointer's reach. Nuxt UI turns off pointer events on the page while a menu is open, so its trigger is not hovered. Only the `modal` prop changes that, and it also changes how the menu behaves.",
    },
  ],
  beyondAppConfig: [
    "In dark mode, an outline button that has its menu open keeps a transparent background. Nuxt UI's `dark:` adds no specificity, so `aria-expanded:bg-muted` beats `dark:bg-transparent`.",
  ],
});
