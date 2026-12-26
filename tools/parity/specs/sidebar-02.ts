import {
  breadcrumbLinkBox,
  clickOne,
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
    reference: '[data-sidebar="group-label"]',
    skinned: '[data-slot="body"] [data-slot="base"]',
  },
  chevron: {
    reference: '[data-sidebar="group-label"] svg',
    skinned: '[data-slot="body"] [data-slot="trailingIcon"]',
  },
  rail: { reference: '[data-slot="sidebar-rail"]', skinned: '[data-slot="rail"]' },
};

export default defineParity({
  slug: "sidebar-02",
  parts,
  interactive: ["search", "trigger"],
  states: [
    ...versionSwitcherStates("sidebar-02"),
    ...sweepOne("sidebar-02", "label", parts.label),
    ...sweepOne("sidebar-02", "active link", parts.menuButton, 4),
    clickOne("sidebar-02", "group closed", parts.label),
    {
      name: "scrolled",
      examples: ["sidebar-02"],
      enter: ({ page }) => page.evaluate(() => scrollTo(0, 300)),
    },
    collapse("sidebar-02"),
  ],
  gaps: versionSwitcherGaps,
  pixelsOnly: [breadcrumbLinkBox],
});
