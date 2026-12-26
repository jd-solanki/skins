import {
  breadcrumbLinkBox,
  openedByPointer,
  element,
  hoverAndFocus,
  openMenu,
  pickParts,
  toggleSidebar,
} from "../src/sidebar-block.ts";
import { defineParity } from "../src/spec.ts";

const example = "sidebar-08";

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
    ),
  },
  interactive: ["trigger"],
  states: [
    ...hoverAndFocus(example, "menuButton", 0),
    ...hoverAndFocus(example, "menuButton", 1),
    ...hoverAndFocus(example, "menuButton", 9),
    ...hoverAndFocus(example, "action", 0).slice(0, 1),
    ...openMenu(example, "project-menu", { part: "action", reference: 4, skinned: 4 }, 1),
    ...openMenu(example, "user-menu", { part: "menuButton", reference: 11, skinned: 11 }, 1),
    {
      name: "submenu closed",
      examples: [example],
      enter: async (context) => {
        await element(context, "action").click();
        await element(context, "subButton").waitFor({ state: "hidden" });
        await context.page.mouse.move(0, 0);
      },
    },
    { name: "collapsed", examples: [example], enter: toggleSidebar },
  ],
  gaps: [openedByPointer(["user-menu"], "menuButton", "chevron")],
  pixelsOnly: [breadcrumbLinkBox],
});
