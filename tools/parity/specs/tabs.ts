import { defineParity, type StateContext } from "../src/spec.ts";

const secondTab = ({ example }: StateContext) => example.getByRole("tab").nth(1);

const enabledExamples = [
  "Demo",
  "Line",
  "Vertical",
  "Icons",
  "Vertical With Content",
  "Vertical Line",
];

const selectsEarly =
  "Reka UI selects a tab when the mouse goes down or focus arrives. Base UI waits for the click or the Enter key. This is behaviour, which a skin cannot set; the activationMode prop turns off only the selection on focus.";

export default defineParity({
  slug: "tabs",
  parts: {
    root: {
      reference: '[data-slot="tabs"]',
      skinned: '[data-slot="root"]:has(> [data-slot="list"])',
    },
    list: { reference: '[data-slot="tabs-list"]', skinned: '[data-slot="list"]' },
    trigger: { reference: '[data-slot="tabs-trigger"]', skinned: '[data-slot="trigger"]' },
    activeTrigger: {
      reference: '[data-slot="tabs-trigger"][data-active]',
      skinned: '[data-slot="trigger"][data-state="active"]',
    },
    icon: { reference: '[data-slot="tabs-trigger"] svg', skinned: '[data-slot="leadingIcon"]' },
    content: { reference: '[data-slot="tabs-content"]', skinned: '[data-slot="content"]' },
    card: {
      reference: '[data-slot="card"]',
      skinned: '[data-slot="content"] > [data-slot="root"]',
    },
    cardText: { reference: '[data-slot="card-content"]', skinned: '[data-slot="body"]' },
  },
  // The other tabs have states of their own below: Reka UI selects a tab as soon as it is
  // pressed or focused, and a sweep would carry that selection into every state after it.
  interactive: ["activeTrigger"],
  states: [
    {
      name: "hover-inactive",
      examples: [...enabledExamples, "Disabled"],
      enter: (context) => secondTab(context).hover({ force: true }),
    },
    {
      name: "press-inactive",
      examples: [...enabledExamples, "Disabled"],
      enter: async (context) => {
        await secondTab(context).hover({ force: true });
        await context.page.mouse.down();
      },
    },
    {
      name: "focus-inactive",
      examples: enabledExamples,
      enter: async (context) => {
        await context.page.keyboard.press("Shift");
        await secondTab(context).focus();
      },
    },
    {
      name: "focus-disabled",
      examples: ["Disabled"],
      enter: async (context) => {
        await context.page.keyboard.press("Shift");
        await secondTab(context).focus();
      },
    },
    {
      name: "focus-panel",
      examples: ["Demo", "Vertical With Content"],
      enter: async ({ page, example }) => {
        await page.keyboard.press("Shift");
        await example.getByRole("tabpanel").focus();
      },
    },
    {
      name: "second-selected",
      examples: enabledExamples,
      enter: (context) => secondTab(context).click(),
    },
  ],
  gaps: [
    ...[
      { parts: ["trigger"], properties: ["color", "background"] },
      {
        parts: ["activeTrigger"],
        properties: ["x", "y", "width", "textX", "textY", "textWidth"],
      },
      { parts: ["icon"], properties: ["color"] },
      { parts: ["root", "content", "card", "cardText"], properties: ["textWidth"] },
    ].map((gap) => ({
      ...gap,
      examples: enabledExamples,
      states: ["press-inactive", "focus-inactive"],
      reason: selectsEarly,
    })),
    {
      examples: enabledExamples,
      states: ["focus-inactive"],
      parts: ["activeTrigger"],
      properties: ["shadow", "outline"],
      reason: selectsEarly,
    },
    {
      examples: ["Disabled"],
      states: ["focus-disabled"],
      parts: ["trigger"],
      properties: ["shadow", "outline"],
      reason:
        "Base UI keeps a disabled tab focusable, so it can show a focus ring. Reka UI sets the native disabled attribute, and the browser never focuses it.",
    },
    {
      examples: ["Icons"],
      states: ["second-selected"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "An inactive tab's icon is translucent in light mode. shadcn/ui draws an SVG whose strokes darken where they overlap; Nuxt UI paints the icon as one mask, which stays even.",
    },
  ],
});
