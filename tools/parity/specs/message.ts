import { type CustomState, defineParity } from "../src/spec.ts";

const action = {
  reference: '[data-slot="message-footer"] button',
  skinned: '[data-slot="actions"] button',
};

/** The first and the last action, which differ in size. */
const actionStates = [0, 3].flatMap((index): CustomState[] => [
  {
    name: `hover action ${index}`,
    examples: ["Actions"],
    enter: ({ app, example }) => example.locator(action[app]).nth(index).hover(),
  },
  {
    name: `press action ${index}`,
    examples: ["Actions"],
    enter: async ({ app, page, example }) => {
      await example.locator(action[app]).nth(index).hover();
      await page.mouse.down();
    },
  },
]);

export default defineParity({
  slug: "message",
  parts: {
    avatarSlot: {
      reference: '[data-slot="message-avatar"]',
      skinned: '[data-slot="container"] > [data-slot="leading"]',
    },
    avatar: { reference: '[data-slot="avatar"]', skinned: '[data-slot="leadingAvatar"]' },
    header: {
      reference: '[data-slot="message-header"]',
      skinned: '[data-slot="header"]:not(:has(> [data-slot="files"]))',
    },
    bubble: { reference: '[data-slot="bubble-content"]', skinned: '[data-slot="content"]' },
    reactions: { reference: '[data-slot="bubble-reactions"]', skinned: "[data-reactions]" },
    footer: { reference: '[data-slot="message-footer"]', skinned: '[data-slot="actions"]' },
    action,
    actionIcon: {
      reference: '[data-slot="message-footer"] svg',
      skinned: '[data-slot="actions"] .iconify',
    },
    attachment: { reference: '[data-slot="attachment"]', skinned: "[data-status]" },
    typing: { reference: '[data-slot="marker-content"]', skinned: '[role="status"] > span' },
  },
  gaps: [
    {
      parts: ["bubble"],
      properties: ["textWidth"],
      reason:
        "Nuxt UI keeps the white space of a message, so the space at a line break still counts as text. It does not show, and collapsing it would drop the line breaks a user types.",
    },
    {
      examples: ["Demo"],
      parts: ["bubble"],
      properties: ["textY", "textHeight"],
      reason:
        "Nuxt UI's ChatMessage has no reactions. The page puts them inside the box, where they count as its text. They are compared by themselves.",
    },
    {
      examples: ["Demo"],
      parts: ["typing", "screenshot"],
      properties: ["width", "textWidth", "pixels"],
      reason:
        "Nuxt UI's ChatShimmer takes one plain text, so the name of who is typing cannot be bolder than the rest.",
    },
    {
      examples: ["Attachment"],
      parts: ["attachment", "screenshot"],
      properties: ["width", "pixels"],
      reason:
        "Nuxt UI's ChatAttachment has one button, which removes the file. It has no slot for a download button.",
    },
  ],
  states: actionStates,
});
