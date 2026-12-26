import { defineParity, type StateContext } from "../src/spec.ts";

const longExamples = ["Default", "With Avatars", "Primary User Messages"] as const;

const viewport = {
  reference: '[data-slot="message-scroller-viewport"]',
  skinned: ".overflow-y-auto",
};
// shadcn/ui keeps the hidden button in the page, at zero opacity.
const button = {
  reference: '[data-slot="message-scroller-button"][data-active="true"]',
  skinned: '[data-slot="autoScroll"]',
};

async function scrollToStart({ app, page, example }: StateContext) {
  // Nuxt UI scrolls to the end once more, 100ms after it mounts.
  await page.waitForTimeout(300);
  await example.locator(viewport[app]).evaluate((element) => element.scrollTo({ top: 0 }));
  await example.locator(button[app]).waitFor();
}

export default defineParity({
  slug: "message-scroller",
  parts: {
    avatar: { reference: '[data-slot="avatar"]', skinned: '[data-slot="leadingAvatar"]' },
    bubble: { reference: '[data-slot="bubble-content"]', skinned: '[data-slot="content"]' },
    button,
    buttonIcon: { reference: `${button.reference} svg`, skinned: `${button.skinned} .iconify` },
  },
  gaps: [
    {
      examples: ["Default"],
      states: ["scrolled"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "Two pixels of the button's arrow are shaded differently: Nuxt UI draws an icon as a mask, shadcn/ui as an SVG. The app config cannot change the icon's drawing.",
    },
    {
      examples: ["With Avatars", "Primary User Messages"],
      states: ["scrolled"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "shadcn/ui fades the messages at the bottom of the scroll area. In Nuxt UI that area is the app's own element and holds the scroll button too, so a fade on it would also fade the button.",
    },
  ],
  beyondAppConfig: [
    "The thin scrollbar and its reserved room, set on the element around ChatMessages, because the scroll area is the app's own element.",
  ],
  states: [
    { name: "scrolled up", examples: longExamples, enter: scrollToStart },
    {
      name: "scrolled up, button hovered",
      examples: ["Default"],
      enter: async (context) => {
        await scrollToStart(context);
        await context.example.locator(button[context.app]).hover();
      },
    },
    {
      name: "scrolled up, button focused",
      examples: ["Default"],
      enter: async (context) => {
        await scrollToStart(context);
        await context.page.keyboard.press("Shift");
        await context.example.locator(button[context.app]).focus();
      },
    },
    {
      name: "scrolled back with the button",
      examples: ["Default"],
      enter: async (context) => {
        await scrollToStart(context);
        await context.example.locator(button[context.app]).click();
        await context.example.locator(button[context.app]).waitFor({ state: "detached" });
        await context.page.mouse.move(0, 0);
      },
    },
  ],
});
