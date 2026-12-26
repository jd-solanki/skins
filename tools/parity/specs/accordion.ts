import { defineParity, type StateContext } from "../src/spec.ts";

const docsExamples = ["Demo", "Basic", "Multiple", "Borders", "Card"];

const trigger = ({ example }: StateContext) => example.getByRole("button").first();

export default defineParity({
  slug: "accordion",
  parts: {
    root: {
      reference: '[data-slot="accordion"]',
      skinned: '[data-slot="root"]:has(> [data-slot="item"])',
    },
    item: { reference: '[data-slot="accordion-item"]', skinned: '[data-slot="item"]' },
    trigger: { reference: '[data-slot="accordion-trigger"]', skinned: '[data-slot="trigger"]' },
    icon: {
      reference: '[data-slot="accordion-trigger-icon"]',
      skinned: '[data-slot="trailingIcon"]',
    },
    content: { reference: '[data-slot="accordion-content"]', skinned: '[data-slot="content"]' },
    body: {
      reference: '[data-slot="accordion-content"] > div',
      skinned: '[data-slot="content"] > [data-slot="body"]',
    },
    paragraph: {
      reference: '[data-slot="accordion-content"] p',
      skinned: '[data-slot="body"] p',
    },
    link: { reference: '[data-slot="accordion-content"] a', skinned: '[data-slot="body"] a' },
  },
  // The triggers look alike, so one of them stands for all.
  states: [
    {
      name: "hover trigger",
      examples: [...docsExamples, "Disabled", "Long Label"],
      enter: (context) => trigger(context).hover(),
    },
    {
      name: "press trigger",
      examples: ["Demo", "Borders", "Card"],
      enter: async (context) => {
        await trigger(context).hover();
        await context.page.mouse.down();
      },
    },
    {
      name: "focus trigger",
      examples: [...docsExamples, "Disabled", "Long Label"],
      enter: async (context) => {
        await context.page.keyboard.press("Shift");
        await trigger(context).focus();
      },
    },
    {
      name: "hover disabled",
      examples: ["Disabled"],
      enter: (context) => context.example.getByRole("button").nth(1).hover({ force: true }),
    },
    {
      name: "hover link",
      examples: ["Rich Content"],
      enter: ({ example }) => example.getByRole("link").hover(),
    },
    {
      name: "focus link",
      examples: ["Rich Content"],
      enter: async ({ page, example }) => {
        await page.keyboard.press("Shift");
        await example.getByRole("link").focus();
      },
    },
    {
      name: "second-opened",
      examples: docsExamples,
      enter: ({ example }) => example.getByRole("button").nth(1).click(),
    },
    {
      name: "first-toggled",
      examples: [...docsExamples, "Disabled", "Long Label", "Rich Content"],
      enter: ({ example }) => example.getByRole("button").first().click(),
    },
  ],
});
