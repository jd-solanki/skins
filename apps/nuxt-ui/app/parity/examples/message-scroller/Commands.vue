<script setup lang="ts">
import ChatCard from "./ChatCard.vue";
import { conversations } from "./conversations";
import { excerpt } from "./excerpt";
import Transcript from "./Transcript.vue";

const messages = conversations.onboarding;
const transcript = useTemplateRef("transcript");

const jumps = [
  { type: "label" as const, label: "Conversations" },
  ...messages
    .filter(({ role }) => role === "user")
    .map((message) => ({
      label: excerpt(message),
      onSelect: () => transcript.value?.scrollToMessage(message.id),
    })),
];
</script>

<template>
  <div class="relative flex flex-col gap-4">
    <ChatCard title="Commands" description="Drive the transcript from outside.">
      <template #action>
        <UDropdownMenu :items="jumps" :content="{ align: 'end' }" :ui="{ content: 'w-64' }">
          <UButton color="neutral" variant="soft" label="Jump to..." />
          <template #item-label="{ item }"
            ><span class="line-clamp-1 min-w-0">{{ item.label }}</span></template
          >
        </UDropdownMenu>
      </template>
      <Transcript ref="transcript" :messages="messages" />
    </ChatCard>
    <div class="mx-auto max-w-sm px-0.5 text-center text-xs text-balance text-muted">
      Use the controls to jump to any message in the conversation.
    </div>
  </div>
</template>
