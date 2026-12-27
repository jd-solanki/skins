/** `stock`: Nuxt UI as shipped. `config`: the skin's app config. `skin`: that and its theme CSS. */
export const skinModes = ["stock", "config", "skin"] as const;
export type SkinMode = (typeof skinModes)[number];

/** How the address asks the skinned app for a mode. See `useLook` there. */
export const modeQuery: Record<SkinMode, Record<string, string>> = {
  stock: { look: "default" },
  config: { look: "shadcn", theme: "default" },
  skin: { look: "shadcn" },
};
