/** The previews on the blocks page are frames of this app. They follow the page around them. */
export default defineNuxtPlugin(() => {
  const colorMode = useColorMode();
  window.addEventListener("storage", ({ key, newValue }) => {
    if (key === "nuxt-color-mode" && newValue) colorMode.preference = newValue;
  });
});
