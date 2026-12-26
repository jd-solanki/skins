import {
  element,
  openedByPointer,
  hoverAndFocus,
  openMenu,
  pickParts,
  toggleSidebar,
} from "../src/sidebar-block.ts";
import { defineParity, type StateContext } from "../src/spec.ts";

const example = "sidebar-10";

/** It opens with the page. */
async function closePopover({ page }: StateContext) {
  await page.keyboard.press("Escape");
  await page.locator('[role="dialog"]').waitFor({ state: "hidden" });
}

export default defineParity({
  slug: example,
  parts: {
    ...pickParts(
      "container",
      "panel",
      "header",
      "body",
      "menuButton",
      "menu",
      "menuItem",
      "logo",
      "main",
      "pageHeader",
      "trigger",
      "divider",
      "breadcrumbPage",
      "placeholder",
      "label",
      "action",
      "subMenu",
      "subButton",
      "icon",
      "rail",
    ),
    actionsText: {
      reference: "main header .text-muted-foreground.font-medium",
      skinned: "main header .text-muted-foreground.font-medium",
    },
    pageAction: {
      reference: "main header .ml-auto button",
      skinned: "main header .ml-auto button",
    },
    popover: {
      reference: '[data-slot="popover-content"]',
      skinned: '[data-slot="content"][role="dialog"]',
    },
  },
  interactive: ["trigger"],
  states: [
    {
      name: "popover closed",
      examples: [example],
      enter: closePopover,
    },
    // Closed first: Nuxt UI's popover closes when the focus goes elsewhere, shadcn/ui's stays.
    ...hoverAndFocus(example, "menuButton", 0, closePopover),
    ...hoverAndFocus(example, "menuButton", 1, closePopover),
    ...hoverAndFocus(example, "menuButton", 5, closePopover),
    ...openMenu(example, "team-menu", { part: "menuButton", reference: 0, skinned: 0 }, 1),
    ...openMenu(example, "favorite-menu", { part: "action", reference: 0, skinned: 0 }, 1),
    {
      name: "workspace open",
      examples: [example],
      enter: async (context) => {
        await element(context, "menuButton", 16).hover();
        await element(context, "action", 10).click();
        await element(context, "subButton", 2).waitFor();
        await context.page.mouse.move(700, 400);
      },
    },
    { name: "collapsed", examples: [example], enter: toggleSidebar },
  ],
  gaps: [
    {
      states: ["with-hovered-item"],
      parts: ["menuButton", "screenshot"],
      properties: ["background", "pixels"],
      reason:
        "The button of the open team menu. The skin keeps the background of an open ghost button. Most sidebar blocks of shadcn/ui ask for it with a class, but this one does not, and an app config cannot tell the two apart.",
    },
    {
      states: ["workspace"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "The chevron of the open workspace. The block turns it with `data-open`, which Base UI never sets on the button of a Collapsible, so shadcn/ui's keeps pointing right. Nuxt UI's turns.",
    },
    openedByPointer(["team-menu"], "menuButton"),
  ],
  pixelsOnly: [
    {
      parts: ["subMenu"],
      properties: ["fontSize", "lineHeight"],
      reason:
        "shadcn/ui sets the text size of a group around its menu, Nuxt UI on each link. The text itself is the same.",
    },
  ],
});
