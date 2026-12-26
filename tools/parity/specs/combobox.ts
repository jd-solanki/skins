import { defineParity, type PartSelectors, type StateContext } from "../src/spec.ts";

const inputExamples = ["Default", "Clear", "Groups", "With Icon", "Multiple", "Invalid"];
const examples = [...inputExamples, "Popup"];

/** A hidden input only submits the value, and a chip has a button of its own. */
const fieldOrTrigger = "input:not([type=hidden]), button[aria-haspopup]";

async function open({ page, example }: StateContext) {
  await example.locator(fieldOrTrigger).first().focus();
  await page.keyboard.press("ArrowDown");
  await page.getByRole("option").first().waitFor();
}

async function openByPointer({ page, example }: StateContext) {
  // An input comes before its button.
  await example.locator(fieldOrTrigger).first().click();
  const option = page.getByRole("option").first();
  // Without the skin, a click on Nuxt UI's input only focuses it.
  await option.waitFor({ timeout: 3000 }).catch(() => page.keyboard.press("ArrowDown"));
  await option.waitFor();
}

async function type(context: StateContext, text: string) {
  await openByPointer(context);
  await context.page.getByRole("combobox").and(context.page.locator("input")).fill(text);
}

const outsidePopup = ':not([data-slot="combobox-content"] *)';

const parts = {
  field: {
    reference: `[data-slot="input-group"]${outsidePopup}, [data-slot="combobox-chips"]`,
    skinned: 'div[data-slot="root"], div[data-slot="base"]',
  },
  input: {
    reference: `[data-slot="input-group-control"]${outsidePopup}`,
    skinned: '[data-slot="root"] > input[data-slot="base"]',
  },
  fieldIcon: {
    reference: '[data-align="inline-start"] > svg',
    skinned: '[data-slot="leading"] > [data-slot="leadingIcon"]',
  },
  fieldButton: {
    reference: '[data-slot="input-group"] button',
    skinned: 'button[data-slot="trailing"]',
  },
  chevron: {
    reference: ".lucide-chevron-down",
    skinned: '[data-slot="trailingIcon"]',
  },
  clearIcon: {
    reference: '[data-slot="combobox-clear"] svg',
    skinned: '[data-slot="trailingClear"] .iconify',
  },
  chip: { reference: '[data-slot="combobox-chip"]', skinned: '[data-slot="tagsItem"]' },
  chipRemove: {
    reference: '[data-slot="combobox-chip-remove"]',
    skinned: '[data-slot="tagsItemDelete"]',
  },
  chipRemoveIcon: {
    reference: '[data-slot="combobox-chip-remove"] svg',
    skinned: '[data-slot="tagsItemDeleteIcon"]',
  },
  chipsInput: {
    reference: '[data-slot="combobox-chip-input"]',
    skinned: '[data-slot="tagsInput"]',
  },
  trigger: {
    reference: 'button[data-slot="combobox-trigger"]:not([data-slot="input-group"] *)',
    skinned: 'button[data-slot="base"]',
  },
  content: { reference: '[data-slot="combobox-content"]', skinned: '[data-slot="content"]' },
  search: {
    reference: '[data-slot="combobox-content"] [data-slot="input-group"]',
    skinned: '[data-slot="content"] [data-slot="input"]',
  },
  searchInput: {
    reference: '[data-slot="combobox-content"] [data-slot="input-group-control"]',
    skinned: '[data-slot="content"] input',
  },
  label: { reference: '[data-slot="combobox-label"]', skinned: '[data-slot="label"]' },
  separator: {
    reference: '[data-slot="combobox-separator"]',
    skinned: '[data-slot="separator"]',
  },
  item: { reference: '[data-slot="combobox-item"]', skinned: '[data-slot="item"]' },
  check: {
    reference: '[data-slot="combobox-item"] svg',
    skinned: '[data-slot="itemTrailingIcon"]',
  },
  empty: { reference: '[data-slot="combobox-empty"]', skinned: '[data-slot="empty"]' },
} satisfies Record<string, PartSelectors>;

/** The parts that open the popup, and the examples that show them. */
const openers = {
  input: ["Default", "Clear", "With Icon", "Invalid"],
  fieldButton: ["Default", "Clear", "With Icon", "Invalid"],
  chipsInput: ["Multiple"],
  trigger: ["Popup"],
} satisfies Partial<Record<keyof typeof parts, readonly string[]>>;

