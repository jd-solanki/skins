import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "message",
  parts: {
    avatarSlot: { reference: '[data-slot="message-avatar"]', skinned: '[data-slot="leading"]' },
    avatar: { reference: '[data-slot="avatar"]', skinned: '[data-slot="leadingAvatar"]' },
    header: { reference: '[data-slot="message-header"]', skinned: '[data-slot="header"]' },
    bubble: { reference: '[data-slot="bubble-content"]', skinned: '[data-slot="content"]' },
    footer: { reference: '[data-slot="message-footer"]', skinned: '[data-slot="actions"]' },
    action: {
      reference: '[data-slot="message-footer"] button',
      skinned: '[data-slot="actions"] button',
    },
    actionIcon: {
      reference: '[data-slot="message-footer"] svg',
      skinned: '[data-slot="actions"] .iconify',
    },
  },
  interactive: ["action"],
  gaps: [
    {
      parts: ["bubble"],
      properties: ["textWidth"],
      reason:
        "Nuxt UI keeps the white space of a message, so the space at a line break still counts as text. It does not show, and collapsing it would drop the line breaks a user types.",
    },
  ],
});
