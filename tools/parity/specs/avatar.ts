import { defineParity, type PartSelectors } from "../src/spec.ts";

const referenceGroup = '[data-slot="avatar-group"]';
/** Only an avatar group has avatars as its own `base` slot. */
const skinnedGroup = '[data-example] [data-slot="root"]:has(> .select-none[data-slot="base"])';
const inGroup = `${skinnedGroup} *`;
const referenceCount = '[data-example="Group Count"] [data-slot="avatar-group-count"]';
const skinnedCount = '[data-example="Group Count"] [data-slot="base"]:first-child';

/** Nuxt UI renders a group last to first, so its avatars are paired by their place, not by index. */
function groupPlace(place: number): Record<string, PartSelectors> {
  const reference = `${referenceGroup} > :nth-child(${place}):not(${referenceCount})`;
  const skinned = `${skinnedGroup} > :nth-last-child(${place}):not(${skinnedCount})`;
  return {
    [`group ${place}`]: { reference, skinned },
    [`group ${place} image`]: {
      reference: `${reference} [data-slot="avatar-image"]`,
      skinned: `${skinned} [data-slot="image"]`,
    },
    [`group ${place} fallback`]: {
      reference: `${reference} [data-slot="avatar-fallback"]`,
      skinned: `${skinned} [data-slot="fallback"]`,
    },
    [`group ${place} icon`]: {
      reference: `${reference} > svg`,
      skinned: `${skinned} [data-slot="icon"]`,
    },
  };
}

export default defineParity({
  slug: "avatar",
  parts: {
    root: {
      reference: `[data-slot="avatar"]:not(${referenceGroup} *)`,
      skinned: `[data-example] .select-none:not(${inGroup})`,
    },
    image: {
      reference: `[data-slot="avatar-image"]:not(${referenceGroup} *)`,
      skinned: `[data-slot="image"]:not(${inGroup})`,
    },
    fallback: {
      reference: `[data-slot="avatar-fallback"]:not(${referenceGroup} *)`,
      skinned: `[data-slot="fallback"]:not(${inGroup})`,
    },
    badge: {
      reference: '[data-slot="avatar-badge"]',
      skinned: '[data-example] [data-slot="base"]:not(.select-none)',
    },
    badgeIcon: {
      reference: '[data-slot="avatar-badge"] svg',
      skinned: '[data-slot="base"]:not(.select-none) .iconify',
    },
    group: { reference: referenceGroup, skinned: skinnedGroup },
    ...groupPlace(1),
    ...groupPlace(2),
    ...groupPlace(3),
    count: { reference: referenceCount, skinned: `${skinnedCount} [data-slot="fallback"]` },
  },
  gaps: [
    {
      examples: ["Group Count"],
      parts: ["count"],
      properties: ["shadow"],
      reason:
        "Not visible by itself: Nuxt UI's count is an avatar with a fallback inside, so the ring is on the avatar around the measured text.",
    },
    {
      examples: ["Group Count"],
      parts: ["count", "group"],
      properties: ["fontSize", "lineHeight", "textX", "textY", "textWidth", "textHeight"],
      reason:
        "AvatarGroup renders its count as an avatar with fallback text and nothing to tell the two apart. The smallest avatar has smaller text, so its count has too; shadcn/ui keeps the count at one text size.",
    },
    {
      examples: ["Group Count"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "For the same reason the count gets the avatar's faint border, which shadcn/ui's count does not have. A selector for the count would also take the border off a real avatar in the last place.",
    },
    {
      examples: ["Group Count with Icon"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "Two pixels of the plus icon are shaded differently: Iconify joins lucide's two strokes into one path, and Nuxt UI draws that as a mask. The app config cannot change the icon's drawing.",
    },
  ],
});
