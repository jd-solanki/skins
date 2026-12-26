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
  rail: { reference: '[data-slot="sidebar-rail"]', skinned: '[data-slot="rail"]' },
};

export default defineParity({
  slug: "sidebar-03",
  parts,
  interactive: ["trigger"],
  states: [
    ...sweepOne("sidebar-03", "home", parts.menuButton),
    ...sweepOne("sidebar-03", "link", parts.menuButton, 1),
    ...sweepOne("sidebar-03", "sub link", parts.subButton),
    ...sweepOne("sidebar-03", "active sub link", parts.subButton, 3),
    collapse("sidebar-03"),
  ],
  pixelsOnly: [breadcrumbLinkBox],
});
