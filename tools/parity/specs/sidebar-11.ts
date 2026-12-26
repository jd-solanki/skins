import {
  element,
  inlineCrumbs,
  pick,
  sidebarParts,
  state,
  sweep,
} from "../src/mixed-sidebar-block.ts";
import { defineParity } from "../src/spec.ts";

const slug = "sidebar-11";

const parts = {
  ...pick("container", "panel", "body", "badge", "rail", "main", "topBar", "trigger", "line"),
  ...pick("breadcrumb", "breadcrumbIcon", "placeholder"),
  label: { ...sidebarParts.label, skinned: 'aside div[data-slot="label"], #files' },
  file: {
    reference: '[data-sidebar="menu-button"]',
    skinned: 'aside [data-slot="link"]',
  },
  icon: {
    reference: '[data-sidebar="menu-button"] > svg',
    skinned: 'aside [data-slot="link"] > .iconify',
  },
  branch: {
    reference: '[data-slot="sidebar-menu-sub"]',
    skinned: '[data-slot="listWithChildren"]',
  },
};

export default defineParity({
  slug,
  parts,
  states: [
    ...sweep(slug, "changed file", parts.file, 1),
    ...sweep(slug, "folder", parts.file, 3),
    ...sweep(slug, "active file", parts.file, 6),
    ...sweep(slug, "rail", parts.rail).slice(0, 1),
    state(slug, "folder closed", async (context) => {
      await element(context, parts.file, 4).click();
      await context.page.mouse.move(0, 0);
    }),
    state(slug, "sidebar collapsed", (context) => element(context, parts.trigger).click()),
  ],
  pixelsOnly: [inlineCrumbs],
  gaps: [
    {
      parts: ["file"],
      properties: ["textWidth"],
      reason:
        "Nothing to see: Nuxt UI puts the badge inside the link, shadcn/ui beside it, so the link's text includes the badge.",
    },
    {
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "The chevron of an open folder. The block asks for a turned one with `data-[state=open]`, which Base UI never sets, so shadcn/ui's keeps pointing right. Nuxt UI's turns.",
    },
  ],
});
