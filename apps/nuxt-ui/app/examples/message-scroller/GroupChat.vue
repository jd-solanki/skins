<script setup lang="ts">
import { message } from "../message";
import ChatCard from "./ChatCard.vue";
import ResetButton from "./ResetButton.vue";

const participants = [
  {
    ...message(
      "@mary, the astrophage line keeps matching Venus energy output. Can you check my math?",
      "user",
    ),
    variant: "soft",
    side: "right",
  },
  {
    ...message(
      "Yes. Confirmed. The curve points to a microorganism harvesting stellar energy and breeding near carbon dioxide. If @rocky agrees, this is the clue we need.",
    ),
    sender: "Mary (Agent)",
  },
  { ...message("ping @rocky", "user"), variant: "soft", side: "right" },
] as const;

const rocky = message(
  "Amaze. Astrophage eats light, makes heat, goes to carbon dioxide. Rocky has fuel model. Grace is smart.",
);

const rockyTurn = ref<"idle" | "marker" | "message">("idle");
</script>

<template>
  <div class="relative flex flex-col gap-4">
    <ChatCard
      title="Group Chat"
      description="A group chat with several participants and an assistant. The Marker is marked as a turn."
      footer-class="flex flex-col items-center gap-2 border-t"
    >
      <template #action>
        <ResetButton
          label="Reset conversation"
          :disabled="rockyTurn === 'idle'"
          @click="rockyTurn = 'idle'"
        />
      </template>
      <div class="relative flex size-full flex-col overflow-hidden">
        <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain p-(--card-spacing)">
          <UChatMessages :should-scroll-to-bottom="false">
            <UChatMessage v-for="item in participants" :key="item.id" v-bind="item">
              <template v-if="'sender' in item" #header>{{ item.sender }}</template>
            </UChatMessage>
            <USeparator v-if="rockyTurn !== 'idle'" label="Rocky has joined the chat" />
            <UChatMessage
              v-if="rockyTurn === 'message'"
              v-bind="rocky"
              color="primary"
              variant="soft"
            >
              <template #header>Rocky</template>
            </UChatMessage>
          </UChatMessages>
        </div>
      </div>
      <template #footer>
        <UButton
          color="neutral"
          variant="soft"
          class="w-full"
          :disabled="rockyTurn === 'message'"
          :label="rockyTurn === 'idle' ? 'Add Rocky' : 'Send Message as Rocky'"
          @click="rockyTurn = rockyTurn === 'idle' ? 'marker' : 'message'"
        />
        <p class="text-xs text-muted">
          {{
            rockyTurn === "idle"
              ? "This will create a marker and make it the anchor"
              : "Now send Rocky's reply into the conversation"
          }}
        </p>
      </template>
    </ChatCard>
    <div class="mx-auto max-w-sm px-0.5 text-center text-xs text-balance text-muted">
      When a user joins, a marker is created. scrollAnchor on the marker marks it as the next turn
    </div>
  </div>
</template>
