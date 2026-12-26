import { defineParity, type StateContext } from "../src/spec.ts";

export default defineParity({
  slug: "data-table",
  parts: {
    frame: { reference: "div:has(> * > table)", skinned: "div:has(> * > table)" },
    container: {
      reference: '[data-slot="table-container"]',
      skinned: '[data-slot="root"]:has(> table)',
    },
    table: { reference: "table", skinned: "table" },
    header: { reference: "thead", skinned: "thead" },
    body: { reference: "tbody", skinned: "tbody" },
    // Nuxt UI's separator is also a table row.
    row: { reference: "tr", skinned: 'tr:not([data-slot="separator"])' },
    head: { reference: "th", skinned: "th" },
    cell: { reference: "td", skinned: "td" },
    checkbox: { reference: '[role="checkbox"]', skinned: '[role="checkbox"]' },
    check: { reference: '[role="checkbox"] svg', skinned: '[role="checkbox"] .iconify' },
    button: {
      reference: "button:not([role])",
      skinned: "button:not([role])",
    },
    buttonIcon: {
      reference: "button:not([role]) svg",
      skinned: "button:not([role]) .iconify",
    },
    filter: { reference: "input[placeholder]", skinned: "input[placeholder]" },
    selectionCount: {
      reference: "[data-example] .flex-1.text-sm",
      skinned: "[data-example] .flex-1.text-sm",
    },
    menu: { reference: '[role="menu"]', skinned: '[role="menu"]' },
    menuItem: { reference: '[role^="menuitem"]', skinned: '[role^="menuitem"]' },
  },
  interactive: ["checkbox", "button"],
  states: [
    ...["Columns", "Open menu"].map((name) => ({
      name: `${name} open`,
      examples: ["Demo"],
      enter: async ({ page, example }: StateContext) => {
        await example.getByRole("button", { name }).first().click();
        await page.getByRole("menu").waitFor();
      },
    })),
    ...["ascending", "descending"].map((name, index) => ({
      name: `sorted ${name}`,
      examples: ["Demo"],
      enter: async ({ page, example }: StateContext) => {
        await example.getByRole("button", { name: "Email" }).click({ clickCount: index + 1 });
        await page.mouse.move(0, 0);
      },
    })),
    ...["Select row", "Select all"].map((name) => ({
      name: `${name} checked`,
      examples: ["Demo"],
      enter: async ({ page, example }: StateContext) => {
        await example.getByRole("checkbox", { name }).first().click();
        await page.mouse.move(0, 0);
      },
    })),
    ...[
      { name: "filtered", text: "a" },
      { name: "nothing found", text: "nobody" },
    ].map(({ name, text }) => ({
      name,
      examples: ["Demo"],
      enter: async ({ example }: StateContext) => {
        await example.getByPlaceholder("Filter emails...").fill(text);
      },
    })),
  ],
  gaps: [
    {
      examples: ["Demo"],
      states: ["nothing"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "Two pixels of one letter in the row count. React writes the sentence as several texts and Vue as one, and the browser shades the letters of each text by itself. Split the same way, the letter changes in Nuxt UI too.",
    },
    {
      examples: ["Demo"],
      states: ["press"],
      parts: ["menu", "menuItem", "screenshot"],
      properties: ["count", "pixels"],
      reason:
        "shadcn/ui's menu is already open while its trigger is held down. Reka UI opens a menu only once the button is released, and a skin cannot change when.",
    },
    {
      states: ["Select"],
      parts: ["checkbox", "check"],
      properties: ["background", "color"],
      reason:
        "When only some rows are selected, shadcn/ui's header checkbox shows a check mark on the unchecked grey box, which reads as checked. The skin's Checkbox keeps Nuxt UI's dash on a filled box, which reads as partly selected. This is Checkbox's look, not Table's.",
    },
    {
      states: ["Columns", "Open"],
      parts: ["button"],
      properties: ["background"],
      reason:
        "In dark mode, shadcn/ui's trigger keeps its hover background while the menu it opened is under the pointer's reach. Nuxt UI turns off pointer events on the page while a menu is open, so its trigger is not hovered. Only the menu's `modal` prop changes that, and it also changes how the menu behaves.",
    },
  ],
});
