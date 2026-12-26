import { defineParity, type StateContext } from "../src/spec.ts";

const bars = [
  "Demo",
  "Your First Chart",
  "Add a Grid",
  "Add an Axis",
  "Add Tooltip",
  "Add Legend",
  "Y Axis",
  "Legend On Top",
];
const hoverable = ["Demo", "Add Tooltip", "Add Legend", "Y Axis", "Line", "Stacked Area"];
const charts = { reference: ".recharts-wrapper > svg", skinned: "svg.ts-chart" };
const tooltip = {
  reference: ".recharts-tooltip-wrapper > div",
  skinned: '[data-slot="content"]',
};

async function hoverChart({ app, page, example }: StateContext) {
  const box = (await example.locator(charts[app]).boundingBox())!;
  // Over the third month in both apps.
  await page.mouse.move(box.x + box.width * 0.47, box.y + box.height / 2, { steps: 3 });
  await page.locator(tooltip[app]).waitFor();
}

async function hoverSlice({ app, page, example }: StateContext) {
  const box = (await example.locator(charts[app]).boundingBox())!;
  // The rings have different sizes and start at different angles. The first slice of both
  // covers the direction halfway between up and right.
  const offset = { reference: 76, skinned: 105 }[app] * Math.SQRT1_2;
  await page.mouse.move(box.x + box.width / 2 + offset, box.y + box.height / 2 - offset, {
    steps: 3,
  });
  await page.locator(tooltip[app]).waitFor();
}

async function focusByKeyboard({ page, example, app }: StateContext) {
  await page.keyboard.press("Shift");
  await example.locator(charts[app]).focus();
}

