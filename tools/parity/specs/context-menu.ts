import { defineParity, type StateContext } from "../src/spec.ts";

/** How many items the menu of each example has. */
const itemCounts = {
  Default: 3,
  Icons: 4,
  Shortcuts: 3,
  Checkboxes: 3,
  Submenu: 3,
};
const examples = Object.keys(itemCounts);

async function open({ page, example }: StateContext) {
  await example.getByText("Right click here").click({ button: "right" });
  await page.getByRole("menu").waitFor();
}

async function openSubmenu(context: StateContext) {
  await open(context);
  await context.page.getByRole("menuitem", { name: "More Tools" }).hover();
  await context.page.getByRole("menuitem", { name: "Save Page..." }).waitFor();
}

const hoverItems = Array.from({ length: Math.max(...Object.values(itemCounts)) }, (_, index) => ({
  name: `hover item ${index}`,
  examples: examples.filter((name) => itemCounts[name as keyof typeof itemCounts] > index),
  enter: async (context: StateContext) => {
    await open(context);
    const item = context.page.locator('[role^="menuitem"]').nth(index);
    // Forced, because a disabled item lets the pointer through.
    await item.hover({ force: true });
    if ((await item.getAttribute("aria-haspopup")) !== null) {
      await context.page.getByRole("menu").nth(1).waitFor();
    }
  },
}));

export default defineParity({
  slug: "context-menu",
  parts: {
    trigger: {
      reference: '[data-slot="context-menu-trigger"]',
      skinned: "[data-state]:not([data-slot])",
    },
    content: {
      reference: '[data-slot="context-menu-content"], [data-slot="context-menu-sub-content"]',
      skinned: '[data-slot="content"]',
    },
    label: {
      reference: '[data-slot="context-menu-label"]',
      skinned: '[data-slot="content"] [data-slot="label"]',
    },
    separator: {
      reference: '[data-slot="context-menu-separator"]',
      skinned: '[data-slot="separator"]',
    },
    item: { reference: '[role^="menuitem"]', skinned: '[role^="menuitem"]' },
    icon: {
      reference: '[role^="menuitem"] > svg:not(.lucide-chevron-right)',
      skinned: '[data-slot="itemLeadingIcon"]',
    },
    checkOrChevron: {
      reference: '[role="menuitemcheckbox"] > span svg, [role="menuitem"] > .lucide-chevron-right',
      skinned: '[data-slot="itemTrailingIcon"]',
    },
    shortcut: {
      reference: '[data-slot="context-menu-shortcut"]',
      skinned: '[data-slot="itemTrailingKbds"]',
    },
  },
  interactive: ["trigger"],
  states: [
    { name: "open", examples, enter: open },
    {
      name: "open, first item by keyboard",
      examples,
      enter: async (context) => {
        await open(context);
        // Keys pressed before the menu holds the focus are lost.
        await context.page.locator('[role="menu"]:focus').waitFor();
        await context.page.keyboard.press("ArrowDown");
      },
    },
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
        await context.page.getByRole("menuitem", { name: "Save Page..." }).hover();
      },
    },
    {
      name: "hover destructive submenu item",
      examples: ["Submenu"],
      enter: async (context) => {
        await openSubmenu(context);
        await context.page.getByRole("menuitem", { name: "Delete" }).hover();
      },
    },
    {
      name: "open at the right edge",
      examples: ["Default"],
      enter: async ({ page, example }) => {
        // Without this much room the menu has to open to the left of the pointer.
        await example.evaluate((node: HTMLElement) => (node.style.marginInlineStart = "680px"));
        await open({ app: "reference", page, example });
      },
    },
  ],
});
