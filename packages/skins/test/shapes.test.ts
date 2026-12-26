import { readdirSync } from "node:fs";

import { expect, test } from "vite-plus/test";

type Theme = { variants?: Record<string, Record<string, unknown>> };

const skinFolder = new URL("../shadcn/app/ui/", import.meta.url);
const themeFolder = new URL("../shadcn/.nuxt/ui/", import.meta.url);
const themed = new Set(readdirSync(themeFolder));

// Merging a string into an object, or the other way round, renders the class `[object Object]`.
// The types accept both.
test.each(readdirSync(skinFolder).filter((file) => themed.has(file)))(
  "%s writes each variant in the shape Nuxt UI has it",
  async (file) => {
    const [skin] = Object.values(await import(new URL(file, skinFolder).href)) as Theme[];
    const { default: theme } = (await import(new URL(file, themeFolder).href)) as {
      default: Theme;
    };
    const mismatches = Object.entries(skin?.variants ?? {}).flatMap(([variant, values]) =>
      Object.entries(values)
        .filter(([value, classes]) => {
          const defaults = theme.variants?.[variant]?.[value];
          return defaults !== undefined && typeof defaults !== typeof classes;
        })
        .map(([value]) => `${variant}.${value}`),
    );
    expect(mismatches).toEqual([]);
  },
);
