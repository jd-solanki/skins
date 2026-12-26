import type { Locator, Page } from "playwright";

import { defineParity, type StateContext } from "../src/spec.ts";

const nextMonth = {
  reference: ".rdp-button_next",
  skinned: '[data-slot="header"] button:last-child',
};
const previousMonth = {
  reference: ".rdp-button_previous",
  skinned: '[data-slot="header"] button:first-child',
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

export default defineParity({
  slug: "calendar",
  parts: {
    root: { reference: '[data-slot="calendar"]', skinned: '[data-slot="root"]' },
    caption: { reference: ".rdp-caption_label", skinned: '[data-slot="headingLabel"]' },
    navButton: {
      reference: ".rdp-button_previous, .rdp-button_next",
      skinned: '[data-slot="header"] button',
    },
    navIcon: { reference: ".rdp-nav svg", skinned: '[data-slot="header"] .iconify' },
    weekday: { reference: ".rdp-weekday", skinned: '[data-slot="headCell"]' },
    weekNumber: { reference: ".rdp-week_number > div", skinned: '[data-slot="cellWeek"]' },
    cell: { reference: "td.rdp-day", skinned: '[data-slot="cell"]' },
    day: { reference: "td.rdp-day > button", skinned: '[data-slot="cellTrigger"]' },
  },
  interactive: ["navButton"],
  gaps: [
    {
      examples: ["Two Months"],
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
      examples: ["Booked Dates"],
      states: ["focus"],
      parts: ["day"],
      properties: ["shadow"],
      reason:
        "shadcn/ui draws a booked day as a disabled button, which cannot take focus. Reka UI lets the keyboard reach an unavailable day, so a screen reader can announce it, and the skin keeps the ring that shows where the keyboard is.",
    },
  ],
  beyondAppConfig: [
    "The two-letter names of the weekdays, which the examples write in the `week-day` slot. Nuxt UI's `weekdayFormat` offers one letter, three letters or the whole name.",
  ],
  states: [
    ...sweepDay("day", "Default", "2025-06-17"),
    ...sweepDay("selected day", "Default", "2025-06-12"),
    ...sweepDay("outside day", "Default", "2025-07-02"),
    ...sweepDay("disabled day", "Disabled Dates", "2025-06-04"),
    ...sweepDay("booked day", "Booked Dates", "2025-06-17"),
    ...sweepDay("range start", "Range", "2025-06-10"),
    ...sweepDay("range middle", "Range", "2025-06-13"),
    ...sweepDay("range end", "Range", "2025-06-20"),
    {
      name: "selected by click",
      examples: ["Default", "Multiple"],
      enter: (context) => day(context, "2025-06-17").click(),
    },
    { name: "today", examples: ["Default", "Range"], enter: redrawWithToday("2025-06-17") },
    { name: "today selected", examples: ["Default"], enter: redrawWithToday("2025-06-12") },
    {
      name: "next month",
      examples: ["Default", "Two Months"],
      enter: async (context) => {
        await context.page.locator(nextMonth[context.app]).click();
        await day(context, "2025-07-15").waitFor();
      },
    },
  ],
});
