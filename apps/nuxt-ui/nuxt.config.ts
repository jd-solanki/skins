type SkinMode = "stock" | "config" | "skin";

// The parity tool builds the app three times to separate what the app config closes from
// what the theme CSS closes. `skin` is how a real app wears the skin.
const measuredMode = process.env.SKIN_MODE as SkinMode | undefined;
const mode = measuredMode ?? "skin";

export default defineNuxtConfig({
  extends: mode === "stock" ? [] : ["@jd-solanki/skins/shadcn"],
  modules: ["@nuxt/ui"],
  css: [mode === "skin" ? "~/assets/css/main.css" : `~/assets/css/measure/${mode}.css`],
  // Icons inside a closed menu would otherwise load only once it opens.
  icon: { clientBundle: { scan: true } },
  // Apart from the dev server's folder, so a measurement can run next to it.
  ...(measuredMode && {
    buildDir: `node_modules/.cache/parity/${measuredMode}`,
    nitro: { output: { dir: `.output/${measuredMode}` } },
  }),
  // Found up front, so the first visit to the date picker page does not reload it.
  vite: { optimizeDeps: { include: ["chrono-node", "date-fns"] } },
  compatibilityDate: "2026-12-26",
  telemetry: false,
});
