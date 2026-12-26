import { defineParity, type StateContext } from "../src/spec.ts";

const inlineExamples = ["Demo", "Checked"];
const dialogExamples = ["Basic", "Shortcuts", "Groups", "Scrollable"];
const examples = [...inlineExamples, ...dialogExamples];

/** What to type in each example, and an item it filters out. */
const searches: Record<string, [text: string, hidden: string]> = {
  Demo: ["cale", "Billing"],
  Checked: ["ger", "French"],
  Basic: ["cal", "Search Emoji"],
  Shortcuts: ["bil", "Profile"],
  Groups: ["cal", "Billing"],
  Scrollable: ["folder", "Inbox"],
};

async function show({ page, example }: StateContext) {
  const button = example.getByRole("button", { name: "Open Menu" });
  if ((await button.count()) === 0) return;
  await button.click();
  await page.locator('[role="dialog"] input:focus').waitFor();
}

async function search(context: StateContext, text: string) {
  await show(context);
  await context.page.locator("input").fill(text);
}

export default defineParity({
  slug: "command",
  // Nuxt UI draws the line between two groups as the border of a group, so the separator has no
  // part. The screenshots compare it. Nuxt UI always draws that line, shadcn/ui only where the app
  // adds one, as every docs example does.
  parts: {
    trigger: { reference: 'button[data-slot="button"]', skinned: 'button[data-slot="base"]' },
    overlay: { reference: '[data-slot="dialog-overlay"]', skinned: '[data-slot="overlay"]' },
    dialog: { reference: '[role="dialog"]', skinned: '[role="dialog"]' },
    root: { reference: '[data-slot="command"]', skinned: 'div[data-slot="root"]' },
    field: { reference: '[data-slot="input-group"]', skinned: '[data-slot="input"]' },
    input: { reference: '[data-slot="command-input"]', skinned: '[data-slot="input"] > input' },
    searchIcon: {
      reference: '[data-slot="input-group-addon"] svg',
      skinned: '[data-slot="leadingIcon"]',
    },
    list: { reference: '[data-slot="command-list"]', skinned: '[role="listbox"]' },
    heading: { reference: "[cmdk-group-heading]", skinned: '[role="listbox"] [data-slot="label"]' },
    item: { reference: '[data-slot="command-item"]', skinned: '[data-slot="item"]' },
    icon: {
      reference: '[data-slot="command-item"] > svg:first-child:not(:last-child)',
      skinned: '[data-slot="itemLeadingIcon"]',
    },
    check: {
      reference: '[data-slot="command-item"][data-checked="true"] > svg:last-child',
      skinned: '[data-slot="itemTrailingIcon"]',
    },
    shortcut: {
      reference: '[data-slot="command-shortcut"]',
      skinned: '[data-slot="itemTrailingKbds"]',
    },
    empty: { reference: '[data-slot="command-empty"]', skinned: '[data-slot="empty"]' },
  },
  interactive: ["trigger", "input"],
  states: [
    { name: "open", examples: dialogExamples, enter: show },
    {
      name: "hover second item",
      examples,
      enter: async (context) => {
        await show(context);
        await context.page.getByRole("option").nth(1).hover();
      },
    },
    {
      name: "press second item",
      examples,
      enter: async (context) => {
        await show(context);
        await context.page.getByRole("option").nth(1).hover();
        await context.page.mouse.down();
      },
    },
    {
      name: "hover disabled item",
      examples: ["Demo"],
      enter: async ({ page }) => {
        // Forced, because a disabled item lets the pointer through.
        await page.getByRole("option", { name: "Calculator" }).hover({ force: true });
      },
    },
    {
      name: "last item by keyboard",
      examples,
      enter: async (context) => {
        await show(context);
        await context.page.locator("input").focus();
        await context.page.keyboard.press("End");
      },
    },
    {
      name: "filtered",
      examples,
      enter: async (context) => {
        const [text, hidden] = searches[(await context.example.getAttribute("data-example"))!]!;
        await search(context, text);
        await context.page.getByRole("option", { name: hidden }).waitFor({ state: "detached" });
      },
    },
    {
      name: "no match",
      examples,
      enter: async (context) => {
        await search(context, "zzz");
        await context.page.getByText("No results found.").waitFor();
      },
    },
  ],
  gaps: [
    {
      examples: inlineExamples,
      states: ["focus"],
      parts: ["item", "screenshot"],
      properties: ["background", "pixels"],
      reason:
        "Reka UI drops the highlight when the pointer leaves the palette, until a key is pressed. shadcn/ui's cmdk keeps the last highlighted item. A skin cannot tell which item that was.",
    },
    {
      examples: ["Scrollable"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        'Six pixels on the edge of the "H" of "⌘H". Nuxt UI puts each key in an element of its own, and the browser rounds where each one starts. shadcn/ui draws one string.',
    },
  ],
});
