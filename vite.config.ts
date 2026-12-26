import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    // The skills CLI hashes every installed skill, so formatting one marks it as edited.
    // The shadcn CLI owns the reference app's components, and the parity tool its results and report.
    ignorePatterns: [
      "skills/**",
      ".agents/**",
      ".claude/**",
      "skills-lock.json",
      "apps/shadcn/src/components/ui/**",
      "tools/parity/results/**",
      "docs/parity-results.md",
    ],
  },
  lint: {
    ignorePatterns: [".agents/**", ".claude/**", "apps/shadcn/src/components/ui/**"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  run: {
    cache: true,
  },
});
