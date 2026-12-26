import { writeFile } from "node:fs/promises";

import { catalog, findEntry, notCompared, shadcnOnly } from "@skins/catalog";

import { type ComponentResult, type ModeResult, readResult } from "./results.ts";

const reportFile = new URL("../../../docs/parity-results.md", import.meta.url);

export async function writeReport() {
  const results = await Promise.all(
    catalog.map(({ slug }) => readResult(slug).catch(() => undefined)),
  );
  await writeFile(reportFile, renderReport(results.filter((result) => result !== undefined)));
}

export function renderReport(results: readonly ComponentResult[]): string {
  return `${[
    "# Parity results",
    "Written by the parity tool from `tools/parity/results`. Run `vp run parity` to measure again. What the numbers mean for the experiment is in [`how-easy.md`](./how-easy.md).",
    "- **Check**: one look of one element in one state, such as its background while hovered in dark mode.\n- **State**: one example in one interaction state and colour mode. It matches when every check and every pixel does.\n- **Nuxt UI as shipped**, **App config only** and **Whole skin** are the same pages, built three times.",
    renderSummary(results),
    "Animations, screen sizes other than 1024 × 768 and browsers other than Chromium are not measured.",
    "## Per component",
    ...results.map(renderComponent),
    "## Not compared",
    "Both libraries have these, but there is no component page for them yet:",
    notCompared.map(({ shadcn, nuxt }) => `- ${shadcn} (${nuxt.join(", ")})`).join("\n") || "None.",
    "Only shadcn/ui has these:",
    shadcnOnly.map(({ name, reason }) => `- ${name}: ${reason}`).join("\n"),
  ].join("\n\n")}\n`;
}

function renderSummary(results: readonly ComponentResult[]) {
  const rows = results.map(({ slug, examples, modes, beyondAppConfig, remaining }) => [
    `[${findEntry(slug).shadcn}](#${slug})`,
    checkShare(modes.stock),
    checkShare(modes.config),
    checkShare(modes.skin),
    `${modes.skin.matchingStates} of ${modes.skin.states}`,
    `${modes.skin.examplesAtParity.length} of ${examples.compared.length}`,
    beyondAppConfig.length > 0 ? "Yes" : "No",
    String(gapReasons(remaining).length),
  ]);
  const header = [
    "Component",
    "Checks: Nuxt UI as shipped",
    "Checks: app config only",
    "Checks: whole skin",
    "Matching states",
    "Examples at parity",
    "Own CSS rules",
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

function renderComponent({
  slug,
  examples,
  modes,
  beyondAppConfig,
  remaining,
}: ComponentResult): string {
  const { shadcn, nuxt } = findEntry(slug);
  const unexplained = remaining.filter(({ gap }) => gap === undefined);
  const list = (title: string, items: readonly string[]) =>
    items.length > 0 ? [`${title}\n\n${items.map((item) => `- ${item}`).join("\n")}`] : [];

  return [
    `### ${shadcn}\n\nNuxt UI: ${nuxt.join(", ")}. Examples: ${examples.compared.join(", ")}.`,
    `With the app config only, these still differ: ${modes.config.differingProperties.join(", ") || "nothing"}.`,
    ...list("Needs its own CSS rules, besides the shared tokens:", beyondAppConfig),
    ...list("Gaps:", gapReasons(remaining)),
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
