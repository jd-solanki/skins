import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "progress",
  parts: {
    track: { reference: '[data-slot="progress-track"]', skinned: '[data-slot="base"]' },
    indicator: {
      reference: '[data-slot="progress-indicator"]',
      skinned: '[data-slot="indicator"]',
    },
    value: { reference: '[data-slot="progress-value"]', skinned: '[data-slot="status"]' },
  },
  pixelsOnly: [
    {
      parts: ["indicator"],
      properties: ["x", "width", "count"],
      reason:
        "shadcn/ui sets the width of the bar, Nuxt UI slides a full-width bar out of its track with an inline transform, so the part outside the track is hidden but still measured.",
    },
  ],
});
