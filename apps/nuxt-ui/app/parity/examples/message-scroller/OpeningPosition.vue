<script setup lang="ts">
import ChatCard from "./ChatCard.vue";
import { conversations } from "./conversations";
import Transcript from "./Transcript.vue";

const positions = ["start", "end", "last-anchor"].map((value) => ({ value, label: value }));
const position = ref("last-anchor");
const transcript = useTemplateRef("transcript");

function openAt(value: string) {
  if (value === "start") transcript.value?.area?.scrollTo({ top: 0 });
  else if (value === "end") transcript.value?.scrollToBottom(false);
  else transcript.value?.scrollToMessage("open-3", false);
}
// As in the docs, the thread stays at its end until the reader picks a position.
watch(position, openAt);
</script>

<template>
  <div class="relative flex flex-col gap-4">
    <ChatCard
      title="Opening Position"
      description="Choose where a saved transcript opens."
      footer-class="flex items-center justify-center border-t"
    >
      <Transcript ref="transcript" :messages="conversations.savedThread" :scroll-padding="60" />
      <template #footer>
        <UTabs
          v-model="position"
          :items="positions"
          :content="false"
          class="w-full"
          :ui="{ list: 'w-full' }"
        />
      </template>
    </ChatCard>
    <div class="mx-auto max-w-sm px-0.5 text-center text-xs text-muted">
      Toggle the defaultScrollPosition to see where the transcript starts when you open the thread
    </div>
  </div>
</template>
