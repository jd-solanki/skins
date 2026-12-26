import {
  element,
  inlineCrumbs,
  leave,
  pick,
  sidebarParts,
  state,
  sweep,
} from "../src/mixed-sidebar-block.ts";
import { defineParity } from "../src/spec.ts";

const slug = "sidebar-13";

const parts = {
  ...pick("panel", "menuButton", "icon", "main", "topBar", "breadcrumb", "breadcrumbIcon"),
  ...pick("placeholder"),
  body: sidebarParts.body,
  overlay: { reference: '[data-slot="dialog-overlay"]', skinned: '[data-slot="overlay"]' },
  dialog: { reference: '[data-slot="dialog-content"]', skinned: '[role="dialog"]' },
  close: { reference: '[data-slot="dialog-close"]', skinned: '[data-slot="close"]' },
  open: { reference: '[data-slot="dialog-trigger"]', skinned: '[data-example] [data-slot="base"]' },
};

export default defineParity({
  slug,
  parts,
  pixelsOnly: [inlineCrumbs],
  states: [
    ...sweep(slug, "menu button", parts.menuButton, 1, leave),
    ...sweep(slug, "active menu button", parts.menuButton, 4, leave),
    ...sweep(slug, "close button", parts.close, 0, leave),
    state(slug, "dialog closed", async (context) => {
      await element(context, parts.close).click();
      await element(context, parts.dialog).waitFor({ state: "hidden" });
      await leave(context);
    }),
  ],
  gaps: [
    {
      states: ["rest"],
      parts: ["menuButton", "close", "screenshot"],
      properties: [
        "shadow",
        "border-top",
        "border-right",
        "border-bottom",
        "border-left",
        "pixels",
      ],
      reason:
        "The focus of the dialog as it opens. It goes to the first button, which is the close button in Nuxt UI and the first link of the menu in shadcn/ui, where the close button comes last.",
    },
  ],
});