// Not `interactive`: Base UI opens the popup as soon as the pointer goes down, so that sweep would
// carry the open popup from one capture into the next.
const openerStates = Object.entries(openers).flatMap(([part, examples]) => {
  const find = ({ app, example }: StateContext) =>
    example
      .locator(parts[part as keyof typeof openers][app])
      .filter({ visible: true })
      .first();
  return [
    {
      name: `hover ${part}`,
      examples,
      enter: (context: StateContext) => find(context).hover(),
    },
    {
      name: `press ${part}`,
      examples,
      enter: async (context: StateContext) => {
        await find(context).hover();
        await context.page.mouse.down();
      },
    },
    {
      name: `focus ${part}`,
      examples,
      enter: async (context: StateContext) => {
        // A key press first makes the browser treat the focus as keyboard focus.
        await context.page.keyboard.press("Shift");
        await find(context).focus();
      },
    },
  ];
});

export default defineParity({
  slug: "combobox",
  parts,
  interactive: ["chipRemove"],
  states: [
    ...openerStates,
    { name: "open by keyboard", examples, enter: open },
    { name: "open by pointer", examples, enter: openByPointer },
    {
      name: "open by its button",
      examples: ["Default", "With Icon", "Invalid"],
      enter: async (context) => {
        await context.example.locator(parts.fieldButton[context.app]).click();
        await context.page.getByRole("option").first().waitFor();
      },
    },
    {
      name: "open, second item hovered",
      examples,
      enter: async (context) => {
        await openByPointer(context);
        await context.page.getByRole("option").nth(1).hover();
      },
    },
    {
      name: "open, scrolled to the end",
      examples: ["Groups"],
      enter: async (context) => {
        await openByPointer(context);
        await context.page.getByRole("option").last().hover();
      },
    },
    {
      name: "filtered",
      examples: ["Default", "Multiple", "Popup"],
      enter: async (context) => {
        await type(context, "Re");
        await context.page.getByRole("option", { name: "Astro" }).waitFor({ state: "detached" });
      },
    },
    {
      name: "no match",
      examples: ["Default", "Multiple", "Popup"],
      enter: async (context) => {
        await type(context, "zzz");
        await context.page.getByText("No items found.").waitFor();
      },
    },
    {
      name: "chosen",
      examples: ["Default", "Popup"],
      enter: async (context) => {
        await openByPointer(context);
        await context.page.getByRole("option", { name: "Nuxt.js" }).click();
        await context.page.getByRole("option").first().waitFor({ state: "hidden" });
        await context.page.mouse.move(0, 0);
      },
    },
  ],
  gaps: [
    {
      examples: ["Default", "Groups", "With Icon", "Multiple", "Popup", "Invalid"],
      states: ["pointer", "keyboard", "button", "filtered"],
      parts: ["item", "screenshot"],
      properties: ["background", "color", "pixels"],
      reason:
        "Reka UI highlights the first item when the popup opens and after every typed letter, so Enter picks it. Base UI highlights nothing until an arrow key or the pointer does. Hiding the highlight would hide what Enter picks.",
    },
    {
      states: ["press"],
      parts: ["content", "item", "check", "search", "searchInput", "screenshot"],
      properties: ["count", "pixels"],
      reason:
        "Base UI opens the popup when the pointer goes down, Reka UI when it comes up again. That is script, which a skin cannot reach.",
    },
    {
      examples: ["Default", "With Icon", "Invalid"],
      states: ["press"],
      parts: ["field", "fieldButton"],
      properties: [
        "shadow",
        "border-top",
        "border-right",
        "border-bottom",
        "border-left",
        "background",
      ],
      reason:
        "The same early opening: while the button is held down, Base UI has already moved the focus to the input and shows the button of an open popup.",
    },
    {
      examples: ["Default"],
      states: ["chosen"],
      parts: ["field", "screenshot"],
      properties: [
        "shadow",
        "border-top",
        "border-right",
        "border-bottom",
        "border-left",
        "pixels",
      ],
      reason:
        "Base UI keeps the focus in the input after an item is clicked, so its focus ring stays. In Reka UI the click moves the focus to the item, and it is lost when the popup closes.",
    },
  ],
});
