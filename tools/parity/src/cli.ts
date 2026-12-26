import { readdir, rm } from "node:fs/promises";
import { parseArgs } from "node:util";

import { type Browser, chromium } from "playwright";

import type { Difference } from "./compare.ts";
import { captureApp, compareCaptures, findIdleParts, listExamples } from "./measure.ts";
import { writeReport } from "./report.ts";
import {
  type ComponentResult,
  findStaleGaps,
  groupDifferences,
  type ModeResult,
  type RemainingDifference,
  screenshotFolder,
  summarizeMode,
  writeResult,
} from "./results.ts";
import {
  type AppServer,
  type SkinMode,
  skinModes,
  startReferenceApp,
  startSkinnedApp,
} from "./servers.ts";
import type { ParitySpec } from "./spec.ts";

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    /** Measure only the finished skin. Faster, and leaves the committed results alone. */
    quick: { type: "boolean", default: false },
  },
});

const specs = await loadSpecs(positionals);
const modes: readonly SkinMode[] = options.quick ? ["skin"] : skinModes;

const reference = await startReferenceApp();
// One at a time: the builds share the generated types of the skin layer.
const skinned = new Map<SkinMode, AppServer>();
for (const mode of modes) skinned.set(mode, await startSkinnedApp(mode));

const browser = await chromium.launch();
let unexplained = 0;
try {
  for (const spec of specs) unexplained += await measureComponent(browser, spec);
} finally {
  await browser.close();
  for (const server of [reference, ...skinned.values()]) server.stop();
}

if (!options.quick) await writeReport();

console.log(`\nScreenshots of every difference: ${screenshotFolder}`);
if (unexplained > 0) {
  console.error(`${unexplained} differences without a gap, or gaps without a difference.`);
  process.exitCode = 1;
}
process.exit();

async function loadSpecs(slugs: readonly string[]): Promise<ParitySpec[]> {
  const folder = new URL("../specs/", import.meta.url);
  const available = (await readdir(folder)).map((file) => file.replace(".ts", "")).sort();
  const unknown = slugs.filter((slug) => !available.includes(slug));
  if (unknown.length > 0) throw new Error(`No parity spec for ${unknown.join(", ")}`);
  const wanted = slugs.length > 0 ? slugs : available;
  return Promise.all(
    wanted.map(async (slug) => (await import(new URL(`${slug}.ts`, folder).href)).default),
  );
}

/** Returns how many differences no gap explains, and how many gaps explain nothing. */
async function measureComponent(browser: Browser, spec: ParitySpec): Promise<number> {
  await rm(`${screenshotFolder}${spec.slug}`, { recursive: true, force: true });
  const examples = await listExamples(browser, reference.url, spec.slug);
  const referenceCaptures = await captureApp(
    browser,
    reference.url,
    "reference",
    spec,
    examples.compared,
  );

  const idleParts = findIdleParts(spec, "reference", referenceCaptures);

  const results: Partial<Record<SkinMode, ModeResult>> = {};
  let differences: Difference[] = [];
  for (const [mode, { url }] of skinned) {
    const skinnedExamples = await listExamples(browser, url, spec.slug);
    if (JSON.stringify(skinnedExamples) !== JSON.stringify(examples)) {
      throw new Error(
        `${spec.slug}: the apps list different examples\n${JSON.stringify({ reference: examples, skinned: skinnedExamples }, null, 2)}`,
      );
    }
    const captures = await captureApp(browser, url, "skinned", spec, examples.compared);
    if (mode === "skin") idleParts.push(...findIdleParts(spec, "skinned", captures));
    const comparison = await compareCaptures(spec, mode, referenceCaptures, captures);
    results[mode] = summarizeMode(examples.compared, referenceCaptures.length, comparison);
    differences = comparison.differences;
  }

  if (idleParts.length > 0) throw new Error(`${spec.slug}\n${idleParts.join("\n")}`);

  // The finished skin is measured last, so these are the differences it leaves.
  const remaining = groupDifferences(spec, differences);
  if (!options.quick) {
    await writeResult({
      slug: spec.slug,
      examples,
      modes: results as ComponentResult["modes"],
      beyondAppConfig: spec.beyondAppConfig ?? [],
      pixelsOnly: (spec.pixelsOnly ?? []).map(({ reason }) => reason),
      remaining,
    });
  }
  printResult(spec, results, remaining);
  const staleGaps = findStaleGaps(spec, differences);
  for (const reason of staleGaps) console.log(`  STALE gap, remove it: ${reason}`);
  return remaining.filter(({ gap }) => gap === undefined).length + staleGaps.length;
}

function printResult(
  { slug }: ParitySpec,
  results: Partial<Record<SkinMode, ModeResult>>,
  remaining: readonly RemainingDifference[],
) {
  console.log(`\n${slug}`);
  for (const [mode, { matchingStates, states, matchingChecks, checks }] of Object.entries(
    results,
  )) {
    console.log(
      `  ${mode}: ${matchingStates} of ${states} states and ${matchingChecks} of ${checks} checks match`,
    );
  }
  for (const { part, property, examples, states, sample, gap } of remaining) {
    console.log(
      `  ${gap ? "gap" : "OPEN"} ${part}.${property}: ${sample.reference} -> ${sample.skinned}\n` +
        `      examples: ${examples.join(", ")}\n` +
        `      states: ${states.slice(0, 6).join(", ")}${states.length > 6 ? ` and ${states.length - 6} more` : ""}`,
    );
  }
}
