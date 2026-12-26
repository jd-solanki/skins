import { defineParity, type StateContext } from "../src/spec.ts";

/** The items to hover in each example, by their index. An item seen in one is left out of the next. */
const hoveredItems: Record<string, readonly number[]> = {
  Demo: [0, 1, 2, 3, 4, 5, 6, 7],
  Submenu: [2],
  Shortcuts: [4],
  Groups: [4, 8],
  Icons: [0, 3],
  Checkboxes: [0],
  Radio: [0, 3],
  Destructive: [2],
  "Disabled Checkbox": [1],
};
const examples = ["Basic", ...Object.keys(hoveredItems)];

async function open({ page, example }: StateContext) {
  await example.getByText("Right click here").click({ button: "right" });
  await page.getByRole("menu").waitFor();
}

async function openSubmenu(context: StateContext) {
  await open(context);
  await context.page.getByRole("menuitem", { name: "More Tools" }).hover();
  await context.page.getByRole("menuitem", { name: "Save Page..." }).waitFor();
}

const hoverItems = [...new Set(Object.values(hoveredItems).flat())].map((index) => ({
  name: `hover item ${index}`,
  examples: examples.filter((name) => hoveredItems[name]?.includes(index)),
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

const openSides = ["top", "right", "bottom", "left"].map((side) => ({
  name: `open ${side}`,
  examples: ["Sides"],
  enter: async ({ page, example }: StateContext) => {
    await example.getByText(`Right click (${side})`).click({ button: "right" });
    await page.getByRole("menu").waitFor();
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
      reference: '[role^="menuitem"] > span svg, [role="menuitem"] > .lucide-chevron-right',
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
    ...openSides,
    {
      name: "open, another radio item chosen",
      examples: ["Radio"],
      enter: async (context) => {
        await open(context);
        await context.page.locator('[role^="menuitem"]', { hasText: "Colm Tuite" }).click();
      },
    },
    {
      name: "press item",
      examples: ["Basic"],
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
      examples: ["Basic"],
      enter: async ({ page, example }) => {
        // Without this much room the menu has to open to the left of the pointer.
        await example.evaluate((node: HTMLElement) => (node.style.marginInlineStart = "680px"));
        await open({ app: "reference", page, example });
      },
    },
  ],
  gaps: [
    {
      examples: ["Sides"],
      states: ["top", "bottom", "left"],
      parts: ["content", "item", "screenshot"],
      properties: ["x", "y", "textX", "textY", "pixels"],
      reason:
        "Nuxt UI's context menu has no side to choose: Reka UI fixes it to the right of the pointer, and to the left only when there is no room. A class cannot know which side an example asks for.",
    },
  ],
});
