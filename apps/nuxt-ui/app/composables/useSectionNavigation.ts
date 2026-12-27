/** The navigation of the section the visitor is in. */
export function useSectionNavigation() {
  const route = useRoute();
  return computed(() => {
    if (route.path.startsWith("/docs/blocks")) return blockNavigation;
    if (route.path.startsWith("/docs/components")) return componentNavigation;
    return undefined;
  });
}
