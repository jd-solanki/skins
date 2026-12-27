import { existsSync, readdirSync, readFileSync } from "node:fs";

import { blocks, catalog, docsExamples } from "@skins/catalog";
import { describe, expect, test } from "vite-plus/test";

import { renderReport } from "../src/report.ts";
import { readResult } from "../src/results.ts";

const workspace = new URL("../../../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, workspace), "utf8");

describe.each(catalog.map(({ slug }) => slug))("%s", (slug) => {
  const referencePage = `apps/shadcn/src/pages/components/${slug}.tsx`;
  const skinnedPage = `apps/nuxt-ui/app/pages/parity/components/${slug}.vue`;

  test("has a parity page in both apps, a parity spec and a result", () => {
    const files = [
      referencePage,
      skinnedPage,
      `tools/parity/specs/${slug}.ts`,
      `tools/parity/results/${slug}.json`,
    ];
    expect(files.filter((file) => !existsSync(new URL(file, workspace)))).toEqual([]);
  });

  test("shows the same examples in the same order", () => {
    const exampleNames = (path: string) =>
      [...read(path).matchAll(/<(?:Parity)?Example\s+name="([^"]+)"/g)].map(([, name]) => name);
    expect(exampleNames(referencePage)).not.toEqual([]);
    expect(exampleNames(skinnedPage)).toEqual(exampleNames(referencePage));
  });

  test("starts with the examples of the shadcn/ui docs, in their order", () => {
    const examples = (path: string) =>
      [...read(path).matchAll(/<(?:Parity)?Example\s+name="([^"]+)"(?:\s+docs="([^"]+)")?/g)].map(
        ([, name, id]) => ({ name, id }),
      );
    for (const page of [referencePage, skinnedPage]) {
      const fromDocs = docsExamples[slug];
      expect(examples(page).slice(0, fromDocs.length)).toEqual(fromDocs);
      expect(
        examples(page)
          .slice(fromDocs.length)
          .filter(({ id }) => id),
      ).toEqual([]);
    }
  });
});

test.each(blocks.map(({ slug }) => slug))(
  "%s is in both apps, with a parity spec and a result",
  (slug) => {
    const files = [
      `apps/shadcn/src/blocks/${slug}/page.tsx`,
      `apps/nuxt-ui/app/pages/parity/blocks/${slug}.vue`,
      `tools/parity/specs/${slug}.ts`,
      `tools/parity/results/${slug}.json`,
    ];
    expect(files.filter((file) => !existsSync(new URL(file, workspace)))).toEqual([]);
  },
);

test("every parity page is in the catalog", () => {
  const slugs = catalog.map(({ slug }) => slug).sort();
  const pages = (folder: string) =>
    readdirSync(new URL(folder, workspace)).map((file) => file.replace(/\.\w+$/, ""));
  for (const folder of [
    "apps/shadcn/src/pages/components/",
    "apps/nuxt-ui/app/pages/parity/components/",
  ])
    expect(slugs).toEqual(expect.arrayContaining(pages(folder).filter((page) => page !== "index")));
});

test("the written report shows the latest results", async () => {
  const slugs = [...catalog, ...blocks].map(({ slug }) => slug);
  const results = await Promise.all(slugs.map((slug) => readResult(slug)));
  expect(read("docs/parity-results.md")).toBe(renderReport(results));
});
