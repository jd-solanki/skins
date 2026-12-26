import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "alert",
  parts: {
    root: { reference: '[data-slot="alert"]', skinned: '[data-example] [data-slot="root"]' },
    icon: { reference: '[data-slot="alert"] > svg', skinned: '[data-slot="icon"]' },
    title: { reference: '[data-slot="alert-title"]', skinned: '[data-slot="title"]' },
    description: {
      reference: '[data-slot="alert-description"]',
      skinned: '[data-slot="description"]',
    },
    link: { reference: '[data-slot="alert"] a', skinned: '[data-slot="wrapper"] a' },
    action: { reference: '[data-slot="alert-action"]', skinned: '[data-slot="actions"]' },
    button: {
      reference: '[data-slot="alert-action"] button',
      skinned: '[data-slot="actions"] button',
    },
  },
  interactive: ["link", "button"],
  gaps: [
    {
      examples: ["Destructive", "With Link"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "Two pixels of the circle-alert icon are shaded differently: Nuxt UI draws an icon as a mask, shadcn/ui as an SVG. The app config cannot change the icon's drawing.",
    },
  ],
});
