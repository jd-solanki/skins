import { defineParity, type PartSelectors } from "../src/spec.ts";

const referenceGroup = '[data-slot="avatar-group"]';
/** Only an avatar group has avatars as its own `base` slot. */
const skinnedGroup = '[data-example] [data-slot="root"]:has(> .select-none[data-slot="base"])';
const skinnedBadge = '[data-example] [data-slot="base"]:not(.select-none, button)';
const inGroup = `${skinnedGroup} *`;
/** The examples whose count is text. An icon in its place is an avatar in both apps. */
const textCounts = ["Demo", "Avatar Group Count", "Group Count Sizes"];
const inTextCounts = `:is(${textCounts.map((name) => `[data-example="${name}"]`).join(", ")})`;
const referenceCount = `${inTextCounts} [data-slot="avatar-group-count"]`;
const skinnedCount = `${inTextCounts} ${skinnedGroup.replace("[data-example] ", "")} > :first-child`;

const avatarContents = {
  image: ['[data-slot="avatar-image"]', '[data-slot="image"]'],
  fallback: ['[data-slot="avatar-fallback"]', '[data-slot="fallback"]'],
  icon: ["> svg", '[data-slot="icon"]'],
} as const;

/** Nuxt UI renders a group last to first, so its avatars are paired by their place, not by index. */
function groupPlace(
  place: number,
  contents: readonly (keyof typeof avatarContents)[],
): Record<string, PartSelectors> {
  const reference = `${referenceGroup} > :nth-child(${place}):not(${referenceCount})`;
  const skinned = `${skinnedGroup} > :nth-last-child(${place}):not(${skinnedCount})`;
  return {
    [`group ${place}`]: { reference, skinned },
    ...Object.fromEntries(
      contents.map((content) => {
        const [inReference, inSkinned] = avatarContents[content];
        return [
          `group ${place} ${content}`,
          { reference: `${reference} ${inReference}`, skinned: `${skinned} ${inSkinned}` },
        ];
      }),
    ),
  };
}

export default defineParity({
  slug: "avatar",
  parts: {
    root: {
      reference: `[data-slot="avatar"]:not(${referenceGroup} *)`,
      skinned: `[data-example] [data-slot="root"].select-none:not(${inGroup})`,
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
      skinned: skinnedBadge,
    },
    badgeIcon: {
      reference: '[data-slot="avatar-badge"] svg',
      skinned: `${skinnedBadge} .iconify`,
    },
    group: { reference: referenceGroup, skinned: skinnedGroup },
    ...groupPlace(1, ["image", "fallback"]),
    ...groupPlace(2, ["image", "fallback"]),
    ...groupPlace(3, ["image", "fallback", "icon"]),
    ...groupPlace(4, ["icon"]),
    count: { reference: referenceCount, skinned: `${skinnedCount} [data-slot="fallback"]` },
    trigger: { reference: '[data-slot="dropdown-menu-trigger"]', skinned: "button:not([role])" },
    menu: { reference: '[role="menu"]', skinned: '[role="menu"]' },
    menuItem: { reference: '[role="menuitem"]', skinned: '[role="menuitem"]' },
  },
  interactive: ["trigger"],
  states: [
    {
      name: "menu open",
      examples: ["Dropdown"],
      // With the keyboard, because Reka UI hides the pointer from the page while a menu is open.
      enter: async ({ page, example }) => {
        await example.getByRole("button").focus();
        await page.keyboard.press("Enter");
        await page.getByRole("menuitem").first().waitFor();
      },
    },
  ],
  gaps: [
    {
      examples: ["Dropdown"],
      states: ["press"],
      parts: ["menu", "menuItem", "screenshot"],
      properties: ["count", "pixels"],
      reason:
        "shadcn/ui's menu is already open while its trigger is held down. Reka UI opens a menu only once the button is released, and a skin cannot change when.",
    },
    {
      examples: textCounts,
      parts: ["count"],
      properties: ["shadow"],
      reason:
        "Not visible by itself: Nuxt UI's count is an avatar with a fallback inside, so the ring is on the avatar around the measured text.",
    },
    {
      examples: textCounts,
      parts: ["count", "group"],
      properties: ["fontSize", "lineHeight", "textX", "textY", "textWidth", "textHeight"],
      reason:
        "AvatarGroup renders its count as an avatar with fallback text and nothing to tell the two apart. The smallest avatar has smaller text, so its count has too; shadcn/ui keeps the count at one text size.",
    },
    {
      examples: textCounts,
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "For the same reason the count gets the avatar's faint border, which shadcn/ui's count does not have. A selector for the count would also take the border off a real avatar in the last place.",
    },
    {
      examples: ["Group Count with Icon Sizes", "Avatar Group with Icon"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "Two pixels of the plus icon are shaded differently: Iconify joins lucide's two strokes into one path, and Nuxt UI draws that as a mask. The app config cannot change the icon's drawing.",
    },
  ],
});
