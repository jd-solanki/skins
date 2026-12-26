import { type CustomState, defineParity } from "../src/spec.ts";

const thumbsPerExample = {
  Default: 1,
  Range: 2,
  Multiple: 3,
  "Minimum and Maximum": 2,
  Vertical: 3,
  Disabled: 1,
};
const thumbSelectors = {
  reference: '[data-slot="slider-thumb"]',
  skinned: '[data-slot="thumb"]',
};

export default defineParity({
  slug: "slider",
  parts: {
    track: { reference: '[data-slot="slider-track"]', skinned: '[data-slot="track"]' },
    range: { reference: '[data-slot="slider-range"]', skinned: '[data-slot="range"]' },
    thumb: thumbSelectors,
  },
  // Not `interactive`: that sweep releases the press elsewhere, which drags a thumb away. It also
  // focuses the thumb itself, while Base UI focuses an input inside it.
  states: [0, 1, 2].flatMap(thumbStates),
  gaps: [
    {
      states: ["focus"],
      parts: ["thumb"],
      properties: ["shadow"],
      reason:
        "On purpose: shadcn/ui's thumb has a focus ring in its classes, but Base UI focuses an input inside the thumb, so the ring never shows. The skin shows it, because without it keyboard users cannot see where they are.",
    },
  ],
});

function thumbStates(index: number): CustomState[] {
  const examples = Object.entries(thumbsPerExample)
    .filter(([, thumbs]) => index < thumbs)
    .map(([example]) => example);
  const hover: CustomState["enter"] = async ({ app, page, example }) => {
    await page.mouse.up();
    await example.locator(thumbSelectors[app]).nth(index).hover();
  };
  return [
    { name: `hover thumb ${index}`, examples, enter: hover },
    {
      name: `press thumb ${index}`,
      examples,
      enter: async (context) => {
        await hover(context);
        await context.page.mouse.down();
      },
    },
    {
      name: `focus thumb ${index}`,
      examples: examples.filter((example) => example !== "Disabled"),
      enter: async ({ page }) => {
        await page.mouse.up();
        for (let tab = 0; tab <= index; tab++) await page.keyboard.press("Tab");
      },
    },
  ];
}
