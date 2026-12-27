<script setup lang="ts">
import ChatCard from "./ChatCard.vue";
import { conversations } from "./conversations";
import { MESSAGE_ANIMATIONS } from "./message-animations";
import Transcript from "./Transcript.vue";

const roles = [
  { value: "user", label: "User", "aria-label": "Anchor user messages" },
  { value: "assistant", label: "Assistant", "aria-label": "Anchor assistant messages" },
];
const anchorRole = ref("user");
const count = ref(0);
const messages = computed(() => conversations.anchoring.slice(0, count.value));
const transcript = useTemplateRef("transcript");

watch(anchorRole, () => (count.value = 0));

async function send() {
  count.value++;
  await nextTick();
  const last = messages.value.at(-1);
  if (last?.role === anchorRole.value) transcript.value?.scrollToMessage(last.id);
}
</script>

<template>
  <div class="relative flex flex-col gap-4">
    <ChatCard
      header-gap="gap-1.5"
      title="Anchoring Turns"
      description="Choose which role settles near the top edge."
    >
      <template #action>
        <UButton
          color="neutral"
          variant="outline"
          icon="i-lucide-rotate-cw"
          aria-label="Reset anchored turns"
          :disabled="count === 0"
          @click="count = 0"
        />
      </template>
      <UEmpty
        v-if="count === 0"
        class="h-full"
        icon="i-lucide-message-circle-dashed"
        title="No anchored messages yet"
        description="Send the first message to see the selected role anchor."
      />
      <Transcript
        v-else
        ref="transcript"
        opening="start"
        :messages="messages"
        :animation="MESSAGE_ANIMATIONS['slide-up']"
      />
      <template #footer>
        <UToggleGroup v-model="anchorRole" :items="roles" aria-label="Select scroll anchor role" />
        <UButton
          icon="i-lucide-arrow-up"
          aria-label="Send Message"
          class="ml-auto"
          :disabled="count === conversations.anchoring.length"
          @click="send"
        />
      </template>
    </ChatCard>
    <div class="mx-auto max-w-xs px-0.5 text-center text-xs text-muted">
      Toggle the anchor role, then send messages to compare where turns settle.
    </div>
  </div>
</template>
