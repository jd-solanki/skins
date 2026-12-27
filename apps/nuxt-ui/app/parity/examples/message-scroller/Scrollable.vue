<script setup lang="ts">
import ChatCard from "./ChatCard.vue";
import type { ChatMessage } from "./conversations";
import Transcript from "./Transcript.vue";
import { useScrollPosition } from "./useScrollPosition";

const messages = Array.from({ length: 12 }, (_, index): ChatMessage => {
  const id = `scrollable-${index + 1}`;
  return index % 2 === 0
    ? { id, role: "user", text: `Review scroll checkpoint ${index + 1}.` }
    : {
        id,
        role: "assistant",
        text: `Checkpoint ${index + 1} is synced. The scrollable hook updates as the viewport moves.\n\nWhen the reader is at the first message, the footer should only point them down. Once they move into the middle of the transcript, it should explain that both directions are available.\n\nAt the latest message, the footer should switch again and only point them back up.`,
      };
});

const transcript = useTemplateRef("transcript");
const { canScrollUp, canScrollDown } = useScrollPosition(computed(() => transcript.value?.area));

const status = computed(() => {
  if (canScrollUp.value && canScrollDown.value) return "You can scroll both ways.";
  if (canScrollDown.value) return "You are at the top. You can only scroll down.";
  if (canScrollUp.value) return "You are at the bottom. You can only scroll up.";
  return "All messages fit in the viewport.";
});
</script>

<template>
  <div class="mx-auto flex w-full max-w-sm flex-col gap-4">
    <ChatCard
      title="Scroll Status"
      description="Where the reader can go scroll to based on current scroll position."
      footer-class="justify-center border-t text-center text-sm text-muted"
    >
      <Transcript ref="transcript" opening="start" :messages="messages" :ui="{ list: 'gap-4' }" />
      <template #footer>{{ status }}</template>
    </ChatCard>
    <div class="px-0.5 text-center text-xs text-muted">
      Scroll the transcript to see the footer update.
    </div>
  </div>
</template>
