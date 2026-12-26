import { defineParity, type StateContext } from "../src/spec.ts";

const examples = [
  "Demo",
  "Basic",
  "Submenu",
  "Shortcuts",
  "Icons",
  "Checkboxes",
  "Checkboxes Icons",
  "Radio Group",
  "Radio Icons",
  "Destructive",
  "Avatar",
  "Complex",
  "Long Text",
];

/** The items to hover, one at a time. The other examples only repeat their looks. */
const hoveredItems = {
  Demo: [0, 4, 5, 8],
  Checkboxes: [0, 1, 2],
  "Radio Icons": [0, 1],
  Destructive: [0, 2],
  Complex: [2, 5, 7, 10, 13],
  "Long Text": [0, 2],
};

const triggers = ["Demo", "Avatar"];

const hoverTrigger = ({ example }: StateContext) => example.getByRole("button").hover();

async function open({ page, example }: StateContext) {
  await example.getByRole("button").click();
  await page.getByRole("menu").waitFor();
}

async function openByKeyboard({ page, example }: StateContext) {
  await example.getByRole("button").focus();
  await page.keyboard.press("Enter");
  await page.getByRole("menu").waitFor();
}

/** Opens the menu, then one submenu inside the other. */
function openSubmenus(...path: { name: string; opens: string }[]) {
  return async (context: StateContext) => {
    await open(context);
    for (const { name, opens } of path) {
      await context.page.getByRole("menuitem", { name }).hover();
      await context.page.locator('[role^="menuitem"]', { hasText: opens }).first().waitFor();
    }
  };
}

const hoverItems = Object.entries(hoveredItems).flatMap(([example, indexes]) =>
  indexes.map((index) => ({
    name: `hover item ${index}`,
    examples: [example],
    enter: async (context: StateContext) => {
      await open(context);
      // Forced, because a disabled item lets the pointer through.
      await context.page.locator('[role^="menuitem"]').nth(index).hover({ force: true });
      if (await isSubmenuTrigger(context, index)) {
        await context.page.getByRole("menu").nth(1).waitFor();
      }
    },
  })),
);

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
  states: [
    // The other triggers repeat the look of the first.
    { name: "hover trigger", examples: triggers, enter: hoverTrigger },
    {
      name: "press trigger",
      examples: triggers,
      enter: async (context) => {
        await hoverTrigger(context);
        await context.page.mouse.down();
      },
    },
    {
      name: "focus trigger",
      examples: triggers,
      enter: async ({ page, example }) => {
        // A key press first makes the browser treat the focus as keyboard focus.
        await page.keyboard.press("Shift");
        await example.getByRole("button").focus();
      },
    },
    { name: "open by pointer", examples, enter: open },
    { name: "open by keyboard", examples: ["Demo", "Avatar", "Complex"], enter: openByKeyboard },
    ...hoverItems,
    {
      name: "hold item",
      examples: ["Demo"],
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
        await openSubmenus({ name: "Invite users", opens: "Email" })(context);
        await context.page.getByRole("menuitem", { name: "Email" }).hover();
      },
    },
    {
      name: "open nested submenu",
      examples: ["Submenu"],
      enter: openSubmenus(
        { name: "Invite users", opens: "Email" },
        { name: "More options", opens: "Slack" },
      ),
    },
    {
      name: "open recent projects",
      examples: ["Complex"],
      enter: openSubmenus(
        { name: "Open Recent", opens: "Project Alpha" },
        { name: "More Projects", opens: "Project Gamma" },
      ),
    },
    {
      name: "open notification types",
      examples: ["Complex"],
      enter: openSubmenus(
        { name: "Settings", opens: "Keyboard Shortcuts" },
        { name: "Notifications", opens: "Push Notifications" },
      ),
    },
  ],
  gaps: [
    {
      examples: triggers,
      states: ["press"],
      reason:
        "shadcn/ui's menu opens as soon as the mouse button goes down, Nuxt UI's once it is released.",
    },
    {
      examples: ["Demo", "Shortcuts", "Complex"],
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
});
