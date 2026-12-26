import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "empty",
  parts: {
    root: { reference: '[data-slot="empty"]', skinned: '[data-example] > [data-slot="root"]' },
    header: { reference: '[data-slot="empty-header"]', skinned: '[data-slot="header"]' },
    iconBox: {
      reference: '[data-slot="empty-icon"][data-variant="icon"]',
      skinned: '[data-slot="avatar"]:has([data-slot="icon"])',
    },
    icon: { reference: '[data-slot="empty-icon"] svg', skinned: '[data-slot="icon"]' },
    avatarText: {
      reference: '[data-slot="avatar-fallback"]',
      skinned: '[data-slot="fallback"]',
    },
    title: { reference: '[data-slot="empty-title"]', skinned: '[data-slot="title"]' },
    description: {
      reference: '[data-slot="empty-description"]',
      skinned: '[data-slot="description"]',
    },
    link: {
      reference: '[data-slot="empty-description"] a',
      skinned: '[data-slot="description"] a',
    },
    action: { reference: '[data-slot="button"]', skinned: '[data-slot="actions"] button' },
  },
  interactive: ["link", "action"],
});
