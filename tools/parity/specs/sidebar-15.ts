import { calendarBlockParts, calendarRounding, today } from "../src/calendar-block.ts";
import {
  element,
  leave,
  listText,
  openMenu,
  pick,
  sidebarParts,
  state,
  sweep,
} from "../src/mixed-sidebar-block.ts";
import { defineParity, type StateContext } from "../src/spec.ts";

const slug = "sidebar-15";

const parts = {
  ...pick("container", "panel", "header", "body", "footer", "label", "menuButton", "icon"),
  ...pick("action", "subMenu", "subButton", "avatar", "rail", "main", "topBar", "trigger", "line"),
  ...pick("breadcrumb", "placeholder", "menu", "menuItem"),
  ...calendarBlockParts,
  panel: {
    reference: sidebarParts.panel.reference,
    skinned: 'aside[data-state] [data-slot="inner"], aside:not([data-state])',
  },
  logo: { reference: ".bg-sidebar-primary.size-5", skinned: ".bg-sidebar-primary.size-5" },
};

/** The buttons of the menu, from the top: the team, four links, ten favorites and More. */
const favorite = 5;
const workspace = 16;
const user = 27;
const toggleOfWorkspace = 10;

async function openWorkspace(context: StateContext) {
  await element(context, sidebarParts.menuButton, workspace).hover();
  await element(context, sidebarParts.action, toggleOfWorkspace).click();
  await element(context, sidebarParts.subButton).waitFor();
  await leave(context);
}

export default defineParity({
  slug,
  today,
  parts,
  pixelsOnly: [listText],
  gaps: [
    {
      states: ["page"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "The chevron of the open workspace. The block asks for a turned one with `data-open`, which Base UI never sets on a trigger, so shadcn/ui's keeps pointing right. Nuxt UI's turns.",
    },
    calendarRounding,
  ],
  states: [
    ...sweep(slug, "team", parts.menuButton, 0).filter(({ name }) => !name.startsWith("press")),
    ...sweep(slug, "active link", parts.menuButton, 3),
    ...sweep(slug, "favorite", parts.menuButton, favorite),
    ...sweep(slug, "workspace", parts.menuButton, workspace),
    ...sweep(slug, "workspace toggle", parts.action, toggleOfWorkspace),
    state(slug, "workspace opened", openWorkspace),
    ...sweep(slug, "workspace page", parts.subButton, 1, openWorkspace),
    state(slug, "group opened", async (context) => {
      await element(context, parts.groupLabel, 1).click();
      await leave(context);
    }),
    openMenu(slug, "team menu", parts.menuButton, 0),
    openMenu(slug, "user menu", parts.menuButton, user),
    openMenu(slug, "favorite menu", parts.action, 0, async (context) => {
      await element(context, parts.menuButton, favorite).hover();
    }),
    state(slug, "sidebar collapsed", async (context) => {
      await element(context, parts.trigger).click();
    }),
  ],
});
