<script setup lang="ts">
import ChatCard from "./ChatCard.vue";
import { conversations } from "./conversations";
import ResetButton from "./ResetButton.vue";
import Transcript from "./Transcript.vue";

const toast = useToast();
const history = conversations.incident;
const loaded = ref(false);
const resets = ref(0);

function load() {
  loaded.value = true;
  toast.add({ title: "History loaded", description: "Scroll up to see earlier messages." });
}
function reset() {
  loaded.value = false;
  resets.value++;
}
</script>

<template>
  <div class="relative flex flex-col gap-4">
    <ChatCard
      title="Load History"
      description="Prepended messages keep your place."
      footer-class="flex flex-col items-center gap-2 border-t"
    >
      <template #action>
        <ResetButton label="Reset loaded messages" :disabled="!loaded" @click="reset" />
      </template>
      <Transcript :key="resets" :messages="loaded ? history : history.slice(-5)">
        <USeparator class="mt-8" label="End of Conversation" />
      </Transcript>
      <template #footer>
        <UButton
          color="neutral"
          variant="soft"
          class="w-full"
          :disabled="loaded"
          :label="loaded ? 'History Loaded' : 'Load History'"
          @click="load"
        />
        <p class="text-xs text-muted">Restore earlier messages while keeping your place.</p>
      </template>
    </ChatCard>
    <div class="mx-auto max-w-sm px-0.5 text-center text-xs text-balance text-muted">
      Click Load History to load the entire conversation
    </div>
  </div>
</template>
