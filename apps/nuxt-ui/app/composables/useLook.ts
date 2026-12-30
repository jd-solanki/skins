/** The look the visitor picked. A cookie, so the server already renders the page in it. */
export function useLook() {
  const cookie = useCookie<LookValue>("look", { default: () => "default", maxAge: 31_536_000 });

  return computed<LookValue>({
    get: () => (isLook(cookie.value) ? cookie.value : "default"),
    set: (value) => (cookie.value = value),
  });
}
