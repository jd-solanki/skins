import { defineParity, type StateContext } from "../src/spec.ts";

const viewport = {
  reference: '[data-slot="message-scroller-viewport"]',
  skinned: ".overflow-y-auto",
};
// shadcn/ui keeps the hidden button in the page, at zero opacity.
const button = {
  reference: '[data-slot="message-scroller-button"][data-active="true"]',
  skinned: '[data-slot="autoScroll"]',
};

function scrollTo(top: number) {
  return async ({ app, page, example }: StateContext) => {
    // Nuxt UI scrolls to the end once more, 100ms after it mounts.
    await page.waitForTimeout(300);
    await example
      .locator(viewport[app])
      .evaluate((element, to) => element.scrollTo({ top: to }), top);
    await example.locator(button[app]).waitFor();
  };
}
const scrollToStart = scrollTo(0);

const prompts = ["Demo", "Keeping Context Visible", "Following the Live Edge"];
const opensAtTheEnd = [
  ...prompts,
  "Loading Earlier Messages",
  "Animating New Messages",
  "Jumping to Messages",
  "Tracking the Reader's Position",
];
const textStyle = [
  "color",
  "fontFamily",
  "fontSize",
  "fontWeight",
  "lineHeight",
  "letterSpacing",
  "textDecoration",
];

/** Clicks buttons by name, then moves the pointer away. */
function click(...names: RegExp[]) {
  return async ({ page, example }: StateContext) => {
    for (const name of names) await example.getByRole("button", { name }).click();
    await page.mouse.move(0, 0);
    // Both apps settle the transcript in a few frames.
    await page.waitForTimeout(300);
  };
}

const openTab = (name: string) => async (context: StateContext) => {
  await context.example.getByRole("tab", { name, exact: true }).click();
  await context.page.mouse.move(0, 0);
  await context.page.waitForTimeout(300);
};

