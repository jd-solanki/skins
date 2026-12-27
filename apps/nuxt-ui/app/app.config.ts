export default defineAppConfig({
  // The examples of the toaster change these.
  toaster: { position: "bottom-right" as const, duration: 5000, max: 5, expand: true },
  ui: {
    badge: {
      // Skins add these two. Nuxt UI as shipped does not have them, so it draws a plain label.
      variants: { variant: { ghost: "", link: "" } },
    },
  },
});
