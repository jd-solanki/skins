import { defineParity, type StateContext } from "../src/spec.ts";

function hoverRow(text: string) {
  return ({ example }: StateContext) => example.getByText(text, { exact: true }).hover();
}

export default defineParity({
  slug: "table",
  parts: {
    container: {
      reference: '[data-slot="table-container"]',
      skinned: '[data-slot="root"]:has(> table)',
    },
    table: { reference: '[data-slot="table"]', skinned: "table" },
    header: { reference: '[data-slot="table-header"]', skinned: "thead" },
    body: { reference: '[data-slot="table-body"]', skinned: "tbody" },
    footer: { reference: '[data-slot="table-footer"]', skinned: "tfoot" },
    // Nuxt UI's separator is also a table row, and its empty row has no slot name.
    row: { reference: '[data-slot="table-row"]', skinned: 'tr:not([data-slot="separator"])' },
    head: { reference: '[data-slot="table-head"]', skinned: "thead th" },
    cell: { reference: "tbody td", skinned: "tbody td" },
    footerLabel: { reference: "tfoot td:first-child", skinned: "tfoot th:first-child" },
    footerTotal: { reference: "tfoot td:last-child", skinned: "tfoot th:last-child" },
    caption: { reference: '[data-slot="table-caption"]', skinned: "caption" },
    action: { reference: "tbody button", skinned: "tbody button" },
    actionIcon: { reference: "tbody button svg", skinned: "tbody button .iconify" },
  },
  interactive: ["container", "action"],
  states: [
    { name: "row hover", examples: ["Demo", "Selected"], enter: hoverRow("INV002") },
    { name: "header hover", examples: ["Demo"], enter: hoverRow("Method") },
    { name: "footer hover", examples: ["Demo"], enter: hoverRow("Total") },
    {
      name: "menu open",
      examples: ["Actions"],
      // With the keyboard, because Reka UI hides the pointer from the page while a menu is open.
      enter: async ({ page, example }) => {
        await example.getByRole("button", { name: "Open menu" }).first().focus();
        await page.keyboard.press("Enter");
        await page.getByRole("menuitem").first().waitFor();
      },
    },
  ],
  gaps: [
    {
      examples: ["Actions"],
      states: ["press"],
      parts: ["menu", "menuItem", "screenshot"],
      properties: ["count", "pixels"],
      reason:
        "shadcn/ui's menu is already open while its trigger is held down. Reka UI opens a menu only once the button is released, and a skin cannot change when.",
    },
    {
      parts: ["footerLabel"],
      properties: ["width"],
      reason:
        "Not visible. The docs stretch the footer's first cell over three columns. Nuxt UI's Table sets a column span on body cells only, so its footer has an empty cell for each column.",
    },
  ],
});
