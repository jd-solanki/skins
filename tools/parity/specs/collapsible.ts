import { defineParity, type StateContext } from "../src/spec.ts";

const contents = {
  reference: '[data-slot="collapsible-content"]',
  skinned: '[data-slot="content"]',
};

const openable = ["Demo", "Basic", "Settings Panel", "File Tree"];

/** Clicks the last trigger that shows, and leaves the pointer on it. */
async function toggle({ app, page, example }: StateContext) {
  const visibleContents = page.locator(contents[app]).filter({ visible: true });
  const before = await visibleContents.count();
  await example.locator("button[aria-expanded]").last().click();
  await visibleContents.nth(before).waitFor();
}

export default defineParity({
  slug: "collapsible",
  parts: {
    card: {
      reference: '[data-slot="card"]',
      skinned: '[data-slot="root"]:has(> [data-slot="body"])',
    },
    collapsible: {
      reference: '[data-slot="collapsible"].rounded-md',
      skinned: '[data-slot="root"].rounded-md',
    },
    file: {
      reference: 'button[data-slot="button"]:not([aria-expanded]):has(> span)',
      skinned: 'button[data-slot="base"]:not([aria-expanded]):has(> span + span)',
    },
    fileIcon: {
      reference: "button:not([aria-expanded]) > svg",
      skinned: "button:not([aria-expanded]) > .iconify",
    },
    input: { reference: '[data-slot="input"]', skinned: 'input[data-slot="base"]' },
    trigger: {
      reference: '[data-slot="collapsible-trigger"]',
      skinned: "button[aria-expanded]",
    },
    triggerIcon: {
      reference: '[data-slot="collapsible-trigger"] svg',
      skinned: "button[aria-expanded] .iconify",
    },
    content: contents,
    button: {
      reference: '[data-slot="collapsible-content"] [data-slot="button"]:not([aria-expanded])',
      skinned: '[data-slot="content"] button[data-slot="base"]:not([aria-expanded])',
    },
    text: {
      reference: '[data-slot="collapsible-content"] p',
      skinned: '[data-slot="content"] p',
    },
  },
  states: [
    // The folders of the file tree look alike, so one trigger stands for all.
    {
      name: "hover trigger",
      examples: [...openable, "Disabled"],
      enter: ({ example }) =>
        example.locator("button[aria-expanded]").last().hover({ force: true }),
    },
    {
      name: "press trigger",
      examples: openable,
      enter: async ({ page, example }) => {
        await example.locator("button[aria-expanded]").last().hover();
        await page.mouse.down();
      },
    },
    {
      name: "focus trigger",
      examples: openable,
      enter: async ({ page, example }) => {
        await page.keyboard.press("Shift");
        await example.locator("button[aria-expanded]").last().focus();
      },
    },
    { name: "opened, trigger hovered", examples: openable, enter: toggle },
    {
      name: "opened",
      examples: openable,
      enter: async (context) => {
        await toggle(context);
        await context.page.mouse.move(0, 0);
      },
    },
    {
      name: "closed again",
      examples: ["Basic"],
      enter: async (context) => {
        await toggle(context);
        await context.example.locator("button[aria-expanded]").click();
        await context.page.locator(contents[context.app]).waitFor({ state: "hidden" });
        await context.page.mouse.move(0, 0);
      },
    },
    {
      name: "folder in a folder opened",
      examples: ["File Tree"],
      enter: async ({ page, example }) => {
        await example.getByRole("button", { name: "components" }).click();
        await example.getByRole("button", { name: "ui", exact: true }).click();
        await example.getByRole("button", { name: "select.tsx" }).waitFor();
        await page.mouse.move(0, 0);
      },
    },
    {
      name: "hover file",
      examples: ["File Tree"],
      enter: ({ example }) => example.getByRole("button", { name: "app.tsx" }).hover(),
    },
  ],
  gaps: [
    {
      examples: ["File Tree"],
      states: ["opened", "opened,"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "The chevron of an open folder points down in Nuxt UI and stays put in shadcn/ui. The docs example turns it on data-state, which Base UI never sets and Reka UI does.",
    },
  ],
});
