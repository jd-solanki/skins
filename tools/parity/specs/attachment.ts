import { type CustomState, defineParity } from "../src/spec.ts";

const action = {
  reference: '[data-slot="attachment-action"]',
  skinned: '[data-slot="remove"]',
};

/** The states of one action. The sweep of every action would repeat the same look. */
function actionStates(example: string, index = 0): CustomState[] {
  const states: Record<string, CustomState["enter"]> = {
    hover: ({ app, example }) => example.locator(action[app]).nth(index).hover(),
    press: async ({ app, page, example }) => {
      await example.locator(action[app]).nth(index).hover();
      await page.mouse.down();
    },
    focus: async ({ app, page, example }) => {
      await page.keyboard.press("Shift");
      await example.locator(action[app]).nth(index).focus();
    },
  };
  return Object.entries(states).map(([name, enter]) => ({
    name: `${name} action ${index}`,
    examples: [example],
    enter,
  }));
}

export default defineParity({
  slug: "attachment",
  parts: {
    root: {
      reference: '[data-slot="attachment"]',
      skinned: '[data-example] [data-slot="root"][data-status]',
    },
    media: { reference: '[data-slot="attachment-media"]', skinned: '[data-slot="leading"]' },
    mediaIcon: {
      reference: '[data-slot="attachment-media"] svg',
      skinned: '[data-slot="leading"] > [data-slot="leadingIcon"]',
    },
    image: { reference: '[data-slot="attachment-media"] img', skinned: '[data-slot="image"]' },
    title: { reference: '[data-slot="attachment-title"]', skinned: '[data-slot="name"]' },
    description: {
      reference: '[data-slot="attachment-description"]',
      skinned: '[data-example] [data-slot="description"]',
    },
    action,
    actionIcon: {
      reference: '[data-slot="attachment-action"] svg',
      skinned: '[data-slot="remove"] .iconify',
    },
    dialog: {
      reference: '[data-slot="dialog-content"]',
      skinned: '[role="dialog"][data-slot="content"]',
    },
  },
  gaps: [
    {
      examples: ["States"],
      parts: ["root"],
      properties: ["border-top", "border-right", "border-bottom", "border-left"],
      reason:
        "Nuxt UI's ChatAttachment has one status, idle, for a file that waits and for one that is done. The skin gives it the look of the done one, so a waiting file has no dashed border.",
    },
    {
      examples: ["States", "Trigger"],
      parts: ["action", "actionIcon", "title", "description"],
      properties: ["count", "width"],
      reason:
        "Nuxt UI's ChatAttachment has one button, which removes the file, and no slot for more. A card that opens a dialog is a button itself, so it cannot hold even that one.",
    },
    {
      examples: ["States", "Trigger"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "The missing buttons and the dashed border, as above. Nuxt UI also has no processing status, so that file shows the spinner of an upload.",
    },
    {
      examples: ["Group"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "Nuxt UI has no row of attachments. Its scroll area fades the end of the row the same way, but its mask blends the first icon and the left edge of the first card slightly differently.",
    },
  ],
  // shadcn/ui lays an invisible trigger over the card, and Nuxt UI makes the card the trigger, so
  // the trigger itself is no part to compare. What it does to the card is.
  states: [
    ...actionStates("Demo", 1),
    ...actionStates("Image"),
    ...actionStates("Small With Action", 0),
    ...actionStates("Small With Action", 1),
    {
      name: "link hovered",
      examples: ["Image"],
      enter: ({ example }) =>
        example
          .getByRole("link")
          .first()
          .hover({ position: { x: 20, y: 80 } }),
    },
    {
      name: "link focused",
      examples: ["Image"],
      enter: async ({ page, example }) => {
        await page.keyboard.press("Shift");
        await example.getByRole("link").first().focus();
      },
    },
    {
      name: "trigger hovered",
      examples: ["Trigger"],
      enter: ({ example }) =>
        example
          .getByRole("button", { name: /research/ })
          .last()
          .hover(),
    },
    {
      name: "dialog open",
      examples: ["Trigger"],
      enter: async ({ page, example }) => {
        await example
          .getByRole("button", { name: /research/ })
          .last()
          .click();
        await page.getByRole("dialog").waitFor();
      },
    },
  ],
});
