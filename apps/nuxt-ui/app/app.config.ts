export default defineAppConfig({
  // Nuxt UI's own defaults, written out because the demos of the toaster read and change them.
  toaster: { position: "bottom-right" as const, duration: 5000, max: 5, expand: true },
  ui: {
    badge: {
      // Skins add these two. Nuxt UI as shipped does not have them, so it draws a plain label.
      variants: { variant: { ghost: "", link: "" } },
    },
  },
});