export default defineParity({
  slug: "chart",
  parts: {
    card: {
      reference: '[data-slot="card"]',
      skinned: '[data-slot="root"]:has([data-slot="body"])',
    },
    cardHeader: { reference: '[data-slot="card-header"]', skinned: '[data-slot="header"]' },
    cardBody: { reference: '[data-slot="card-content"]', skinned: '[data-slot="body"]' },
    cardText: {
      reference: '[data-slot="card-title"], [data-slot="card-description"]',
      skinned: '[data-slot="header"] > :first-child > div',
    },
    device: { reference: "[data-example] button", skinned: "[data-example] button" },
    container: {
      reference: '[data-slot="chart"]',
      skinned: '[data-slot="root"]:not(:has([data-slot="body"]))',
    },
    surface: charts,
    xTick: {
      reference: ".recharts-xAxis-tick-labels text",
      skinned: 'text[data-ts-key^="x-tick-label"]',
    },
    yTick: {
      reference: ".recharts-yAxis-tick-labels text",
      skinned: 'text[data-ts-key^="y-tick-label"]',
    },
    legend: {
      reference: ".recharts-legend-wrapper > div",
      skinned: '[data-ts-key="legend"]',
    },
    legendLabel: {
      reference: ".recharts-legend-wrapper > div > div",
      skinned: '[data-ts-key="legend"] text',
    },
    legendSwatch: {
      reference: ".recharts-legend-wrapper > div > div > div",
      skinned: '[data-ts-key="legend"] circle',
    },
    gridLine: {
      reference: ".recharts-cartesian-grid-horizontal line",
      skinned: '[data-ts-key="grid"] line',
    },
    tooltip,
    tooltipTitle: {
      reference: ".recharts-tooltip-wrapper > div > .font-medium",
      skinned: '[data-slot="tooltipTitle"]',
    },
    tooltipRow: {
      reference: ".recharts-tooltip-wrapper > div > .grid > div",
      skinned: '[data-slot="tooltipRow"]',
    },
    tooltipIndicator: {
      reference: ".recharts-tooltip-wrapper > div > .grid > div > .shrink-0",
      skinned: '[data-slot="tooltipIndicator"]',
    },
    tooltipLabel: {
      reference: ".recharts-tooltip-wrapper span.text-muted-foreground",
      skinned: '[data-slot="tooltipLabel"]',
    },
    tooltipValue: {
      reference: ".recharts-tooltip-wrapper span.font-mono",
      skinned: '[data-slot="tooltipValue"]',
    },
  },
  states: [
    { name: "hover", examples: hoverable, enter: hoverChart },
    { name: "hover", examples: ["Donut"], enter: hoverSlice },
    { name: "focus", examples: ["Add Tooltip", "Line"], enter: focusByKeyboard },
    {
      name: "mobile chosen",
      examples: ["Demo"],
      enter: async ({ page, example }) => {
        await example.getByRole("button", { name: "Mobile" }).click();
        await page.mouse.move(0, 0);
      },
    },
  ],
  gaps: [
    {
      examples: ["Demo"],
      parts: ["card", "cardBody"],
      properties: ["textX", "textY", "textWidth", "textHeight"],
      reason:
        "The boxes match. The text inside them is the axis and tooltip text of the gaps below.",
    },
    {
      examples: ["Demo"],
      parts: ["xTick"],
      properties: ["count"],
      reason:
        "A script leaves out the days that do not fit. The docs ask recharts for 32px between two labels, TanStack Charts packs them closer, and Nuxt UI's Chart has no prop for it.",
    },
    {
      examples: ["Demo", "Add Tooltip", "Add Legend"],
      parts: ["tooltipTitle"],
      properties: ["textWidth"],
      reason:
        "The docs format a label twice: short on the axis (Jan) and long in the tooltip (January). Nuxt UI's Chart shows the text of the data in both places, and formats only values.",
    },
    {
      parts: ["container"],
      properties: ["textX", "textY", "textWidth", "textHeight"],
      reason:
        "The box itself matches. The text inside it is the axis, legend and tooltip text of the gaps below.",
    },
    {
      parts: ["xTick"],
      properties: ["x", "y", "textX", "textY"],
      reason:
        "A script places the plot. recharts keeps a 5px margin and 30px for the axis, TanStack Charts measures the labels and leaves 4px. Only a hand-written `definition` can set other margins. The colour differs too, which the tool cannot read from SVG text: shadcn/ui asks for muted-foreground, but its selector misses the class names of recharts 3.8, so recharts' own #666 shows. The skin uses the colour shadcn/ui asks for.",
    },
    {
      examples: ["Y Axis"],
      parts: ["yTick"],
      properties: ["x", "y", "width", "textX", "textY", "textWidth"],
      reason:
        "recharts picks the steps 0, 80, 160 to 320 for this data and TanStack Charts 0, 100, 200 to 400. The labels are different numbers in different places, and Nuxt UI's Chart has no prop for the steps.",
    },
    {
      parts: ["legend", "legendLabel", "legendSwatch"],
      properties: ["x", "y", "textX", "textY"],
      reason:
        "A script places the legend, by default above the plot where shadcn/ui's is below. It also spaces the entries for its own 11px text before the skin sets 12px. Only a hand-written `definition` can move it.",
    },
    {
      parts: ["legend", "legendLabel"],
      properties: ["width", "height", "textWidth"],
      reason:
        "The boxes are not the same thing. shadcn/ui's legend is HTML: a row as wide as the plot with padding, and labels that contain their swatch. Nuxt UI's is SVG text next to a circle.",
    },
    {
      parts: ["legendSwatch"],
      properties: [
        "width",
        "height",
        "background",
        "radius-top-left",
        "radius-top-right",
        "radius-bottom-right",
        "radius-bottom-left",
      ],
      reason:
        "Not visible. The skin cuts the same 8px rounded square out of a 12px SVG circle, which has a fill and a clip path where shadcn/ui's div has a background and a radius.",
    },
    {
      states: ["hover", "focus"],
      parts: [
        "tooltip",
        "tooltipTitle",
        "tooltipRow",
        "tooltipIndicator",
        "tooltipLabel",
        "tooltipValue",
      ],
      properties: ["x", "y", "textX", "textY"],
      reason:
        "recharts puts the tooltip beside the pointer or the category. Nuxt UI centres it above the nearest data point, whose place on the screen its plot decides.",
    },
    {
      states: ["focus"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "shadcn/ui turns off the outline of a focused chart and shows only the tooltip. The skin keeps Nuxt UI's focus ring, in shadcn/ui's ring colour, so keyboard users can see where they are.",
    },
    {
      examples: ["Line", "Stacked Area"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "A script draws the curves on a scale with other steps and another height. On hover, shadcn/ui puts a dot on every line and Nuxt UI only on the nearest one.",
    },
    {
      examples: bars,
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "A script draws the bars. shadcn/ui's have four round corners, a 4px gap in a group and a grey band behind the hovered group. Nuxt UI's have two round corners, other widths and heights, and no band.",
    },
    {
      examples: ["Donut"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "A script draws the ring. recharts fills 80% of the box and starts at the right, counterclockwise. Nuxt UI fills the whole box and starts at the top, clockwise, and its `thickness` prop only moves the inner edge.",
    },
  ],
});
