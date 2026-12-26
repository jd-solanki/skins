import type { Locator, Page } from "playwright";

import { defineParity, type StateContext } from "../src/spec.ts";

const nextMonth = {
  reference: ".rdp-button_next",
  skinned: '[data-slot="header"] > button:last-child',
};
const previousMonth = {
  reference: ".rdp-button_previous",
  skinned: '[data-slot="header"] > button:first-child',
};

/** The button of one date, in its own month. */
export function day({ app, page }: StateContext, date: string): Locator {
  const selector = {
    reference: `td[data-day="${date}"] button`,
    skinned: `[data-slot="cellTrigger"][data-value="${date}"]`,
  };
  return page.locator(selector[app]).first();
}

const actions = {
  hover: (element: Locator) => element.hover({ force: true }),
  press: async (element: Locator, page: Page) => {
    await element.hover({ force: true });
    await page.mouse.down();
  },
  focus: async (element: Locator, page: Page) => {
    // A key press first makes the browser treat the focus as keyboard focus.
    await page.keyboard.press("Shift");
    await element.focus();
  },
};

/** Hovers, presses and focuses one day. */
function sweepDay(name: string, example: string, date: string) {
  return Object.entries(actions).map(([action, act]) => ({
    name: `${action} ${name}`,
    examples: [example],
    enter: (context: StateContext) => act(day(context, date), context.page),
  }));
}

/** Makes one date today. Playwright's own clock would reach the other pages of the context too. */
export function setToday(page: Page, date: string) {
  return page.evaluate((noon) => {
    const now = new Date(noon).getTime();
    Date.now = () => now;
    globalThis.Date = new Proxy(Date, {
      construct: (target, args) =>
        args.length > 0 ? Reflect.construct(target, args) : new target(now),
    });
  }, `${date}T12:00:00`);
}

/** Neither calendar redraws by itself when today changes, so this leaves the month and returns. */
function redrawWithToday(date: string) {
  return async (context: StateContext) => {
    const { app, page } = context;
    await setToday(page, date);
    await page.locator(nextMonth[app]).click();
    await day(context, "2025-07-15").waitFor();
    await page.locator(previousMonth[app]).click();
    await day(context, "2025-06-15").waitFor();
    await page.mouse.move(0, 0);
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  };
}

/** Hovers, presses and focuses the button for the next month. */
const sweepNextMonth = Object.entries(actions).map(([action, act]) => ({
  name: `${action} next month`,
  examples: ["Basic"],
  enter: ({ app, page }: StateContext) => act(page.locator(nextMonth[app]), page),
}));

/** Picks a month and a year. The reference app has native selects, the skinned app Nuxt UI's. */
async function pickMonthAndYear(context: StateContext) {
  const { app, page } = context;
  if (app === "reference") {
    await page.locator("select.rdp-months_dropdown").selectOption({ label: "Feb" });
    await page.locator("select.rdp-years_dropdown").selectOption({ label: "2024" });
  } else {
    for (const [name, option] of [
      ["Month", "Feb"],
      ["Year", "2024"],
    ] as const) {
      await page.getByRole("combobox", { name }).click();
      await page.getByRole("option", { name: option, exact: true }).click();
      await page.getByRole("listbox").waitFor({ state: "hidden" });
    }
  }
  await day(context, "2024-02-15").waitFor();
  await page.mouse.move(0, 0);
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
}