export default defineParity({
  slug: "message-scroller",
  parts: {
    card: { reference: '[data-slot="card"]', skinned: ".h-140" },
    cardTitle: {
      reference: '[data-slot="card-title"]',
      skinned: '.h-140 > [data-slot="header"] div.font-medium',
    },
    cardDescription: {
      reference: '[data-slot="card-description"]',
      skinned: '.h-140 > [data-slot="header"] :is(.text-muted, .text-muted-foreground)',
    },
    cardFooter: {
      reference: '[data-slot="card-footer"]',
      skinned: '.h-140 > [data-slot="footer"]',
    },
    control: {
      reference: '[data-example] button:not([data-slot="message-scroller-button"])',
      skinned: '[data-example] button:not([data-slot="autoScroll"])',
    },
    emptyTitle: {
      reference: '[data-slot="empty-title"]',
      skinned: '.h-140 > [data-slot="body"] [data-slot="title"]',
    },
    emptyDescription: {
      reference: '[data-slot="empty-description"]',
      skinned: '.h-140 > [data-slot="body"] [data-slot="description"]',
    },
    avatar: { reference: '[data-slot="avatar"]', skinned: '[data-slot="leadingAvatar"]' },
    sender: {
      reference: '[data-slot="message-header"]',
      skinned: '[role="log"] [data-slot="header"]',
    },
    bubble: {
      reference: '[data-slot="bubble-content"]',
      skinned: '[data-slot="body"] > [data-slot="content"]',
    },
    marker: { reference: '[data-slot="marker-content"]', skinned: '[role="separator"] span' },
    button,
    buttonIcon: { reference: `${button.reference} svg`, skinned: `${button.skinned} .iconify` },
    popup: {
      reference: '[data-slot="dropdown-menu-content"], [data-slot="hover-card-content"]',
      skinned: '[data-slot="content"][data-side]',
    },
  },
  gaps: [
    {
      parts: ["cardFooter"],
      examples: prompts,
      properties: ["textX", "textY", "textWidth", "textHeight", ...textStyle],
      reason:
        "The page shows the next message in a read-only textarea, because Nuxt UI has no field around free content. A textarea's value is no text that can be measured. The screenshots compare it.",
    },
    {
      parts: ["card"],
      examples: prompts,
      properties: ["textX", "textWidth", "textHeight"],
      reason: "The next message in the read-only textarea, as above.",
    },
    {
      parts: ["card", "bubble", "marker", "screenshot"],
      examples: opensAtTheEnd,
      states: ["rest", "outline", "menu", "back"],
      properties: ["y", "textY", "textHeight", "pixels"],
      reason:
        "shadcn/ui scrolls to the end once, while the layout still settles, and can stop up to 6px before it. Nuxt UI scrolls again after 100ms and reaches the end.",
    },
    {
      examples: ["Group Chat"],
      states: ["added"],
      parts: ["card", "sender", "bubble", "marker", "button", "buttonIcon", "screenshot"],
      properties: ["y", "textY", "textHeight", "count", "pixels"],
      reason:
        "shadcn/ui scrolls any item marked as an anchor to the top, and makes room below it. Nuxt UI does this for a sent user message only, not for a marker.",
    },
    {
      parts: ["bubble"],
      examples: ["Group Chat"],
      properties: ["textWidth"],
      reason:
        "Nuxt UI keeps the white space of a message, so the space at a line break still counts as text. It does not show, and collapsing it would drop the line breaks a user types.",
    },
    {
      parts: ["screenshot"],
      examples: ["Loading Earlier Messages"],
      states: ["loaded"],
      properties: ["pixels"],
      reason:
        "The docs announce the loaded history with a Sonner toast. The skin gives Nuxt UI's toast the look of shadcn/ui's own Toast instead.",
    },
    {
      parts: ["screenshot"],
      properties: ["pixels"],
      examples: [
        "Demo",
        "With Avatars",
        "Group Chat",
        "Opening Saved Threads",
        "Anchoring Turns",
        "Reading Scroll State",
      ],
      reason:
        "shadcn/ui fades the messages at the bottom of the scroll area until its end is reached. In Nuxt UI that area is the app's own element and holds the scroll button too, so a fade on it would also fade the button.",
    },
  ],
  beyondAppConfig: [
    "The thin scrollbar and its reserved room, set on the element around ChatMessages, because the scroll area is the app's own element.",
  ],
  states: [
    { name: "scrolled up", examples: ["Demo", "With Avatars"], enter: scrollToStart },
    {
      name: "scrolled up, button hovered",
      examples: ["Demo"],
      enter: async (context) => {
        await scrollToStart(context);
        await context.example.locator(button[context.app]).hover();
      },
    },
    {
      name: "scrolled up, button focused",
      examples: ["Demo"],
      enter: async (context) => {
        await scrollToStart(context);
        await context.page.keyboard.press("Shift");
        await context.example.locator(button[context.app]).focus();
      },
    },
    {
      name: "scrolled back with the button",
      examples: ["Demo"],
      enter: async (context) => {
        await scrollToStart(context);
        await context.example.locator(button[context.app]).click();
        await context.example.locator(button[context.app]).waitFor({ state: "detached" });
        await context.page.mouse.move(0, 0);
      },
    },
    { name: "scrolled halfway", examples: ["Reading Scroll State"], enter: scrollTo(300) },
    {
      name: "reset",
      examples: ["Demo", "Following the Live Edge", "Animating New Messages"],
      enter: click(/^Reset/),
    },
    { name: "message sent", examples: ["Anchoring Turns"], enter: click(/^Send Message/) },
    { name: "marker added", examples: ["Group Chat"], enter: click(/^Add Rocky/) },
    {
      name: "reply added",
      examples: ["Group Chat"],
      enter: click(/^Add Rocky/, /^Send Message as Rocky/),
    },
    { name: "opened at the start", examples: ["Opening Saved Threads"], enter: openTab("start") },
    {
      name: "opened at the last anchor",
      examples: ["Opening Saved Threads"],
      enter: async (context) => {
        await openTab("start")(context);
        await openTab("last-anchor")(context);
      },
    },
    { name: "opened at the end", examples: ["Opening Saved Threads"], enter: openTab("end") },
    {
      name: "history loaded",
      examples: ["Loading Earlier Messages"],
      enter: click(/^Load History/),
    },
    {
      name: "menu open",
      examples: ["Jumping to Messages"],
      enter: async ({ page, example }) => {
        await example.getByRole("button", { name: "Jump to..." }).click();
        await page.getByRole("menu").waitFor();
      },
    },
    {
      name: "outline open",
      examples: ["Tracking the Reader's Position"],
      enter: async ({ page, example }) => {
        await example.getByRole("button", { name: "Open transcript outline" }).hover();
        await page.getByRole("button", { name: "What actions are open?" }).waitFor();
      },
    },
  ],
});
