<script setup lang="ts">
import Anchoring from "~/examples/message-scroller/Anchoring.vue";
import Animation from "~/examples/message-scroller/Animation.vue";
import Commands from "~/examples/message-scroller/Commands.vue";
import Demo from "~/examples/message-scroller/Demo.vue";
import GroupChat from "~/examples/message-scroller/GroupChat.vue";
import LoadHistory from "~/examples/message-scroller/LoadHistory.vue";
import OpeningPosition from "~/examples/message-scroller/OpeningPosition.vue";
import PreviousContext from "~/examples/message-scroller/PreviousContext.vue";
import Scrollable from "~/examples/message-scroller/Scrollable.vue";
import Streaming from "~/examples/message-scroller/Streaming.vue";
import Visibility from "~/examples/message-scroller/Visibility.vue";

const conversation = [
  { role: "user", text: "We're seeing activation dip. Can you help me find the likely step?" },
  {
    role: "assistant",
    text: "The sharpest drop is between creating the workspace and inviting the first teammate. The invite step is where users pause.",
  },
  { role: "user", text: "What should I compare before we change the onboarding flow?" },
  {
    role: "assistant",
    text: "Compare users who choose a template before inviting teammates with users who start from a blank workspace and users who skip invites.",
  },
  { role: "user", text: "Can you turn that into an experiment?" },
  {
    role: "assistant",
    text: "Yes. Create a variant that shows a short checklist after workspace creation, then measure first invite completion and the return rate.",
  },
] as const;

const messages = conversation.map(({ role, text }) => ({
  id: text,
  role,
  parts: [{ type: "text" as const, text }],
}));
</script>

<template>
  <ComponentPage slug="message-scroller">
    <Example name="Demo" docs="message-scroller-demo"><Demo /></Example>
    <Example name="Anchoring Turns" docs="message-scroller-anchoring"><Anchoring /></Example>
    <Example name="Group Chat" docs="message-scroller-group-chat"><GroupChat /></Example>
    <Example name="Keeping Context Visible" docs="message-scroller-previous-context">
      <PreviousContext />
    </Example>
    <Example name="Following the Live Edge" docs="message-scroller-streaming">
      <Streaming />
    </Example>
    <Example name="Opening Saved Threads" docs="message-scroller-opening-position">
      <OpeningPosition />
    </Example>
    <Example name="Loading Earlier Messages" docs="message-scroller-load-history">
      <LoadHistory />
    </Example>
    <Example name="Animating New Messages" docs="message-scroller-animation">
      <Animation />
    </Example>
    <Example name="Jumping to Messages" docs="message-scroller-commands"><Commands /></Example>
    <Example name="Tracking the Reader's Position" docs="message-scroller-visibility">
      <Visibility />
    </Example>
    <Example name="Reading Scroll State" docs="message-scroller-scrollable">
      <Scrollable />
    </Example>
    <Example name="With Avatars">
      <div class="relative flex h-80 w-full max-w-sm flex-col overflow-hidden">
        <div class="min-h-0 flex-1 overflow-y-auto p-4">
          <UChatMessages
            :messages="messages"
            :user="{ avatar: { text: 'ME' } }"
            :assistant="{ avatar: { text: 'AI' } }"
          />
        </div>
      </div>
    </Example>
    <Example
      name="Scroll to Start"
      no-counterpart="Nuxt UI's ChatMessages only has a button that scrolls to the end."
    />
    <Example
      name="Indicator"
      no-counterpart="shadcn/ui's Message Scroller has no indicator for a reply that is on its way."
    >
      <div class="relative flex h-80 w-full max-w-sm flex-col overflow-hidden">
        <div class="min-h-0 flex-1 overflow-y-auto p-4">
          <UChatMessages :messages="messages.slice(0, 1)" status="submitted" />
        </div>
      </div>
    </Example>
  </ComponentPage>
</template>
