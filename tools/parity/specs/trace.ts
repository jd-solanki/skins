import { type CustomState, defineParity, type StateContext } from "../src/spec.ts";

// Reka UI keeps closed content in the page, where it has a size but does not show.
const shown = ':not([data-slot="content"][data-state="closed"] *)';
const inTrigger = '[data-slot="trace-collapsible-trigger"]';
// A row that is a link, or that opens a dialog.
const skinnedLink = `:is(a, button):not([data-slot]):has(> span > .iconify)${shown}`;

const parts = {
  trigger: { reference: inTrigger, skinned: `button[data-slot="trigger"]:not(:disabled)${shown}` },
  link: {
    reference: '[data-slot="trace"] > :is(a, button):has(> [data-slot="trace-line"])',
    skinned: skinnedLink,
  },
};

const popup = {
  reference: '[data-slot="dialog-content"], [data-slot="sheet-content"]',
  skinned: '[role="dialog"]',
};

function rowStates(part: keyof typeof parts, example: string, index = 0): CustomState[] {
  const row = ({ app, example }: StateContext) => example.locator(parts[part][app]).nth(index);
  const states: Record<string, CustomState["enter"]> = {
    hover: (context) => row(context).hover(),
    focus: async (context) => {
      await context.page.keyboard.press("Shift");
      await row(context).focus();
    },
  };
  return Object.entries(states).map(([name, enter]) => ({
    name: `${name} ${part} ${index}`,
    examples: [example],
    enter,
  }));
}

export default defineParity({
  slug: "trace",
  parts: {
    ...parts,
    icon: {
      reference: '[data-slot="trace-line"] svg',
      skinned: `[data-slot="trigger"] [data-slot="leadingIcon"]${shown}, ${skinnedLink} > span > .iconify`,
    },
    title: {
      reference: '[data-slot="trace-title"]',
      skinned: `[data-slot="trigger"] [data-slot="label"]${shown}, ${skinnedLink} .truncate`,
    },
    description: {
      reference: '[data-slot="trace-description"]',
      skinned: `[data-slot="suffix"]${shown}, ${skinnedLink} .font-mono`,
    },
    chevron: {
      reference: `${inTrigger} > [data-slot="trace-icon"] svg`,
      skinned: `[data-slot="trigger"] [data-slot="trailingIcon"]${shown}`,
    },
    content: {
      reference: '[data-slot="trace-collapsible-content"]',
      skinned: `[data-slot="content"][data-state="open"]:not([role="dialog"])${shown}`,
    },
    body: {
      reference: '[data-slot="trace-collapsible-content-inner"]',
      skinned: `[data-slot="content"][data-state="open"]:not([role="dialog"])${shown} > [data-slot="body"]`,
    },
    code: { reference: '[data-slot="code-block"]', skinned: `div:has(> pre)${shown}` },
    bubble: {
      reference: '[data-slot="bubble-content"]',
      skinned: '[data-slot="body"] > [data-slot="content"]:not([data-state])',
    },
    popup,
  },
  gaps: [
    {
      parts: ["content", "body"],
      examples: ["Chain of Thought", "Whole Turn"],
      properties: ["textWidth", "textHeight"],
      reason:
        "Reka UI keeps the content of a closed row in the page, where its text still counts. It does not show.",
    },
    {
      parts: ["trigger", "link"],
      properties: ["fontSize", "lineHeight", "color"],
      reason:
        "shadcn/ui sets the text size and the colour on the line inside the trigger, Nuxt UI on the trigger. The title inside, which shows them, is compared by itself.",
    },
    {
      parts: ["link"],
      properties: [
        "radius-top-left",
        "radius-top-right",
        "radius-bottom-left",
        "radius-bottom-right",
        "shadow",
        "outline",
      ],
      reason:
        "Nuxt UI has no trace row that is a link or opens a dialog: a ChatTool only opens its own content. The page builds one from its Link, which has corners and a focus outline of its own.",
    },
    {
      examples: ["Link", "Dialog"],
      states: ["focus"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason: "The focus outline of the Link, as above.",
    },
    {
      examples: ["Status"],
      parts: ["title", "icon", "screenshot"],
      properties: ["opacity", "pixels"],
      reason: "Nuxt UI's ChatTool has no look for a step that has not started.",
    },
    {
      parts: ["title"],
      examples: ["Description", "Whole Turn"],
      properties: ["width", "textWidth"],
      reason:
        "Nuxt UI puts the suffix inside the label, where shadcn/ui's description is a neighbour of the title. The box of the label is wider, which does not show.",
    },
    {
      examples: ["Description"],
      parts: ["description", "screenshot"],
      properties: ["x", "textX", "pixels"],
      reason:
        "Nuxt UI puts the suffix inside the label, where shadcn/ui's description is a neighbour of the title. A label that is too long cuts off the suffix, and text beside another element cannot end in an ellipsis of its own.",
    },
    {
      examples: ["Whole Turn"],
      parts: ["trigger", "title", "icon", "chevron", "screenshot"],
      properties: ["x", "textX", "width", "count", "pixels"],
      reason:
        "A failed ChatTool always shows an icon. shadcn/ui's summary of the turn has none, so its title starts further left.",
    },
    {
      examples: ["Commit"],
      states: ["opened"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "Nuxt UI only has a code block for Markdown content, so the diff is the page's own. It has no fade where a long line runs out of the box.",
    },
  ],
  states: [
    ...rowStates("trigger", "Collapsible"),
    ...rowStates("trigger", "Tool", 2),
    ...rowStates("trigger", "Chain of Thought"),
    ...rowStates("link", "Link"),
    ...rowStates("link", "Dialog"),
    {
      name: "all toggled",
      examples: [
        "Demo",
        "Collapsible",
        "Open State",
        "Sources",
        "Chain of Thought",
        "Whole Turn",
        "Reasoning",
        "Tool",
      ],
      enter: async ({ app, page, example }) => {
        // From the last to the first, so a row never hides one that is still to come.
        for (const trigger of (await example.locator(parts.trigger[app]).all()).reverse()) {
          await trigger.click();
        }
        await page.mouse.move(0, 0);
      },
    },
    {
      name: "opened",
      examples: ["Dialog", "Sheet", "Commit"],
      enter: async ({ app, page, example }) => {
        await example.locator(parts.link[app]).first().click();
        await page.getByRole("dialog").waitFor();
      },
    },
  ],
});
