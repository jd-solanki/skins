import { readFileSync } from "node:fs";

import { expect, test } from "vite-plus/test";

function readTokens(path: string, selector: string) {
  const css = readFileSync(new URL(path, import.meta.url), "utf8");
  const start = css.search(new RegExp(`^${selector}[^{}]*\\{`, "m"));
  const block = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
  return Object.fromEntries(
    [...block.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value]),
  );
}

test.each([":root", ".dark"])("the %s tokens are the ones shadcn/create generated", (selector) => {
  const reference = readTokens("../../../apps/shadcn/src/index.css", selector);
  expect(Object.keys(reference).length).toBeGreaterThan(20);
  expect(readTokens("../shadcn/tokens.css", selector)).toEqual(reference);
});
