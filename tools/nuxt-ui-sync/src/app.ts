import { fileURLToPath } from "node:url";

/** The skinned app, which everything here is written into. */
export const app = fileURLToPath(new URL("../../../apps/nuxt-ui/", import.meta.url));

export const generatedNotice = "Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`.";
