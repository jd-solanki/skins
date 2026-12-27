export default defineNuxtConfig({
  modules: ["@nuxt/ui"],
  css: ["~/assets/css/main.css"],
  // Icons inside a closed menu would otherwise load only once it opens.
  icon: { clientBundle: { scan: true } },
  // The parity tool builds apart from the dev server's folder, so it can run next to it.
  ...(process.env.PARITY && {
    buildDir: "node_modules/.cache/parity",
    nitro: { output: { dir: ".output/parity" } },
  }),
  // Found up front, so the first visit to the date picker page does not reload it.
  vite: { optimizeDeps: { include: ["chrono-node", "date-fns"] } },
  compatibilityDate: "2026-12-26",
  telemetry: false,
});
