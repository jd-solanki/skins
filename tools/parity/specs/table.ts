import { defineParity } from "../src/spec.ts";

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
    footerCell: { reference: "tfoot td", skinned: "tfoot th" },
    caption: { reference: '[data-slot="table-caption"]', skinned: "caption" },
    action: { reference: '[data-slot="button"]', skinned: '[data-slot="base"]:is(button)' },
    actionIcon: { reference: '[data-slot="button"] svg', skinned: "button .iconify" },
  },
  interactive: ["container", "row"],
  states: [
    {
      name: "open-action",
      examples: ["Actions"],
      // What a menu does to its trigger while it is open.
      enter: async ({ example }) => {
        const trigger = example.getByRole("button", { name: "Open menu" }).first();
        await trigger.evaluate((button) => button.setAttribute("aria-expanded", "true"));
      },
    },
  ],
});
