<script setup lang="ts">
import ChatCard from "./ChatCard.vue";
import { conversations } from "./conversations";
import { MESSAGE_ANIMATIONS } from "./message-animations";
import PromptForm from "./PromptForm.vue";
import ResetButton from "./ResetButton.vue";
import Transcript from "./Transcript.vue";
import { useScriptedChat } from "./useScriptedChat";

const { messages, next, status, send, reset } = useScriptedChat(conversations.scrollHelp);
</script>

<template>
  <div class="relative flex flex-col gap-4">
    <ChatCard
      title="Streaming Messages"
      description="Auto-scroll follows the live edge of the conversation."
      footer-class="flex-col gap-2"
    >
      <template #action>
        <ResetButton label="Reset stream" :disabled="messages.length === 0" @click="reset()" />
      </template>
      <UEmpty
        v-if="messages.length === 0"
        class="h-full"
        icon="i-lucide-message-circle-dashed"
        title="Ready to Stream"
        description="Press send to stream a scripted launch summary."
      />
      <Transcript
        v-else
        :messages="messages"
        :status="status"
        :animation="MESSAGE_ANIMATIONS['slide-up']"
      />
      <template #footer>
        <PromptForm :next="next" placeholder="No messages queued. Reset the stream." @send="send" />
      </template>
    </ChatCard>
    <div class="px-0.5 text-center text-xs text-muted">
      Streaming is simulated. `autoScroll` is enabled.
    </div>
  </div>
</template>
