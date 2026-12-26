import {
  breadcrumbLinkBox,
  collapse,
  searchParts,
  sidebarBlockParts,
  sweepOne,
  versionSwitcherGaps,
  versionSwitcherParts,
  versionSwitcherStates,
} from "../src/plain-sidebar-block.ts";
import { defineParity } from "../src/spec.ts";

const parts = {
  ...sidebarBlockParts,
  ...searchParts,
  ...versionSwitcherParts,
  label: {
    reference: '[data-slot="sidebar-group-label"]',
    skinned: '[data-slot="item"] > [data-slot="label"]',
  },
  rail: { reference: '[data-slot="sidebar-rail"]', skinned: '[data-slot="rail"]' },
};

export default defineParity({
  slug: "sidebar-01",
  parts,
  interactive: ["search", "trigger"],
  states: [
    ...versionSwitcherStates("sidebar-01"),
    ...sweepOne("sidebar-01", "link", parts.menuButton, 1),
    ...sweepOne("sidebar-01", "active link", parts.menuButton, 4),
    collapse("sidebar-01"),
  ],
  gaps: versionSwitcherGaps,
  pixelsOnly: [breadcrumbLinkBox],
});
