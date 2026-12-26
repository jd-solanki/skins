import {
  breadcrumbLinkBox,
  collapsedText,
  openedByPointer,
  element,
  hoverAndFocus,
  openMenu,
  pickParts,
  toggleSidebar,
} from "../src/sidebar-block.ts";
import { defineParity } from "../src/spec.ts";

const example = "sidebar-07";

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
      "breadcrumbLink",
      "breadcrumbSeparator",
      "footer",
      "label",
      "chevron",
      "action",
      "subMenu",
      "subButton",
      "icon",
      "avatar",
      "rail",
      "tooltip",
    ),
  },
  interactive: ["trigger"],
  states: [
    ...hoverAndFocus(example, "menuButton", 0),
    ...hoverAndFocus(example, "menuButton", 1),
    ...hoverAndFocus(example, "menuButton", 5),
    ...hoverAndFocus(example, "subButton", 0),
    ...openMenu(example, "team-menu", { part: "menuButton", reference: 0, skinned: 0 }, 1),
    ...openMenu(example, "project-menu", { part: "action", reference: 0, skinned: 0 }, 2),
    ...openMenu(example, "user-menu", { part: "menuButton", reference: 9, skinned: 9 }, 1),
    {
      name: "another submenu open",
      examples: [example],
      enter: async (context) => {
        await element(context, "menuButton", 2).click();
        await element(context, "subButton", 5).waitFor();
        await context.page.mouse.move(0, 0);
      },
    },
    { name: "collapsed", examples: [example], enter: toggleSidebar },
    {
      name: "collapsed with tooltip",
      examples: [example],
      enter: async (context) => {
        await toggleSidebar(context);
        await element(context, "menuButton", 2).hover();
        await element(context, "tooltip").waitFor();
      },
    },
  ],
  gaps: [
    collapsedText,
    openedByPointer(["user-menu"], "menuButton", "chevron"),
    {
      states: ["team-menu"],
      parts: ["menuButton", "chevron", "screenshot"],
      properties: ["background", "color", "pixels"],
      reason:
        "The button of the open team menu. The block highlights it with `data-open`, which Base UI never sets on the button of a menu, so shadcn/ui's is plain. Nuxt UI's is highlighted.",
    },
  ],
  pixelsOnly: [breadcrumbLinkBox],
});
