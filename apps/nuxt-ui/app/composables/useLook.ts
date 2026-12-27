/** The look the visitor picked. A cookie, so the server already renders the page in it. */
export function useLook() {
  const { query } = useRoute();
  const cookie = useCookie<LookValue>("look", { default: () => "default", maxAge: 31_536_000 });

  // The parity tool names the look in the address, and can leave out the skin's theme CSS.
  const fixedLook = isLook(query.look) ? query.look : undefined;
  const fixedTheme = isLook(query.theme) ? query.theme : undefined;

  const look = computed<LookValue>({
    get: () => fixedLook ?? (isLook(cookie.value) ? cookie.value : "default"),
    set: (value) => (cookie.value = value),
  });
  return { look, theme: computed(() => fixedTheme ?? look.value) };
}
