/** Which ways a scroll area can still scroll, and which user message its top has reached. */
export function useScrollPosition(area: Readonly<Ref<HTMLElement | null | undefined>>) {
  const canScrollUp = ref(false);
  const canScrollDown = ref(false);
  const currentUserMessage = ref(-1);

  function read() {
    if (!area.value) return;
    const { scrollTop, scrollHeight, clientHeight } = area.value;
    const threshold = 8;
    canScrollUp.value = scrollTop > threshold;
    canScrollDown.value = scrollHeight - scrollTop - clientHeight > threshold;

    // Low enough for a jump to a message to count as reaching it.
    const line = area.value.getBoundingClientRect().top + 76;
    currentUserMessage.value = [...area.value.querySelectorAll('[data-role="user"]')].findLastIndex(
      (message) => message.getBoundingClientRect().top <= line,
    );
  }

  watch(
    area,
    (element, _, onCleanup) => {
      if (!element) return;
      element.addEventListener("scroll", read, { passive: true });
      onCleanup(() => element.removeEventListener("scroll", read));
      read();
    },
    { flush: "post", immediate: true },
  );
  return { canScrollUp, canScrollDown, currentUserMessage };
}
