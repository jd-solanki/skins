import { PNG } from "pngjs";
import { describe, expect, test } from "vite-plus/test";

import { compareSnapshots, type Difference, findGap } from "../src/compare.ts";
import { comparePixels } from "../src/pixels.ts";
import type { ElementLook } from "../src/snapshot.ts";

const differingProperties = (reference: ElementLook, skinned: ElementLook) =>
  compareSnapshots({ root: [reference] }, { root: [skinned] }).differences.map(
    ({ property }) => property,
  );

describe("compareSnapshots", () => {
  test("accepts a shift too small to see and rejects a visible one", () => {
    expect(differingProperties({ x: 10, y: 10 }, { x: 10.4, y: 11 })).toEqual(["y"]);
  });

  test("does not take a faded element for an opaque one", () => {
    expect(differingProperties({ opacity: 0.5 }, { opacity: 1 })).toEqual(["opacity"]);
  });

  test("accepts canvas rounding inside a colour only", () => {
    const border = (width: number, channel: number) =>
      `${width}px solid [${channel} 0 0 / ${channel} 0 0]`;
    expect(differingProperties({ a: border(1, 100) }, { a: border(1, 101) })).toEqual([]);
    expect(differingProperties({ a: border(1, 100) }, { a: border(1, 103) })).toEqual(["a"]);
    expect(differingProperties({ a: border(1, 100) }, { a: border(2, 100) })).toEqual(["a"]);
  });

  test("reports a style only one side has", () => {
    expect(differingProperties({ x: 1 }, { x: 1, color: "[0 0 0 / 0 0 0]" })).toEqual(["color"]);
  });

  test("reports a missing element instead of comparing the wrong pairs", () => {
    const { differences } = compareSnapshots({ item: [{ x: 1 }, { x: 2 }] }, { item: [{ x: 2 }] });
    expect(differences).toEqual([{ part: "item", property: "count", reference: 2, skinned: 1 }]);
  });
});

describe("findGap", () => {
  const difference: Difference = {
    example: "Default",
    state: "dark hover root 0",
    part: "root",
    property: "shadow",
    reference: "none",
    skinned: "x",
  };

  test("needs every field the gap sets to match", () => {
    const matching = { states: ["hover"], parts: ["root"], reason: "matching" };
    const otherPart = { states: ["hover"], parts: ["icon"], reason: "other" };
    expect(findGap([otherPart, matching], difference)?.reason).toBe("matching");
    expect(findGap([otherPart], difference)).toBeUndefined();
  });
});

describe("comparePixels", () => {
  const draw = (shade: (x: number, y: number) => number) => {
    const png = new PNG({ width: 12, height: 12 });
    for (let y = 0; y < 12; y++) {
      for (let x = 0; x < 12; x++) {
        const value = shade(x, y);
        png.data.set([value, value, value, 255], (y * 12 + x) * 4);
      }
    }
    return png;
  };
  const edge = (shade: number) => draw((x) => (x < 5 ? 0 : x === 5 ? shade : 255));

  test("ignores an edge that is antialiased differently", () => {
    expect(comparePixels(edge(90), edge(160)).count).toBe(0);
  });

  test("forgives a few differing pixels inside an icon, not a different icon", () => {
    const blank = draw(() => 255);
    const icon = { left: 0, top: 0, right: 12, bottom: 12 };
    const few = draw((x, y) => (x === 6 && y === 6 ? 0 : 255));
    const many = draw((x) => (x > 6 ? 0 : 255));
    expect(comparePixels(blank, few, []).count).toBeGreaterThan(0);
    expect(comparePixels(blank, few, [icon]).count).toBe(0);
    expect(comparePixels(blank, many, [icon]).count).toBeGreaterThan(0);
  });

  test("counts a flat colour that is slightly off", () => {
    const { count } = comparePixels(
      draw(() => 255),
      draw(() => 245),
    );
    expect(count).toBe(144);
  });

  test("counts a line that only one image has", () => {
    const { count } = comparePixels(
      draw(() => 255),
      draw((x) => (x === 5 ? 200 : 255)),
    );
    expect(count).toBeGreaterThan(0);
  });
});
