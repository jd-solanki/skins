<script setup lang="ts">
import ChatCard from "./ChatCard.vue";
import { conversations } from "./conversations";
import { excerpt } from "./excerpt";
import Transcript from "./Transcript.vue";
import { useScrollPosition } from "./useScrollPosition";

const messages = conversations.handoff;
const userMessages = messages.filter(({ role }) => role === "user");
const transcript = useTemplateRef("transcript");
const { currentUserMessage } = useScrollPosition(computed(() => transcript.value?.area));
</script>

<template>
  <div class="relative flex flex-col gap-4">
    <div class="relative mx-auto w-full max-w-sm">
      <ChatCard title="Transcript Outline" description="Track the current anchored turn.">
        <Transcript ref="transcript" :messages="messages" />
      </ChatCard>
      <div class="absolute top-1/2 -right-12 -translate-y-1/2">
        <!-- 4px more than in shadcn/ui: the skin moves every popup that much closer. -->
        <UPopover
          mode="hover"
          :content="{ align: 'center', side: 'left', sideOffset: -24 }"
          :ui="{ content: 'flex w-64 flex-col gap-1 rounded-2xl p-1' }"
        >
          <button
            type="button"
            aria-label="Open transcript outline"
            class="flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-md transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span
              v-for="(message, index) in userMessages"
              :key="message.id"
              :data-current="index === currentUserMessage"
              class="h-0.5 w-4 rounded-full bg-muted-foreground/40 data-[current=true]:bg-foreground"
            />
          </button>
          <template #content>
            <button
              v-for="(message, index) in userMessages"
              :key="message.id"
              type="button"
              :aria-current="index === currentUserMessage ? 'location' : undefined"
              class="flex min-h-7 items-center rounded-xl px-2 py-1.5 text-left text-sm transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground aria-current:bg-accent aria-current:text-accent-foreground"
              @click="transcript?.scrollToMessage(message.id)"
            >
              <span class="line-clamp-1 min-w-0">{{ excerpt(message) }}</span>
            </button>
          </template>
        </UPopover>
      </div>
    </div>
    <div class="mx-auto max-w-sm px-0.5 text-center text-xs text-muted">
      Open the outline to jump between anchored turns as you read.
    </div>
  </div>
</template>
