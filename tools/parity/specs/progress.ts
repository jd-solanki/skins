import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "progress",
  parts: {
    track: { reference: '[data-slot="progress-track"]', skinned: '[data-slot="base"]' },
    indicator: {
      reference: '[data-slot="progress-indicator"]',
      skinned: '[data-slot="indicator"]',
    },
    label: { reference: '[data-slot="progress-label"]', skinned: '[data-slot="label"]' },
    value: {
      reference: '[data-slot="progress-value"]',
      skinned: '[data-slot="status"], [data-slot="hint"]',
    },
    sliderTrack: { reference: '[data-slot="slider-track"]', skinned: '[data-slot="track"]' },
    sliderThumb: { reference: '[data-slot="slider-thumb"]', skinned: '[data-slot="thumb"]' },
  },
  gaps: [
    {
      examples: ["Controlled"],
      parts: ["sliderThumb"],
      properties: ["count"],
      reason:
        "The docs give the slider one number, for which shadcn/ui's Slider draws two thumbs in the same place. Only the doubled shadow shows. Nuxt UI's Slider draws one.",
    },
  ],
  pixelsOnly: [
    {
      examples: ["Label"],
      parts: ["label"],
      properties: ["width", "height", "lineHeight"],
      reason:
        "Not visible. Nuxt UI's Progress has no label, so the example puts it in a FormField, whose label fills the row and has a tighter line height. The text is in the same place.",
    },
    {
      parts: ["indicator"],
      properties: ["x", "width", "count"],
      reason:
        "shadcn/ui sets the width of the bar, Nuxt UI slides a full-width bar out of its track with an inline transform, so the part outside the track is hidden but still measured.",
    },
  ],
});
