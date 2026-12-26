import { defineParity, type StateContext } from "../src/spec.ts";

const scrollers = {
  reference: '[data-slot="scroll-area-viewport"]',
  skinned: '[data-example] > [data-slot="root"]',
};

function scrollTo(position: { top?: number; left?: number }) {
  return async ({ app, page, example }: StateContext) => {
    const scroller = page.locator(scrollers[app]);
    await scroller.evaluate((node, to) => node.scrollTo(to), position);
    // The images make the horizontal one taller than the page, with its scrollbar at the end.
    await example.evaluate((node) => node.scrollIntoView({ block: "end" }));
  };
}

export default defineParity({
  slug: "scroll-area",
  parts: {
    // shadcn/ui scrolls an element inside the root. In Nuxt UI the root itself scrolls.
    root: { reference: '[data-slot="scroll-area"]', skinned: scrollers.skinned },
    heading: { reference: "[data-example] h4", skinned: "[data-example] h4" },
    text: {
      reference: "[data-example] .text-sm:not(h4)",
      skinned: "[data-example] .text-sm:not(h4)",
    },
    separator: { reference: '[data-slot="separator"]', skinned: '[data-slot="border"]' },
    image: { reference: "[data-example] img", skinned: "[data-example] img" },
    caption: { reference: "[data-example] figcaption", skinned: "[data-example] figcaption" },
  },
  states: [
    { name: "scrolled", examples: ["Demo"], enter: scrollTo({ top: 200 }) },
    { name: "scrolled", examples: ["Horizontal Demo"], enter: scrollTo({ left: 100 }) },
    {
      name: "focus",
      examples: ["Demo", "Horizontal Demo"],
      enter: async ({ app, page }) => {
        await page.keyboard.press("Tab");
        await page.locator(`${scrollers[app]}:focus`).waitFor();
      },
    },
  ],
  gaps: [
    {
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "Nuxt UI's ScrollArea has no scrollbar of its own: it scrolls with the browser's. The app config gives that one shadcn/ui's thumb in Chrome and Safari, but the tool cannot see it, because its headless browser hides native scrollbars. It also takes 10px of room next to the content, where shadcn/ui's lies on top.",
    },
    {
      states: ["focus"],
      parts: ["root"],
      properties: ["outline"],
      reason:
        "The same ring in the same place on another element: shadcn/ui draws it around the element that scrolls inside the root. In Nuxt UI the root itself scrolls.",
    },
  ],
});
