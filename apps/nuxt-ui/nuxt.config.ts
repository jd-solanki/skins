export default defineNuxtConfig({
  modules: ["@nuxt/ui", "@vueuse/nuxt", "motion-v/nuxt"],
  // Registers the content components without the module they are made for.
  ui: { content: true },
  components: [
    // The docs' examples find these by name.
    { path: "~/docs/components", pathPrefix: false },
    { path: "~/docs/examples", pathPrefix: false },
    // The Markdown of a template finds these by name.
    { path: "~/templates/saas/components/content", pathPrefix: false, global: true },
    ...["dashboard", "saas", "landing", "portfolio", "changelog"].map((name) => ({
      path: `~/templates/${name}/components`,
      prefix: name,
    })),
    "~/components",
  ],
  css: ["~/assets/css/main.css"],
  // Icons inside a closed menu would otherwise load only once it opens.
  icon: { clientBundle: { scan: true } },
  // The parity tool builds apart from the dev server's folder, so it can run next to it.
  ...(process.env.PARITY && {
    buildDir: "node_modules/.cache/parity",
    nitro: { output: { dir: ".output/parity" } },
  }),
  // Found up front, so the first visit to a page that needs one does not reload it.
  vite: {
    optimizeDeps: {
      include: [
        "@ai-sdk/vue",
        "@comark/vue",
        "@comark/vue/plugins/emoji",
        "@comark/vue/plugins/security",
        "@comark/vue/plugins/shiki",
        "@internationalized/date",
        "@regle/core",
        "@regle/rules",
        "@tanstack/charts",
        "@tanstack/charts/scales/linear",
        "@tanstack/charts/scales/point",
        "@tanstack/table-core",
        "@tanstack/vue-table",
        "@tiptap/core",
        "@tiptap/extension-emoji",
        "@tiptap/extension-text-align",
        "@tiptap/pm/state",
        "@tiptap/pm/view",
        "@tiptap/vue-3",
        "@vueuse/integrations/useSortable",
        "ai",
        "chrono-node",
        "date-fns",
        "joi",
        "maska/vue",
        "motion-v",
        "scule",
        "superstruct",
        "tiptap-extension-code-block-shiki",
        "ufo",
        "valibot",
        "yup",
        "zod",
      ],
    },
  },
  compatibilityDate: "2026-12-26",
  telemetry: false,
});
