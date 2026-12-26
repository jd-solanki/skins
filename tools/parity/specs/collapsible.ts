import { defineParity, type StateContext } from "../src/spec.ts";

const contents = {
  reference: '[data-slot="collapsible-content"]',
  skinned: '[data-slot="content"]',
};

/** Clicks the last trigger that shows, and leaves the pointer on it. */
async function toggle({ app, page, example }: StateContext) {
  const visibleContents = page.locator(contents[app]).filter({ visible: true });
  const before = await visibleContents.count();
  await example.locator("button[aria-expanded]").last().click();
  await visibleContents.nth(before).waitFor();
}

export default defineParity({
  slug: "collapsible",
  parts: {
    trigger: {
      reference: '[data-slot="collapsible-trigger"]',
      skinned: "button[aria-expanded]",
    },
    triggerIcon: {
      reference: '[data-slot="collapsible-trigger"] svg',
      skinned: "button[aria-expanded] .iconify",
    },
    content: contents,
    button: {
      reference: '[data-slot="collapsible-content"] [data-slot="button"]',
      skinned: '[data-slot="content"] [data-slot="base"]:not([aria-expanded])',
    },
    text: {
      reference: '[data-slot="collapsible-content"] p',
      skinned: '[data-slot="content"] p',
    },
  },
  interactive: ["trigger"],
  states: [
    {
      name: "opened, trigger hovered",
      examples: ["Default", "Trigger In A Header", "Nested"],
      enter: toggle,
    },
    {
      name: "opened",
      examples: ["Default", "Trigger In A Header", "Nested"],
      enter: async (context) => {
        await toggle(context);
        await context.page.mouse.move(0, 0);
      },
    },
    {
      name: "closed again",
      examples: ["Open By Default"],
      enter: async ({ app, page, example }) => {
        await example.locator("button[aria-expanded]").click();
        await page.locator(contents[app]).waitFor({ state: "hidden" });
        await page.mouse.move(0, 0);
      },
    },
  ],
});
