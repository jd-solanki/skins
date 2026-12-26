<script setup lang="ts">
import ChatCard from "./ChatCard.vue";
import { conversations } from "./conversations";
import { MESSAGE_ANIMATIONS, type MessageAnimationId } from "./message-animations";
import Transcript from "./Transcript.vue";
import { useScriptedChat } from "./useScriptedChat";

const presets = Object.values(MESSAGE_ANIMATIONS).map(({ id, name }) => ({
  value: id,
  label: name,
}));
const preset = ref<MessageAnimationId>("fade");
const { messages, next, status, send, reset } = useScriptedChat(conversations.animation);
</script>

<template>
  <div class="relative flex flex-col gap-4">
    <ChatCard
      header-gap="gap-1.5"
      title="Animation"
      description="Choose how user messages are animated when they are added to the conversation."
      footer-class="border-t"
    >
      <template #action>
        <UButton
          color="neutral"
          variant="outline"
          icon="i-lucide-rotate-cw"
          aria-label="Reset animated messages"
          :disabled="messages.length === 0"
          @click="reset()"
        />
      </template>
      <UEmpty
        v-if="messages.length === 0"
        class="h-full"
        icon="i-lucide-message-circle-dashed"
        title="No Messages Yet"
        description="Click the button below to send the first message."
      />
      <Transcript
        v-else
        :messages="messages"
        :status="status"
        :animation="MESSAGE_ANIMATIONS[preset]"
      />
      <template #footer>
        <USelect
          v-model="preset"
          :items="presets"
          :content="{ align: 'start', side: 'top' }"
          aria-label="Animation preset"
        />
        <UButton
          icon="i-lucide-arrow-up"
          aria-label="Send Message"
          class="ml-auto"
          :disabled="!next"
          @click="send"
        />
      </template>
    </ChatCard>
    <div class="mx-auto max-w-sm px-0.5 text-center text-xs text-balance text-muted">
      Select an animation then click send to see it in action.
    </div>
  </div>
</template>
