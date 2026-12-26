import { defineParity, type StateContext } from "../src/spec.ts";
import { day, setToday } from "./calendar.ts";

const pickers = [
  "Demo",
  "Basic",
  "Range Picker",
  "Date of Birth",
  "Input",
  "Time Picker",
  "Natural Language Picker",
];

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
    label: { reference: '[data-slot="field-label"]', skinned: 'label[data-slot="label"]' },
    input: { reference: "[data-example] input", skinned: "[data-example] input" },
    note: { reference: "[data-example] .px-1", skinned: "[data-example] .px-1" },
    content,
    calendar: {
      reference: '[data-slot="calendar"]',
      skinned: '[data-slot="content"] > [data-slot="root"]',
    },
    caption: {
      reference: ".rdp-caption_label",
      skinned: '[data-slot="heading"] :is([data-slot="headingLabel"], [role="combobox"])',
    },
    navButton: {
      reference: ".rdp-button_previous, .rdp-button_next",
      skinned: '[data-slot="header"] > button',
    },
    weekday: { reference: ".rdp-weekday", skinned: '[data-slot="headCell"]' },
    cell: { reference: "td.rdp-day", skinned: '[data-slot="cell"]' },
    day: { reference: "td.rdp-day > button", skinned: '[data-slot="cellTrigger"]' },
  },
  interactive: ["trigger"],
  gaps: [
    {
      examples: ["Range Picker"],
      states: ["open"],
      parts: ["caption"],
      properties: ["count"],
      reason:
        'shadcn/ui writes a caption above each month. Nuxt UI writes one heading for all of them, such as "January - February 2025", and a skin cannot split it.',
    },
    {
      examples: ["Range Picker"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "React writes the two dates as several pieces of text, Nuxt UI's label as one. The browser rounds the letters of each piece apart, which shades one pixel differently.",
    },
  ],
  beyondAppConfig: [
    'The distance of the popover in "Input" and "Natural Language Picker". The skin moves every popover 4px towards its trigger, because Nuxt UI\'s default is 8px and shadcn/ui\'s 4px. An example with its own `sideOffset` therefore writes 4px more than shadcn/ui\'s.',
  ],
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
      name: "open by arrow key",
      examples: ["Input", "Natural Language Picker"],
      enter: async ({ app, page, example }) => {
        await example.locator("input").focus();
        await page.keyboard.press("ArrowDown");
        await page.locator(content[app]).waitFor();
      },
    },
    {
      name: "typed",
      examples: ["Input", "Natural Language Picker"],
      enter: async (context) => {
        await context.example.locator("input").fill("July 4, 2025");
        await open(context);
      },
    },
    {
      name: "open, day hovered",
      examples: ["Demo"],
      enter: async (context) => {
        await open(context);
        await day(context, "2025-06-17").hover();
      },
    },
    {
      name: "open, today marked",
      examples: ["Demo"],
      enter: async (context) => {
        await setToday(context.page, "2025-06-17");
        await open(context);
      },
    },
    {
      name: "open, day picked",
      examples: ["Demo"],
      enter: async (context) => {
        await open(context);
        await day(context, "2025-06-17").click();
      },
    },
    {
      name: "picked and closed",
      examples: pickers.filter((name) => name !== "Range Picker"),
      enter: async (context) => {
        await open(context);
        await day(context, "2025-06-17").click();
        await context.page.keyboard.press("Escape");
        await context.page.locator(content[context.app]).waitFor({ state: "hidden" });
      },
    },
  ],
});
