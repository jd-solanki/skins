import {
  breadcrumbLinkBox,
  collapsedText,
  element,
  hoverAndFocus,
  pickParts,
  toggleSidebar,
} from "../src/sidebar-block.ts";
import { defineParity } from "../src/spec.ts";

const example = "sidebar-09";

export default defineParity({
  slug: example,
  parts: {
    ...pickParts(
      "container",
      "panel",
      "header",
      "menuButton",
      "logo",
      "main",
      "pageHeader",
      "trigger",
      "divider",
      "breadcrumbPage",
      "placeholder",
      "breadcrumbLink",
      "breadcrumbSeparator",
      "footer",
      "icon",
      "avatar",
      "tooltip",
    ),
    // Without the one of the outer sidebar, which holds the two others.
    body: { reference: '[data-slot="sidebar-content"]', skinned: 'aside aside [data-slot="body"]' },
    title: {
      reference: ".text-base.font-medium.text-foreground",
      skinned: ".text-base.font-medium.text-foreground",
    },
    switchLabel: { reference: "label", skinned: "label" },
    switch: { reference: '[data-slot="switch"]', skinned: '[role="switch"]' },
    search: { reference: '[data-slot="sidebar-input"]', skinned: 'aside input[data-slot="base"]' },
    mail: { reference: "a.border-b", skinned: "a.border-b" },
  },
  interactive: ["trigger"],
  // No open user menu: opening it breaks the page of shadcn/ui's block, which puts a DropdownMenuLabel
  // outside a DropdownMenuGroup.
  states: [
    ...hoverAndFocus(example, "menuButton", 0),
    ...hoverAndFocus(example, "menuButton", 2),
    {
      name: "hover mail",
      examples: [example],
      enter: ({ page }) => page.locator("a.border-b").first().hover(),
    },
    {
      name: "another folder",
      examples: [example],
      enter: async (context) => {
        // The block shows random mails. With this both apps pick the same ones.
        await context.page.evaluate(() => {
          Math.random = () => 0.5;
        });
        await element(context, "menuButton", 2).click();
        await context.page.mouse.move(700, 400);
      },
    },
    {
      name: "unreads on",
      examples: [example],
      enter: async ({ page }) => {
        await page.getByRole("switch").click();
        await page.mouse.move(700, 400);
      },
    },
    { name: "collapsed", examples: [example], enter: toggleSidebar },
  ],
  gaps: [
    {
      states: ["collapsed"],
      parts: ["header", "body", "switchLabel", "switch", "search", "mail"],
      properties: ["x", "width", "textX", "textWidth"],
      reason:
        "Nothing to see: the collapsed sidebar cuts off the one with the mails. Nuxt UI's Sidebar sets its default width again inside another sidebar, so it is squeezed a little further.",
    },
  ],
  pixelsOnly: [
    breadcrumbLinkBox,
    {
      // The first sidebar is always a strip of icons.
      parts: collapsedText.parts!,
      properties: collapsedText.properties!,
      reason: collapsedText.reason,
    },
    {
      parts: ["panel"],
      properties: ["width", "border-right"],
      reason:
        "The border between the two inner sidebars. Nuxt UI draws it on the element around the panel, shadcn/ui on the panel itself.",
    },
  ],
});
