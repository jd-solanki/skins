import { defineParity, type StateContext } from "../src/spec.ts";

const slotSelectors = {
  reference: '[data-slot="input-otp-slot"]',
  skinned: 'input[data-slot="base"]',
};

/** shadcn/ui has one input under all slots. Nuxt UI has one per slot. */
async function focus({ app, page, example }: StateContext, slot: number) {
  await page.keyboard.press("Shift");
  const inputs = { reference: '[data-slot="input-otp"]', skinned: slotSelectors.skinned };
  await example
    .locator(inputs[app])
    .nth(app === "reference" ? 0 : slot)
    .focus();
}

export default defineParity({
  slug: "input-otp",
  parts: {
    slot: slotSelectors,
    separator: {
      reference: '[data-slot="input-otp-separator"]',
      skinned: '[data-slot="separator"]',
    },
    separatorIcon: {
      reference: '[data-slot="input-otp-separator"] svg',
      skinned: '[data-slot="separator"] .iconify',
    },
    label: { reference: '[data-slot="field-label"]', skinned: 'label[data-slot="label"]' },
    description: { reference: '[data-slot="field-description"]', skinned: '[data-slot="help"]' },
    button: { reference: '[data-slot="button"]', skinned: 'button[data-slot="base"]' },
    card: {
      reference: '[data-slot="card"]',
      skinned: '[data-slot="root"]:has(> [data-slot="body"])',
    },
    cardTitle: { reference: '[data-slot="card-title"]', skinned: '[data-slot="title"]' },
    cardDescription: {
      reference: '[data-slot="card-description"]',
      skinned: '[data-slot="header"] [data-slot="description"]',
    },
  },
  // Not `interactive`: that sweep focuses the slot, which is no input in shadcn/ui.
  states: [
    {
      name: "hover slot",
      examples: ["Demo", "Separator", "Disabled", "Invalid", "Form"],
      enter: async ({ app, page, example }) => {
        const box = await example.locator(slotSelectors[app]).nth(1).boundingBox();
        await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
      },
    },
    {
      name: "focused, empty",
      examples: ["Pattern", "Separator", "Four Digits", "Form"],
      enter: (context) => focus(context, 0),
    },
    {
      name: "focused, half typed",
      examples: ["Pattern", "Separator", "Four Digits", "Form"],
      enter: async (context) => {
        await focus(context, 0);
        await context.page.keyboard.type("123");
      },
    },
    {
      name: "focused, typed",
      examples: ["Pattern", "Separator", "Controlled", "Alphanumeric", "Form"],
      enter: async (context) => {
        await focus(context, 0);
        await context.page.keyboard.type("123456");
      },
    },
    {
      name: "focused, full",
      examples: ["Demo", "Invalid"],
      enter: (context) => focus(context, 5),
    },
  ],
  gaps: [
    {
      examples: ["Controlled"],
      parts: ["screenshot"],
      reason: "One pixel at the edge of a digit: the browser places text in an input differently.",
    },
    {
      examples: ["Pattern", "Separator", "Four Digits", "Form"],
      states: ["empty", "half"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "shadcn/ui draws its own caret in the empty slot, 16px high. Nuxt UI shows the browser's caret there, which screenshots leave out. No other pixel differs.",
    },
    {
      examples: ["Invalid"],
      states: ["focused,"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "shadcn/ui stacks two translucent rings on the focused slot of an invalid group: its own, over the one of the group. Nuxt UI has one element for both, so the ring there is lighter.",
    },
    {
      examples: ["Invalid"],
      states: ["rest", "hover"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "Three edge pixels on the round corner of a group, shaded differently because the skin clips the ring there.",
    },
    {
      examples: ["Invalid"],
      parts: ["slot"],
      properties: ["shadow"],
      reason:
        "shadcn/ui draws the error ring around a group of slots. Nuxt UI has no element for that group, so the skin draws the ring on the slots and clips it to the outside of the group.",
    },
  ],
  pixelsOnly: [
    {
      parts: ["slot"],
      properties: ["textX", "textY", "textWidth", "textHeight", "placeholderColor", "contentX"],
      reason:
        "shadcn/ui draws the characters as text over one hidden input. Nuxt UI renders a real input per slot, whose text the tool cannot measure. The characters are the same in the screenshots.",
    },
    {
      examples: ["Pattern", "Separator", "Controlled", "Four Digits", "Alphanumeric", "Form"],
      parts: ["slot"],
      properties: [
        "color",
        "fontFamily",
        "fontSize",
        "fontWeight",
        "lineHeight",
        "letterSpacing",
        "textDecoration",
      ],
      reason:
        "An empty slot has no text in shadcn/ui, and an empty input in Nuxt UI, so there is no font to compare. Both match once the slot has a character.",
    },
  ],
});
