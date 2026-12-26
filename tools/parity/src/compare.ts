import type { Snapshot } from "./snapshot.ts";
import type { Gap } from "./spec.ts";

export interface Difference {
  example: string;
  /** Light or dark, then the interaction state: `light hover root 0`. */
  state: string;
  part: string;
  property: string;
  reference: string | number | undefined;
  skinned: string | number | undefined;
}

export type Comparison = Pick<Difference, "part" | "property" | "reference" | "skinned">;

/** Layout rounds to device pixels, so a smaller shift cannot be seen. */
const PIXEL_TOLERANCE = 0.5;
/** Opacity runs from 0 to 1, where half a pixel would hide any difference. */
const OPACITY_TOLERANCE = 0.01;
/** Canvas readback rounds each channel. */
const CHANNEL_TOLERANCE = 1;

export function compareSnapshots(
  reference: Snapshot,
  skinned: Snapshot,
): { checks: number; differences: Comparison[] } {
  let checks = 0;
  const differences: Comparison[] = [];
  const check = (comparison: Comparison) => {
    checks++;
    if (!isSameValue(comparison)) differences.push(comparison);
  };

  for (const [part, referenceLooks] of Object.entries(reference)) {
    const skinnedLooks = skinned[part] ?? [];
    const count = { reference: referenceLooks.length, skinned: skinnedLooks.length };
    check({ part, property: "count", ...count });
    if (count.reference !== count.skinned) continue;

    for (const [index, look] of referenceLooks.entries()) {
      const skinnedLook = skinnedLooks[index]!;
      for (const property of new Set([...Object.keys(look), ...Object.keys(skinnedLook)])) {
        check({ part, property, reference: look[property], skinned: skinnedLook[property] });
      }
    }
  }
  return { checks, differences };
}

function isSameValue({ property, reference, skinned }: Comparison) {
  if (reference === skinned) return true;
  if (typeof reference === "number" && typeof skinned === "number") {
    const tolerance = property === "opacity" ? OPACITY_TOLERANCE : PIXEL_TOLERANCE;
    return Math.abs(reference - skinned) <= tolerance;
  }
  if (typeof reference === "string" && typeof skinned === "string") {
    return isSameColorText(reference, skinned);
  }
  return false;
}

/** Resolved colours are bracketed. Everything around them has to match exactly. */
function isSameColorText(reference: string, skinned: string) {
  const colors = /\[[^\]]+\]/g;
  if (reference.replace(colors, "[]") !== skinned.replace(colors, "[]")) return false;
  const channels = (text: string) =>
    (text.match(colors) ?? []).flatMap((color) => color.match(/\d+/g)!.map(Number));
  const skinnedChannels = channels(skinned);
  return channels(reference).every(
    (channel, index) => Math.abs(channel - skinnedChannels[index]!) <= CHANNEL_TOLERANCE,
  );
}

export function findGap(gaps: readonly Gap[], difference: Difference): Gap | undefined {
  const matches = (accepted: readonly string[] | undefined, value: string) =>
    accepted === undefined || accepted.includes(value);
  return gaps.find(
    (gap) =>
      matches(gap.examples, difference.example) &&
      matches(gap.parts, difference.part) &&
      matches(gap.properties, difference.property) &&
      (gap.states === undefined ||
        gap.states.some((state) => difference.state.split(" ").includes(state))),
  );
}
