import { defineParity, type StateContext } from "../src/spec.ts";

async function openMenu({ page, example }: StateContext, index: number) {
  await example.getByRole("button").nth(index).click();
  await page.getByRole("menu").waitFor();
}

export default defineParity({
  slug: "input-group",
  parts: {
    group: {
      reference: '[data-slot="input-group"]',
      skinned: '[data-slot="root"]:not([data-orientation])',
    },
    control: {
      reference: '[data-slot="input-group-control"]',
      skinned: '[data-slot="root"] > [data-slot="base"]',
    },
    // Apart, because shadcn/ui's docs do not always write the first addon first.
    startAddon: { reference: '[data-align$="start"]', skinned: '[data-slot="leading"]' },
    endAddon: {
      reference: '[data-slot="input-group-addon"][data-align$="end"]',
      skinned: '[data-slot="trailing"]',
    },
    startIcon: {
      reference: '[data-align$="start"] svg',
      skinned: '[data-slot="leading"] .iconify',
    },
    endIcon: { reference: '[data-align$="end"] svg', skinned: '[data-slot="trailing"] .iconify' },
    startButton: {
      reference: '[data-align$="start"] button',
      skinned: '[data-slot="leading"] button',
    },
    endButton: {
      reference: '[data-align$="end"] button',
      skinned: '[data-slot="trailing"] button',
    },
    kbd: { reference: '[data-slot="kbd"]', skinned: "kbd" },
    label: { reference: '[data-slot="field-label"]', skinned: 'label[data-slot="label"]' },
    description: { reference: '[data-slot="field-description"]', skinned: '[data-slot="help"]' },
    menu: { reference: '[role="menu"]', skinned: '[role="menu"]' },
    menuItem: { reference: '[role="menuitem"]', skinned: '[role="menuitem"]' },
    popover: {
      reference: '[data-slot="popover-content"]',
      skinned: '[data-slot="content"][role="dialog"]',
    },
  },
  interactive: ["control", "startButton", "endButton"],
  states: [
    { name: "first menu open", examples: ["Dropdown"], enter: (context) => openMenu(context, 0) },
    { name: "second menu open", examples: ["Dropdown"], enter: (context) => openMenu(context, 1) },
    {
      name: "popover open",
      examples: ["Button"],
      enter: async ({ page, example }) => {
        await example.locator("button").nth(1).click();
        await page.getByText("Your connection is not secure.").waitFor();
      },
    },
    {
      name: "favorite",
      examples: ["Button"],
      enter: async ({ page, example }) => {
        await example.locator("button").nth(2).click();
        await page.mouse.move(0, 0);
      },
    },
  ],
  gaps: [
    {
      examples: ["Button"],
      parts: ["startAddon"],
      properties: ["count"],
      reason:
        "shadcn/ui's docs put two addons side by side before the input. Nuxt UI's Input has one leading slot, which holds both the button and the text. The screenshots match.",
    },
    {
      examples: ["Button"],
      states: ["popover"],
      parts: ["popover", "startButton", "screenshot"],
      reason:
        "In shadcn/ui's docs the whole addon around the button opens the popover, so the popover lines up with the addon and the button does not know that it is open. A slot of Nuxt UI's Input is no component and cannot be a trigger, so the button is: the popover starts 8px further right and 6px higher, and the button takes its open colour.",
    },
    {
      examples: ["Button"],
      states: ["press"],
      parts: ["startButton", "startIcon"],
      properties: ["y"],
      reason:
        "A pressed button moves down 1px, unless it opens a popup. In Nuxt UI the button itself opens the popover. In shadcn/ui's docs the addon around it does.",
    },
    {
      examples: ["Button"],
      states: ["favorite"],
      parts: ["endIcon"],
      properties: ["color"],
      reason:
        "shadcn/ui's docs colour the fill and stroke of the star. Nuxt UI draws an icon as a mask, which only has a text colour. The screenshots match.",
    },
    {
      examples: ["Dropdown"],
      states: ["press"],
      parts: ["menu", "menuItem", "screenshot"],
      reason:
        "Base UI opens a menu when the pointer goes down, Reka UI when it comes up again. A skin cannot change a script.",
    },
    {
      examples: ["Dropdown"],
      states: ["open"],
      parts: ["endButton"],
      properties: ["background"],
      reason:
        "In dark mode, shadcn/ui's trigger keeps its hover background under the pointer. Nuxt UI turns off pointer events on the page while a menu is open, so its trigger is not hovered.",
    },
    {
      examples: ["Custom Input"],
      parts: ["control", "screenshot"],
      properties: ["placeholderColor", "pixels"],
      reason:
        "The docs put a bare textarea from another package in the group, which has the browser's placeholder colour. Nuxt UI's Input Group is its Textarea, so the placeholder has the colour of every other field.",
    },
  ],
  beyondAppConfig: [
    "Nuxt UI has no prop that puts a slot of an Input above or below the text. The skin does it when the app gives the Input the class `h-auto`, which shadcn/ui's docs also put on such an Input Group.",
  ],
});
