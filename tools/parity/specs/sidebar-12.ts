import { calendarBlockParts, calendarRounding, today } from "../src/calendar-block.ts";
import { element, leave, openMenu, pick, state, sweep } from "../src/mixed-sidebar-block.ts";
import { defineParity } from "../src/spec.ts";

const slug = "sidebar-12";

const parts = {
  ...pick("container", "panel", "header", "body", "footer", "menuButton", "avatar", "rail"),
  ...pick("main", "topBar", "trigger", "line", "breadcrumb", "placeholder", "menu", "menuItem"),
  ...calendarBlockParts,
};

export default defineParity({
  slug,
  today,
  parts,
  gaps: [calendarRounding],
  states: [
    ...sweep(slug, "group label", parts.groupLabel, 1),
    ...sweep(slug, "calendar item", parts.menuButton, 1),
    state(slug, "group opened", async (context) => {
      await element(context, parts.groupLabel, 1).click();
      await leave(context);
    }),
    openMenu(slug, "user menu", parts.menuButton, 0),
    state(slug, "sidebar collapsed", async (context) => {
      await element(context, parts.trigger).click();
    }),
  ],
});
