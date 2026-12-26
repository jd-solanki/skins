/** False on the server and until the page is hydrated. */
export function useMediaQuery(query: string) {
  const matches = ref(false);
  onMounted(() => {
    const media = window.matchMedia(query);
    const update = () => (matches.value = media.matches);
    update();
    media.addEventListener("change", update);
    onScopeDispose(() => media.removeEventListener("change", update));
  });
  return matches;
}
