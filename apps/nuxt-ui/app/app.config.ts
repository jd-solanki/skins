export default defineAppConfig({
  ui: {
    badge: {
      // Skins add these two. Nuxt UI as shipped does not have them, so it draws a plain label.
      variants: { variant: { ghost: "", link: "" } },
    },
  },
});
