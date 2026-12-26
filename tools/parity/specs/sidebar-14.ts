import { element, inlineCrumbs, listText, pick, state, sweep } from "../src/mixed-sidebar-block.ts";
import { defineParity } from "../src/spec.ts";

const slug = "sidebar-14";

const parts = {
  ...pick("container", "panel", "body", "label", "menuButton", "subMenu", "subButton", "rail"),
  ...pick("main", "topBar", "trigger", "breadcrumb", "breadcrumbIcon", "placeholder"),
};

export default defineParity({
  slug,
  parts,
  pixelsOnly: [inlineCrumbs, listText],
  states: [
    ...sweep(slug, "section", parts.menuButton, 0),
    ...sweep(slug, "page", parts.subButton, 0),
    ...sweep(slug, "active page", parts.subButton, 3),
    ...sweep(slug, "trigger", parts.trigger),
    ...sweep(slug, "rail", parts.rail).slice(0, 1),
    state(slug, "sidebar collapsed", (context) => element(context, parts.trigger).click()),
  ],
});
