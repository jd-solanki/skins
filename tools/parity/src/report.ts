import { writeFile } from "node:fs/promises";

import { blocks, catalog, shadcnOnly } from "@skins/catalog";

import { type ComponentResult, type ModeResult, readResult } from "./results.ts";

const reportFile = new URL("../../../docs/parity-results.md", import.meta.url);

export async function writeReport() {
  const slugs = [...catalog, ...blocks].map(({ slug }) => slug);
  const results = await Promise.all(slugs.map((slug) => readResult(slug).catch(() => undefined)));
  await writeFile(reportFile, renderReport(results.filter((result) => result !== undefined)));
}

export function renderReport(results: readonly ComponentResult[]): string {
  const isBlock = ({ slug }: ComponentResult) => blocks.some((block) => block.slug === slug);
  const componentResults = results.filter((result) => !isBlock(result));
  const blockResults = results.filter(isBlock);
  return `${[
    "# Parity results",
    "Written by the parity tool from `tools/parity/results`. Run `vp run parity` to measure again. What the numbers mean for the experiment is in [`how-easy.md`](./how-easy.md).",
    "- **Check**: one look of one element in one state, such as its background while hovered in dark mode.\n- **State**: one example in one interaction state and colour mode. It matches when every check and every pixel does.\n- **Nuxt UI as shipped**, **App config only** and **Whole skin** are the same pages, built three times.",
    "## Components",
    renderSummary("Component", componentResults),
    "## Blocks",
    renderSummary("Block", blockResults),
    "## What is not measured",
    "- Animations, phone sizes, and browsers other than Chromium.\n- Photos: a flat colour stands in for every remote image.\n- In a state with a gap, further pixel differences count as part of that gap.\n- Inside an icon, up to 8 pixels may differ: Nuxt UI draws icons as masks, shadcn/ui as SVG.",
    "## Per component",
    ...componentResults.map(renderDetails),
    "## Per block",
    ...blockResults.map(renderDetails),
    "## Only in shadcn/ui",
    shadcnOnly.map(({ name, reason }) => `- ${name}: ${reason}`).join("\n"),
  ].join("\n\n")}\n`;
}

function titleOf(slug: string) {
  return catalog.find((entry) => entry.slug === slug)?.shadcn ?? slug;
}

function renderSummary(kind: string, results: readonly ComponentResult[]) {
  const rows = results.map(({ slug, examples, modes, beyondAppConfig, remaining }) => [
    `[${titleOf(slug)}](#${slug})`,
    checkShare(modes.stock),
    checkShare(modes.config),
    checkShare(modes.skin),
    `${modes.skin.matchingStates} of ${modes.skin.states}`,
    `${modes.skin.examplesAtParity.length} of ${examples.compared.length}`,
    beyondAppConfig.length > 0 ? "Yes" : "No",
    String(gapReasons(remaining).length),
  ]);
  const header = [
    kind,
    "Checks: Nuxt UI as shipped",
    "Checks: app config only",
    "Checks: whole skin",
    "Matching states",
    "Examples at parity",
    "Needs more than tokens",
    "Gaps",
  ];
  return [header, header.map(() => "---"), ...rows]
    .map((cells) => `| ${cells.join(" | ")} |`)
    .join("\n");
}

/** Rounded down, so 100% always means every check. */
function checkShare({ checks, matchingChecks }: ModeResult) {
  return `${Math.floor((matchingChecks / checks) * 100)}%`;
}

function gapReasons(remaining: ComponentResult["remaining"]) {
  const pixelsOnly = "The pixels of the gaps above.";
  return [...new Set(remaining.flatMap(({ gap }) => (gap && gap !== pixelsOnly ? [gap] : [])))];
}

function renderDetails({
  slug,
  examples,
  modes,
  beyondAppConfig,
  pixelsOnly,
  remaining,
}: ComponentResult): string {
  const entry = catalog.find((candidate) => candidate.slug === slug);
  const unexplained = remaining.filter(({ gap }) => gap === undefined);
  const list = (title: string, items: readonly string[]) =>
    items.length > 0 ? [`${title}\n\n${items.map((item) => `- ${item}`).join("\n")}`] : [];

  return [
    `### ${titleOf(slug)}`,
    ...(entry
      ? [`Nuxt UI: ${entry.nuxt.join(", ")}. Examples: ${examples.compared.join(", ")}.`]
      : []),
    `With the app config only, these still differ: ${modes.config.differingProperties.join(", ") || "nothing"}.`,
    ...list("Needs more than the app config and the shared tokens:", beyondAppConfig),
    ...list("Gaps:", gapReasons(remaining)),
    ...list("Compared by screenshot only:", pixelsOnly),
    ...list(
      "Differences without an explanation:",
      unexplained.map(({ part, property }) => `${part} ${property}`),
    ),
    ...list(
      "No counterpart:",
      Object.entries(examples.noCounterpart).map(([name, reason]) => `${name}: ${reason}`),
    ),
  ].join("\n\n");
}
