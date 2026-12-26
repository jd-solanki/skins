import { defineParity, type StateContext } from "../src/spec.ts";

async function openSelect({ page, example }: StateContext) {
  await example.getByRole("combobox").first().focus();
  await page.keyboard.press("Enter");
  // Keys pressed before an option holds the focus are lost.
  await page.locator('[role="option"]:focus').waitFor();
}

const roles = '[role="combobox"], [role="checkbox"], [role="radio"], [role="switch"]';

export default defineParity({
  slug: "field",
  parts: {
    // shadcn/ui also wraps a checkbox, a radio and a row of buttons in a field.
    root: {
      reference:
        '[data-slot="field"]:has(> [data-slot="field-label"], > [data-slot="field-content"]):not(:has([role="checkbox"], [role="radio"]))',
      skinned:
        '[data-slot="root"]:has(> [data-slot="wrapper"]):not(:has([role="checkbox"], [role="radio"]))',
    },
    label: {
      reference:
        '[data-slot="field-label"]:not(:has(> [data-slot="field"])), [data-slot="field-legend"]',
      skinned: ':is(label, div)[data-slot="label"], legend',
    },
    description: {
      reference: '[data-slot="field-description"]',
      skinned: '[data-slot="description"], [data-slot="help"], legend + p',
    },
    error: { reference: '[data-slot="field-error"]', skinned: '[data-slot="error"]' },
    control: {
      reference: `[data-slot="input"], [data-slot="textarea"], ${roles}`,
      skinned: `input[data-slot="base"], textarea[data-slot="base"], ${roles}`,
    },
    thumb: {
      reference: '[data-slot="slider-thumb"]',
      skinned: '[data-slot="thumb"][role="slider"]',
    },
    card: {
      reference: '[data-slot="field-label"]:has(> [data-slot="field"])',
      skinned: 'label[data-slot="item"]',
    },
    separator: { reference: '[data-slot="separator"]', skinned: '[data-slot="border"]' },
    button: {
      reference: '[data-slot="button"]',
      skinned: `button[data-slot="base"]:not(${roles})`,
    },
    menu: { reference: '[data-slot="select-content"]', skinned: '[data-slot="content"]' },
    option: { reference: '[role="option"]', skinned: '[role="option"]' },
    check: {
      reference: '[data-slot="select-item"] > span > svg',
      skinned: '[data-slot="itemTrailingIcon"]',
    },
  },
  interactive: ["control", "card"],
  states: [
    { name: "select open", examples: ["Demo", "Select"], enter: openSelect },
    {
      name: "moved",
      examples: ["Slider"],
      enter: async ({ page, example }) => {
        await example.getByRole("slider").first().focus();
        await page.keyboard.press("ArrowRight");
      },
    },
    {
      name: "narrow",
      examples: ["Responsive Layout"],
      enter: ({ example }) =>
        example.evaluate((element: HTMLElement) => {
          element.style.width = "400px";
        }),
    },
  ],
  gaps: [
    {
      examples: ["Demo"],
      states: ["press", "open"],
      parts: ["menu", "screenshot"],
      properties: ["height", "pixels"],
      reason:
        "Base UI caps a menu over the trigger at the space below the trigger, which its script measures. Reka UI lets the menu run to the window's edge and gives CSS no such measurement in this position.",
    },
    {
      examples: ["Slider"],
      states: ["moved"],
      parts: ["thumb", "screenshot"],
      properties: ["shadow", "pixels"],
      reason:
        "On purpose: shadcn/ui's thumb has a focus ring in its classes, but Base UI focuses an input inside the thumb, so the ring never shows. The skin shows it, because without it keyboard users cannot see where they are.",
    },
    {
      examples: ["Slider"],
      parts: ["root", "label", "description", "thumb"],
      properties: ["height", "textHeight", "lineHeight", "y", "textY"],
      reason:
        "shadcn/ui has two parts for the name of a field, and the title is 0.75px taller than the label. Nuxt UI's FormField has one label, which matches the other. The difference rounds away in the screenshots.",
    },
    {
      examples: ["Field Group"],
      parts: ["label", "screenshot"],
      properties: ["opacity", "pixels"],
      reason:
        "shadcn/ui fades the label of a disabled checkbox only when the app also marks the field as disabled, which the docs leave out here. Nuxt UI knows it from the checkbox, so its label always fades.",
    },
    {
      examples: ["Field Group"],
      states: ["focus"],
      parts: ["example"],
      properties: ["state"],
      reason:
        "Base UI renders a disabled checkbox as a span with tabindex=-1, which a script can focus. Reka UI renders a disabled button, which nothing can focus. Neither is in the tab order, so keyboard users never see the difference.",
    },
    {
      examples: ["Responsive Layout"],
      states: ["narrow"],
      reason:
        "Nuxt UI's FormField is vertical or horizontal. It has no orientation that switches with the width of its container, as shadcn/ui's Field has.",
    },
  ],
  beyondAppConfig: [
    "Nuxt UI has no component for shadcn/ui's FieldSet, FieldLegend, FieldGroup and FieldSeparator. The skinned app writes them as plain elements with layout and text classes, around Nuxt UI's fields.",
  ],
});
