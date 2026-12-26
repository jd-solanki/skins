<script setup lang="ts">
import ChatCard from "./ChatCard.vue";
import { conversations } from "./conversations";
import { MESSAGE_ANIMATIONS } from "./message-animations";
import PromptForm from "./PromptForm.vue";
import ResetButton from "./ResetButton.vue";
import Transcript from "./Transcript.vue";
import { useScriptedChat } from "./useScriptedChat";

const defaultPeek = 64;
const peek = ref(defaultPeek);
const { messages, next, status, send, reset } = useScriptedChat(conversations.scrollHelp);

function startOver() {
  reset(2);
  peek.value = defaultPeek;
}
</script>

<template>
  <div class="relative flex flex-col gap-4">
    <ChatCard
      title="Keeping Context Visible"
      description="New turns keep part of the previous reply in view."
      footer-class="flex-col gap-2"
    >
      <template #action>
        <ResetButton label="Reset context example" @click="startOver" />
      </template>
      <Transcript
        :messages="messages"
        :status="status"
        :scroll-padding="peek"
        :animation="MESSAGE_ANIMATIONS['slide-up']"
      />
      <template #footer>
        <PromptForm :next="next" placeholder="No messages queued. Reset the context." @send="send">
          <div class="flex w-28 items-center gap-2">
            <span class="text-xs text-muted tabular-nums">{{ peek }}px</span>
            <USlider v-model="peek" aria-label="Previous context peek" :min="64" :max="128" />
          </div>
        </PromptForm>
      </template>
    </ChatCard>
    <div class="px-0.5 text-center text-xs text-muted">
      Adjust the slider and send. Observe the previous message peak
    </div>
  </div>
</template>
