import { existsSync, readdirSync, readFileSync } from "node:fs";

import { catalog } from "@skins/catalog";
import { describe, expect, test } from "vite-plus/test";

const workspace = new URL("../../../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, workspace), "utf8");

describe.each(catalog.map(({ slug }) => slug))("%s", (slug) => {
  const referencePage = `apps/shadcn/src/pages/components/${slug}.tsx`;
  const skinnedPage = `apps/nuxt-ui/app/pages/components/${slug}.vue`;

  test("has a component page in both apps, a parity spec and a result", () => {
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
      [...read(path).matchAll(/<Example\s+name="([^"]+)"/g)].map(([, name]) => name);
    expect(exampleNames(referencePage)).not.toEqual([]);
    expect(exampleNames(skinnedPage)).toEqual(exampleNames(referencePage));
  });
});

test("every component page is in the catalog", () => {
  const slugs = catalog.map(({ slug }) => slug).sort();
  const pages = (folder: string) =>
    readdirSync(new URL(folder, workspace)).map((file) => file.replace(/\.\w+$/, ""));
  for (const folder of ["apps/shadcn/src/pages/components/", "apps/nuxt-ui/app/pages/components/"])
    expect(slugs).toEqual(expect.arrayContaining(pages(folder)));
});
