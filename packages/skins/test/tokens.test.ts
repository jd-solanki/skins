import { readFileSync } from "node:fs";

import { expect, test } from "vite-plus/test";

function readTokens(path: string) {
  const css = readFileSync(new URL(path, import.meta.url), "utf8").replaceAll(
    /\/\*[\s\S]*?\*\//g,
    "",
  );
  const blocks = [...css.matchAll(/(:root|\.dark)[^{}]*\{([^{}]*)\}/g)].map(([, , body]) =>
    Object.fromEntries(
      [...body!.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value]),
    ),
  );
  return blocks.filter((tokens) => "--background" in tokens);
}

test("the light and dark tokens are the ones shadcn/create generated", () => {
  const reference = readTokens("../../../apps/shadcn/src/index.css");
  expect(reference).toHaveLength(2);
  expect(readTokens("../shadcn/tokens.css")).toEqual(reference);
});