export default defineParity({
  slug: "calendar",
  parts: {
    root: {
      reference: '[data-slot="calendar"]',
      skinned: '[data-slot="root"]:has(> [data-slot="header"])',
    },
    caption: {
      reference: ".rdp-caption_label",
      skinned: '[data-slot="heading"] :is([data-slot="headingLabel"], [role="combobox"])',
    },
    captionIcon: {
      reference: ".rdp-caption_label svg",
      skinned: '[data-slot="heading"] .iconify',
    },
    navButton: {
      reference: ".rdp-button_previous, .rdp-button_next",
      skinned: '[data-slot="header"] > button',
    },
    navIcon: { reference: ".rdp-nav svg", skinned: '[data-slot="header"] > button .iconify' },
    weekday: { reference: ".rdp-weekday", skinned: '[data-slot="headCell"]' },
    weekNumber: { reference: ".rdp-week_number > div", skinned: '[data-slot="cellWeek"]' },
    cell: { reference: "td.rdp-day", skinned: '[data-slot="cell"]' },
    day: { reference: "td.rdp-day > button", skinned: '[data-slot="cellTrigger"]' },
    price: {
      reference: "td.rdp-day > button > span",
      skinned: '[data-slot="cellTrigger"] > span',
    },
    card: {
      reference: '[data-slot="card"]',
      skinned: '[data-slot="root"]:has(> [data-slot="body"] > [data-slot="root"])',
    },
    footer: { reference: '[data-slot="card-footer"]', skinned: '[data-slot="footer"]' },
    preset: {
      reference: '[data-slot="card-footer"] button',
      skinned: '[data-slot="footer"] button',
    },
    label: { reference: '[data-slot="field-label"]', skinned: 'label[data-slot="label"]' },
    field: {
      reference: '[data-slot="input-group"]',
      skinned: '[data-slot="root"]:has(> input)',
    },
    input: { reference: "[data-example] input", skinned: "[data-example] input" },
  },
  gaps: [
    {
      examples: ["Week Numbers"],
      parts: ["weekNumber", "root", "card"],
      properties: ["textX", "textWidth"],
      reason:
        "shadcn/ui writes the number of a week with two digits, such as 01. Nuxt UI writes 1, and has no slot to change it.",
    },
    {
      examples: ["Persian Calendar"],
      parts: ["weekday", "cell"],
      properties: [
        "radius-top-left",
        "radius-top-right",
        "radius-bottom-right",
        "radius-bottom-left",
      ],
      reason:
        "The docs give this example a copy of the Calendar with its own corners. The skin follows the Calendar that shadcn/ui installs. The boxes have no background here, so nothing shows.",
    },
    {
      examples: ["Persian Calendar"],
      parts: ["weekday"],
      properties: ["textX", "textWidth"],
      reason:
        "date-fns shortens the Persian weekdays to a number and a letter, such as 1ش. Nuxt UI takes their names from the browser, which knows one letter or the whole name.",
    },
    {
      examples: ["Range Calendar"],
      parts: ["caption"],
      properties: ["count"],
      reason:
        'shadcn/ui writes a caption above each month. Nuxt UI writes one heading for all of them, such as "June - July 2025", and a skin cannot split it.',
    },
    {
      states: ["outside"],
      parts: ["day"],
      properties: ["shadow"],
      reason:
        "A day of the next or previous month takes focus in shadcn/ui when it is clicked, and shows the ring. Reka UI gives such a day no tab index, so it can be clicked but not focused.",
    },
    {
      examples: ["Booked dates"],
      states: ["focus"],
      parts: ["day"],
      properties: ["shadow"],
      reason:
        "shadcn/ui draws a booked day as a disabled button, which cannot take focus. Reka UI lets the keyboard reach an unavailable day, so a screen reader can announce it, and the skin keeps the ring that shows where the keyboard is.",
    },
  ],
  beyondAppConfig: [
    "The two-letter names of the weekdays, which the examples write in the `week-day` slot. Nuxt UI's `weekdayFormat` offers one letter, three letters or the whole name.",
    "The month and year dropdowns, which the examples write as two Selects in the `heading` slot. Nuxt UI's Calendar has none of its own. The skin gives those Selects the look of shadcn/ui's, but their menu is Nuxt UI's, where shadcn/ui opens the browser's.",
    'The small Card around "Presets" and "Date and Time Picker". Nuxt UI\'s Card has no `size`, so the examples set the skin\'s `--card-spacing` themselves.',
  ],
  states: [
    ...sweepNextMonth,
    ...sweepDay("day", "Demo", "2025-06-17"),
    ...sweepDay("selected day", "Demo", "2025-06-12"),
    ...sweepDay("outside day", "Demo", "2025-07-02"),
    ...sweepDay("disabled day", "Disabled Dates", "2025-06-04"),
    ...sweepDay("booked day", "Booked dates", "2025-01-17"),
    ...sweepDay("range start", "Range Calendar", "2025-01-12"),
    ...sweepDay("range middle", "Range Calendar", "2025-01-15"),
    ...sweepDay("range end", "Range Calendar", "2025-02-11"),
    ...sweepDay("price", "Custom Cell Size", "2025-12-23"),
    {
      name: "selected by click",
      examples: ["Demo", "Basic", "Multiple"],
      enter: (context) => day(context, "2025-06-17").click(),
    },
    { name: "today", examples: ["Demo"], enter: redrawWithToday("2025-06-17") },
    { name: "today selected", examples: ["Demo"], enter: redrawWithToday("2025-06-12") },
    {
      name: "month and year picked",
      examples: ["Demo", "Month and Year Selector"],
      enter: pickMonthAndYear,
    },
    {
      name: "preset picked",
      examples: ["Presets"],
      enter: async (context) => {
        await context.example.getByRole("button", { name: "In 2 weeks" }).click();
        await context.page.mouse.move(0, 0);
      },
    },
    {
      name: "next month",
      examples: ["Demo", "Persian Calendar", "Range Calendar"],
      enter: ({ app, page }) => page.locator(nextMonth[app]).click(),
    },
  ],
});
