import type { ChatMessage } from "./conversations";

/** Opens on the finished transcript. Stands in for the AI SDK's chat, without a network. */
export function useScriptedChat(script: readonly ChatMessage[]) {
  const count = ref(script.length);
  const status = ref<"ready" | "submitted">("ready");
  let reply: ReturnType<typeof setTimeout> | undefined;
  onScopeDispose(() => clearTimeout(reply));

  return {
    messages: computed(() => script.slice(0, count.value)),
    next: computed(() => script[count.value]),
    status,
    send() {
      if (status.value === "submitted") return;
      count.value++;
      status.value = "submitted";
      reply = setTimeout(() => {
        count.value++;
        status.value = "ready";
      }, 600);
    },
    reset(length = 0) {
      clearTimeout(reply);
      count.value = length;
      status.value = "ready";
    },
  };
}
