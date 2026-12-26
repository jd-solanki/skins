import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { type Difference, findGap } from "./compare.ts";
import type { ExampleList } from "./measure.ts";
import type { SkinMode } from "./servers.ts";
import type { ParitySpec } from "./spec.ts";

export interface RemainingDifference {
  part: string;
  property: string;
  examples: string[];
  states: string[];
  /** The first occurrence, to show what kind of difference it is. */
  sample: Pick<Difference, "reference" | "skinned">;
  /** Absent when no gap in the spec explains the difference. */
  gap?: string;
}

export interface ModeResult {
  /** How many example and state pairs were captured, and how many of them look the same. */
  states: number;
  matchingStates: number;
  /** How many single looks were compared, such as one colour of one element in one state. */
  checks: number;
  matchingChecks: number;
  examplesAtParity: string[];
  /** Names of every property that differs somewhere. */
  differingProperties: string[];
}

export interface ComponentResult {
  slug: ParitySpec["slug"];
  examples: ExampleList;
  modes: Record<SkinMode, ModeResult>;
  beyondAppConfig: readonly string[];
  /** Looks only the screenshots compare, and why. */
  pixelsOnly: readonly string[];
  remaining: RemainingDifference[];
}

export function summarizeMode(
  examples: readonly string[],
  states: number,
  { checks, differences }: { checks: number; differences: readonly Difference[] },
): ModeResult {
  const differingStates = new Set(differences.map(({ example, state }) => `${example}|${state}`));
  const differingExamples = new Set(differences.map(({ example }) => example));
  return {
    states,
    matchingStates: states - differingStates.size,
    checks,
    matchingChecks:
      checks - differences.filter(({ part }) => part !== "screenshot" && part !== "example").length,
    examplesAtParity: examples.filter((example) => !differingExamples.has(example)),
    differingProperties: [...new Set(differences.map(({ property }) => property))].sort(),
  };
}

/** Merges the same difference across examples and states, and names the gap that explains it. */
export function groupDifferences(
  spec: ParitySpec,
  differences: readonly Difference[],
): RemainingDifference[] {
  const explainedStates = new Set(
    differences
      .filter(({ part }) => part !== "screenshot")
      .filter((difference) => findGap(spec.gaps ?? [], difference))
      .map(({ example, state }) => `${example}|${state}`),
  );
  const groups = new Map<string, RemainingDifference>();

  for (const difference of differences) {
    const { example, state, part, property, reference, skinned } = difference;
    const gap =
      findGap(spec.gaps ?? [], difference)?.reason ??
      (part === "screenshot" && explainedStates.has(`${example}|${state}`)
        ? "The pixels of the gaps above."
        : undefined);
    const key = [part, property, gap].join("|");
    const group = groups.get(key) ?? {
      part,
      property,
      examples: [],
      states: [],
      sample: { reference, skinned },
      ...(gap && { gap }),
    };
    if (!group.examples.includes(example)) group.examples.push(example);
    if (!group.states.includes(state)) group.states.push(state);
    groups.set(key, group);
  }
  return [...groups.values()];
}

/** A gap that explains nothing any more would keep telling the reader about a difference. */
export function findStaleGaps(spec: ParitySpec, differences: readonly Difference[]) {
  const used = new Set(differences.map((difference) => findGap(spec.gaps ?? [], difference)));
  return (spec.gaps ?? []).filter((gap) => !used.has(gap)).map(({ reason }) => reason);
}

const resultsFolder = new URL("../results/", import.meta.url);

export async function writeResult(result: ComponentResult) {
  await mkdir(resultsFolder, { recursive: true });
  await writeFile(
    new URL(`${result.slug}.json`, resultsFolder),
    `${JSON.stringify(result, null, 2)}\n`,
  );
}

export async function readResult(slug: ParitySpec["slug"]): Promise<ComponentResult> {
  return JSON.parse(await readFile(new URL(`${slug}.json`, resultsFolder), "utf8"));
}

export const screenshotFolder = fileURLToPath(new URL("../.parity/", import.meta.url));
