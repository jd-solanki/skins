import { defineParity, type StateContext } from "../src/spec.ts";

async function openMenu({ page, example }: StateContext) {
  await example
    .getByRole("button", { name: /open menu|columns/i })
    .first()
    .click();
  await page.getByRole("menu").waitFor();
}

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
      reference: "[data-example] button:not([role])",
      skinned: "[data-example] button:not([role])",
    },
    buttonIcon: {
      reference: "[data-example] button:not([role]) svg",
      skinned: "[data-example] button:not([role]) .iconify",
    },
    filter: { reference: "input[placeholder]", skinned: "input[placeholder]" },
    selectionCount: {
      reference: '[data-slot="selection-count"]',
      skinned: '[data-slot="selection-count"]',
    },
    menu: { reference: '[role="menu"]', skinned: '[role="menu"]' },
    menuItem: { reference: '[role^="menuitem"]', skinned: '[role^="menuitem"]' },
  },
  interactive: ["row", "checkbox", "button"],
  states: [
    { name: "menu open", examples: ["Row Actions", "Toolbar And Pagination"], enter: openMenu },
    ...["ascending", "descending"].map((name, index) => ({
      name: `sorted ${name}`,
      examples: ["Sorting"],
      enter: async ({ page, example }: StateContext) => {
        await example.getByRole("button", { name: "Email" }).click({ clickCount: index + 1 });
        await page.mouse.move(0, 0);
      },
    })),
    {
      name: "row selected by click",
      examples: ["Toolbar And Pagination"],
      enter: async ({ page, example }) => {
        await example.getByRole("checkbox", { name: "Select row" }).first().click();
        await page.mouse.move(0, 0);
      },
    },
    {
      name: "all rows selected by click",
      examples: ["Row Selection", "Toolbar And Pagination"],
      enter: async ({ page, example }) => {
        await example.getByRole("checkbox", { name: "Select all" }).click();
        await page.mouse.move(0, 0);
      },
    },
  ],
  gaps: [
    {
      examples: ["Row Selection", "Toolbar And Pagination"],
      parts: ["checkbox", "check"],
      properties: ["background", "color"],
      reason:
        "When only some rows are selected, shadcn/ui's header checkbox shows a check mark on the unchecked grey box, which reads as checked. The skin's Checkbox keeps Nuxt UI's dash on a filled box, which reads as partly selected. This is Checkbox's look, not Table's.",
    },
    {
      examples: ["Row Actions", "Toolbar And Pagination"],
      states: ["menu"],
      parts: ["button"],
      properties: ["background"],
      reason:
        "In dark mode, shadcn/ui's trigger keeps its hover background while the menu it opened is under the pointer's reach. Nuxt UI turns off pointer events on the page while a menu is open, so its trigger is not hovered. Only the menu's `modal` prop changes that, and it also changes how the menu behaves.",
    },
  ],
});
