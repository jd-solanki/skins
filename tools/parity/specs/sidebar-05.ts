import {
  breadcrumbLinkBox,
  clickOne,
  collapse,
  searchParts,
  sidebarBlockParts,
  submenuParts,
  sweepOne,
} from "../src/plain-sidebar-block.ts";
import { defineParity } from "../src/spec.ts";

const parts = {
  ...sidebarBlockParts,
  ...searchParts,
  ...submenuParts,
  plusOrMinus: {
    reference: '[data-sidebar="menu-button"] > svg',
    skinned: '[data-slot="linkTrailingIcon"]',
  },
  rail: { reference: '[data-slot="sidebar-rail"]', skinned: '[data-slot="rail"]' },
};

export default defineParity({
  slug: "sidebar-05",
  parts,
  interactive: ["search", "trigger"],
  states: [
    ...sweepOne("sidebar-05", "home", parts.menuButton),
    ...sweepOne("sidebar-05", "closed section", parts.menuButton, 1),
    ...sweepOne("sidebar-05", "open section", parts.menuButton, 2),
    ...sweepOne("sidebar-05", "sub link", parts.subButton),
    clickOne("sidebar-05", "second section open", parts.menuButton, 1),
    clickOne("sidebar-05", "sections closed", parts.menuButton, 2),
    collapse("sidebar-05"),
  ],
  pixelsOnly: [breadcrumbLinkBox],
});
