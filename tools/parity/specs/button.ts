import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "button",
  parts: {
    root: {
      reference: "[data-example] :is(button, a)",
      skinned: "[data-example] :is(button, a)",
    },
    icon: { reference: "[data-example] svg", skinned: "[data-example] .iconify" },
  },
  interactive: ["root"],
  gaps: [
    {
      examples: ["Group Demo"],
      states: ["press"],
      parts: ["screenshot"],
      reason:
        "shadcn/ui opens a menu as soon as the mouse button goes down, Nuxt UI once it is released. The scripts of Base UI and Reka UI decide this.",
    },
    {
      examples: ["Spinner"],
      parts: ["root", "icon", "screenshot"],
      properties: ["textX", "x", "pixels"],
      reason:
        'The docs mark the spinner after "Downloading" as an icon at the start, which trims the padding on the side without the icon. Nuxt UI knows where its icon is, so the skin trims the side of the icon, as shadcn/ui does for a correctly marked one.',
    },
  ],
});
