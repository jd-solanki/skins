/** The parity tool opens one example at a time with `?example=<name>`. */
export function useIsolatedExample() {
  const route = useRoute();
  return computed(() => {
    const { example } = route.query;
    return typeof example === "string" ? example : null;
  });
}
