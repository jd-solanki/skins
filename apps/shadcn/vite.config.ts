import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Pages load lazily. Without their imports up front, the first visit to one finds a new package,
  // and the page runs with two copies of React until the server reloads it.
  optimizeDeps: { entries: ["index.html", "src/**/*.tsx"] },
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
    },
  },
});
