import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "breadcrumb",
  parts: {
    list: { reference: '[data-slot="breadcrumb-list"]', skinned: '[data-slot="list"]' },
    link: { reference: '[data-slot="breadcrumb-link"]', skinned: 'a[data-slot="link"]' },
    page: {
      reference: '[data-slot="breadcrumb-page"]',
      skinned: 'li:last-child [data-slot="link"]',
    },
    icon: {
      reference:
        '[data-slot="breadcrumb-link"] svg, [data-slot="breadcrumb-page"] svg, [data-slot="breadcrumb-ellipsis"] svg',
      skinned: '[data-slot="linkLeadingIcon"], [data-slot="leadingIcon"]',
    },
    separator: {
      reference: '[data-slot="breadcrumb-separator"] svg',
      skinned: '[data-slot="separatorIcon"]',
    },
    menuTrigger: {
      reference: '[data-slot="dropdown-menu-trigger"]',
      skinned: '[data-slot="list"] button',
    },
  },
  interactive: ["link", "menuTrigger"],
  gaps: [
    {
      examples: ["Demo", "Dropdown"],
      states: ["press"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "shadcn/ui's menu is already open while its trigger is held down. Reka UI opens a menu only once the button is released, and a skin cannot change when.",
    },
  ],
  states: [
    {
      name: "menu open",
      examples: ["Demo", "Dropdown"],
      // With the keyboard, because Reka UI hides the pointer from the page while a menu is open.
      enter: async ({ page, example }) => {
        await example.getByRole("button").focus();
        await page.keyboard.press("Enter");
        await page.getByRole("menuitem").first().waitFor();
      },
    },
  ],
});
