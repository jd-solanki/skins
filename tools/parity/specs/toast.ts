import type { Page } from "playwright";

import { type AppName, defineParity, type StateContext } from "../src/spec.ts";

const toasts = { reference: '[data-slot="toast"]', skinned: '[data-slot="viewport"] > li' };

/** shadcn/ui puts the newest toast first in the markup, and Nuxt UI last. */
const newest = (position: number) => ({
  reference: `${toasts.reference}:nth-child(${position} of ${toasts.reference})`,
  skinned: `${toasts.skinned}:nth-last-child(${position} of li)`,
});

const inside = (reference: string, skinned: string) => ({
  reference: `${newest(1).reference} ${reference}`,
  skinned: `${newest(1).skinned} ${skinned}`,
});

const close = inside('[data-slot="toast-close"]', '[data-slot="close"]');
const action = inside(
  '[data-slot="toast-action"]',
  '[data-slot="actions"] button:not([data-slot="close"])',
);

const countToasts = (page: Page, app: AppName) => page.locator(toasts[app]).count();

async function show(context: StateContext, times = 1) {
  const { app, page, example } = context;
  for (let index = 0; index < times; index++) {
    const before = await countToasts(page, app);
    await example.getByRole("button").click();
    await page
      .locator(newest(1)[app])
      .filter({ hasText: times > 1 ? `Event ${index + 1}` : "" })
      .waitFor();
    if (before < 3) await page.locator(toasts[app]).nth(before).waitFor();
  }
}

type Act = "hover" | "press" | "focus";

/** Shows a toast, then acts on one piece of it. */
function showThen(selectors: Record<AppName, string>, act: Act, times?: number) {
  return async (context: StateContext) => {
    await show(context, times);
    const { app, page } = context;
    const element = page.locator(selectors[app]);
    if (act === "focus") {
      // A key press first makes the browser treat the focus as keyboard focus.
      await page.keyboard.press("Shift");
      await element.focus();
      return;
    }
    await element.hover();
    if (act === "press") await page.mouse.down();
  };
}

const single = ["Demo", "Title Only", "Long Text"];

export default defineParity({
  slug: "toast",
  parts: {
    trigger: { reference: "[data-example] button", skinned: "[data-example] button" },
    toast: newest(1),
    secondToast: newest(2),
    thirdToast: newest(3),
    icon: inside('[data-slot="toast-icon"] svg', '[data-slot="icon"]'),
    title: inside('[data-slot="toast-title"]', '[data-slot="title"]'),
    description: inside('[data-slot="toast-description"]', '[data-slot="description"]'),
    action,
    close,
    closeIcon: inside('[data-slot="toast-close"] svg', '[data-slot="close"] .iconify'),
  },
  states: [
    { name: "shown", examples: single, enter: show },
    ...["Default", "Success", "Info", "Warning", "Error"].map((type) => ({
      name: `shown ${type.toLowerCase()}`,
      examples: ["Types"],
      enter: async ({ app, page, example }: StateContext) => {
        await example.getByRole("button", { name: type }).click();
        await page.locator(toasts[app]).waitFor();
      },
    })),
    {
      name: "promise loading",
      examples: ["Promise"],
      enter: async (context) => {
        await show(context);
        await context.page.getByText("Creating event…").first().waitFor();
      },
    },
    {
      name: "promise fulfilled",
      examples: ["Promise"],
      enter: async (context) => {
        await show(context);
        await context.page.getByText("Event created.").first().waitFor();
      },
    },
    ...(["hover", "press", "focus"] as const).flatMap((act) => [
      { name: `${act} close`, examples: ["Demo"], enter: showThen(close, act) },
      { name: `${act} action`, examples: ["Demo"], enter: showThen(action, act) },
    ]),
    { name: "focus toast", examples: ["Demo"], enter: showThen(newest(1), "focus") },
    { name: "two shown", examples: ["Several"], enter: (context) => show(context, 2) },
    { name: "three shown", examples: ["Several"], enter: (context) => show(context, 3) },
    { name: "four shown", examples: ["Several"], enter: (context) => show(context, 4) },
    {
      name: "three shown, hovered",
      examples: ["Several"],
      enter: showThen(newest(1), "hover", 3),
    },
  ],
});
