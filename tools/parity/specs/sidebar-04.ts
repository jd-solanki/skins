import {
  breadcrumbLinkBox,
  collapse,
  sidebarBlockParts,
  submenuParts,
  sweepOne,
} from "../src/plain-sidebar-block.ts";
import { defineParity } from "../src/spec.ts";

const parts = {
  ...sidebarBlockParts,
  ...submenuParts,
};

export default defineParity({
  slug: "sidebar-04",
  parts,
  interactive: ["trigger"],
  states: [
    ...sweepOne("sidebar-04", "home", parts.menuButton),
    ...sweepOne("sidebar-04", "link", parts.menuButton, 1),
    ...sweepOne("sidebar-04", "sub link", parts.subButton),
    ...sweepOne("sidebar-04", "active sub link", parts.subButton, 3),
    collapse("sidebar-04"),
  ],
  pixelsOnly: [breadcrumbLinkBox],
});
