import { defineParity, type StateContext } from "../src/spec.ts";
import { day, setToday } from "./calendar.ts";

const pickers = ["Default", "With Value", "Range"];

const content = { reference: '[data-slot="popover-content"]', skinned: '[data-slot="content"]' };

async function open({ app, page, example }: StateContext) {
  await example.getByRole("button").click();
  await page.locator(content[app]).waitFor();
}

export default defineParity({
  slug: "date-picker",
  parts: {
    trigger: { reference: "[data-example] button", skinned: "[data-example] button" },
    triggerIcon: {
      reference: "[data-example] button svg",
      skinned: "[data-example] button .iconify",
    },
    content,
    calendar: { reference: '[data-slot="calendar"]', skinned: '[data-slot="root"]' },
    caption: { reference: ".rdp-caption_label", skinned: '[data-slot="headingLabel"]' },
    navButton: {
      reference: ".rdp-button_previous, .rdp-button_next",
      skinned: '[data-slot="header"] button',
    },
    weekday: { reference: ".rdp-weekday", skinned: '[data-slot="headCell"]' },
    cell: { reference: "td.rdp-day", skinned: '[data-slot="cell"]' },
    day: { reference: "td.rdp-day > button", skinned: '[data-slot="cellTrigger"]' },
  },
  interactive: ["trigger"],
  states: [
    { name: "open by pointer", examples: pickers, enter: open },
    {
      name: "open by keyboard",
      examples: pickers,
      enter: async ({ app, page, example }) => {
        await example.getByRole("button").focus();
        await page.keyboard.press("Enter");
        await page.locator(content[app]).waitFor();
      },
    },
    {
      name: "open, day hovered",
      examples: pickers,
      enter: async (context) => {
        await open(context);
        await day(context, "2025-06-17").hover();
      },
    },
    {
      name: "open, today marked",
      examples: pickers,
      enter: async (context) => {
        await setToday(context.page, "2025-06-17");
        await open(context);
      },
    },
    {
      name: "open, day picked",
      examples: ["Default", "With Value"],
      enter: async (context) => {
        await open(context);
        await day(context, "2025-06-17").click();
      },
    },
    {
      name: "picked and closed",
      examples: ["Default", "With Value"],
      enter: async (context) => {
        await open(context);
        await day(context, "2025-06-17").click();
        await context.page.keyboard.press("Escape");
        await context.page.locator(content[context.app]).waitFor({ state: "hidden" });
      },
    },
  ],
});
