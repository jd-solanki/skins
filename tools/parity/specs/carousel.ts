import { defineParity, type StateContext } from "../src/spec.ts";

const examples = ["Demo", "Sizes", "Spacing", "Orientation", "API", "Uneven Slides"];

async function slideOn({ page, example }: StateContext) {
  await example.getByRole("button", { name: /next/i }).click();
  await page.mouse.move(0, 0);
  // Embla moves the slides from a script, a frame at a time.
  await page.waitForTimeout(1500);
}

export default defineParity({
  slug: "carousel",
  parts: {
    root: { reference: '[data-slot="carousel"]', skinned: '[role="region"][data-slot="root"]' },
    viewport: { reference: '[data-slot="carousel-content"]', skinned: '[data-slot="viewport"]' },
    track: {
      reference: '[data-slot="carousel-content"] > div',
      skinned: '[data-slot="container"]',
    },
    slide: { reference: '[data-slot="carousel-item"]', skinned: '[data-slot="item"]' },
    slideContent: {
      reference: '[data-slot="carousel-item"] > div',
      skinned: '[data-slot="item"] > div',
    },
    previous: { reference: '[data-slot="carousel-previous"]', skinned: '[data-slot="prev"]' },
    next: { reference: '[data-slot="carousel-next"]', skinned: '[data-slot="next"]' },
    status: { reference: "[data-example] .py-2", skinned: "[data-example] .py-2" },
    icon: {
      reference: '[data-slot^="carousel-"] > svg',
      skinned: ':is([data-slot="prev"], [data-slot="next"]) > .iconify',
    },
  },
  // Not a sweep of every example: they share one look, and the slides of "Plugins" move by themselves.
  states: [
    { name: "next slide", examples, enter: slideOn },
    ...(["hover", "press"] as const).map((name) => ({
      name: `${name} next`,
      examples: ["Demo", "Orientation"],
      enter: async ({ page, example }: StateContext) => {
        await example.getByRole("button", { name: /next/i }).hover();
        if (name === "press") await page.mouse.down();
      },
    })),
    {
      name: "focus next",
      examples: ["Demo", "Orientation"],
      enter: async ({ page, example }) => {
        await page.keyboard.press("Shift");
        await example.getByRole("button", { name: /next/i }).focus();
      },
    },
  ],
  gaps: [
    {
      examples: ["Uneven Slides"],
      parts: ["slide", "slideContent"],
      properties: ["height"],
      reason:
        "shadcn/ui stretches slides to the tallest one. Nuxt UI aligns them to the top, because its `autoHeight` prop measures each slide's own height. The theme gets no variant for that prop, so stretching slides in the skin would break it.",
    },
  ],
});
