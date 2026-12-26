import { defineParity, type PartSelectors } from "../src/spec.ts";

/** Nuxt UI renders a group last to first, so its avatars are paired by their place, not by index. */
function groupPlace(place: number): Record<string, PartSelectors> {
  const reference = `[data-example="Avatar Group"] [data-slot="avatar"]:nth-child(${place})`;
  const skinned = `[data-slot="header"] [data-slot="base"]:nth-last-child(${place})`;
  return {
    [`group avatar ${place}`]: { reference, skinned },
    [`group avatar ${place} image`]: {
      reference: `${reference} > img`,
      skinned: `${skinned} > img`,
    },
  };
}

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
    avatar: {
      reference: '[data-example="Avatar"] [data-slot="avatar"]',
      skinned: '[data-slot="avatar"]:has([data-slot="image"])',
    },
    ...groupPlace(1),
    ...groupPlace(2),
    ...groupPlace(3),
    title: { reference: '[data-slot="empty-title"]', skinned: '[data-slot="title"]' },
    description: {
      reference: '[data-slot="empty-description"]',
      skinned: '[data-slot="description"], [data-slot="footer"] > p',
    },
    link: {
      reference: '[data-slot="empty-description"] a',
      skinned: '[data-slot="description"] a, [data-slot="footer"] > p a',
    },
    action: {
      reference: '[data-slot="button"]',
      skinned: ':is(button, a)[data-slot="base"]',
    },
    search: {
      reference: '[data-slot="input-group"]',
      skinned: '[data-slot="body"] > [data-slot="root"]',
    },
    searchInput: {
      reference: '[data-slot="input-group-control"]',
      skinned: '[data-slot="body"] input',
    },
    kbd: { reference: "kbd", skinned: "kbd" },
  },
  interactive: ["link", "action"],
});
