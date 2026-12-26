import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    // The skills CLI hashes every installed skill, so formatting one marks it as edited.
    ignorePatterns: ["skills/**", ".agents/**", ".claude/**", "skills-lock.json"],
  },
  lint: {
    ignorePatterns: [".agents/**", ".claude/**"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  run: {
    cache: true,
  },
});
