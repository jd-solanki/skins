import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    // The skills CLI hashes every installed skill, so formatting one marks it as edited.
    // `vp run sync-nuxt-ui` owns what it copies from Nuxt UI.
    // The parity results are a record, kept as they were measured.
    ignorePatterns: [
      "skills/**",
      ".agents/**",
      ".claude/**",
      "skills-lock.json",
      "docs/parity-results.md",
      "apps/nuxt-ui/app/docs/**",
      "apps/nuxt-ui/app/templates/**",
      "apps/nuxt-ui/app/layouts/*/**",
      "apps/nuxt-ui/app/pages/blocks/*/**",
      "apps/nuxt-ui/server/api/*.json.get.ts",
      "apps/nuxt-ui/server/api/templates/**",
    ],
  },
  lint: {
    ignorePatterns: [
      ".agents/**",
      ".claude/**",
      "apps/nuxt-ui/app/docs/**",
      "apps/nuxt-ui/app/templates/**",
      "apps/nuxt-ui/app/layouts/*/**",
      "apps/nuxt-ui/app/pages/blocks/*/**",
      "apps/nuxt-ui/app/pages/docs/components/**",
      "apps/nuxt-ui/server/api/*.json.get.ts",
      "apps/nuxt-ui/server/api/templates/**",
    ],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  run: {
    cache: true,
  },
});
