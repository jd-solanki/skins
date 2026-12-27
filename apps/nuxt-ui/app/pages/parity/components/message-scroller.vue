<script setup lang="ts">
import Anchoring from "~/parity/examples/message-scroller/Anchoring.vue";
import Animation from "~/parity/examples/message-scroller/Animation.vue";
import Commands from "~/parity/examples/message-scroller/Commands.vue";
import Demo from "~/parity/examples/message-scroller/Demo.vue";
import GroupChat from "~/parity/examples/message-scroller/GroupChat.vue";
import LoadHistory from "~/parity/examples/message-scroller/LoadHistory.vue";
import OpeningPosition from "~/parity/examples/message-scroller/OpeningPosition.vue";
import PreviousContext from "~/parity/examples/message-scroller/PreviousContext.vue";
import Scrollable from "~/parity/examples/message-scroller/Scrollable.vue";
import Streaming from "~/parity/examples/message-scroller/Streaming.vue";
import Visibility from "~/parity/examples/message-scroller/Visibility.vue";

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
  <ParityPage slug="message-scroller">
    <ParityExample name="Demo" docs="message-scroller-demo"><Demo /></ParityExample>
    <ParityExample name="Anchoring Turns" docs="message-scroller-anchoring"
      ><Anchoring
    /></ParityExample>
    <ParityExample name="Group Chat" docs="message-scroller-group-chat"
      ><GroupChat
    /></ParityExample>
    <ParityExample name="Keeping Context Visible" docs="message-scroller-previous-context">
      <PreviousContext />
    </ParityExample>
    <ParityExample name="Following the Live Edge" docs="message-scroller-streaming">
      <Streaming />
    </ParityExample>
    <ParityExample name="Opening Saved Threads" docs="message-scroller-opening-position">
      <OpeningPosition />
    </ParityExample>
    <ParityExample name="Loading Earlier Messages" docs="message-scroller-load-history">
      <LoadHistory />
    </ParityExample>
    <ParityExample name="Animating New Messages" docs="message-scroller-animation">
      <Animation />
    </ParityExample>
    <ParityExample name="Jumping to Messages" docs="message-scroller-commands"
      ><Commands
    /></ParityExample>
    <ParityExample name="Tracking the Reader's Position" docs="message-scroller-visibility">
      <Visibility />
    </ParityExample>
    <ParityExample name="Reading Scroll State" docs="message-scroller-scrollable">
      <Scrollable />
    </ParityExample>
    <ParityExample name="With Avatars">
      <div class="relative flex h-80 w-full max-w-sm flex-col overflow-hidden">
        <div class="min-h-0 flex-1 overflow-y-auto p-4">
          <UChatMessages
            :messages="messages"
            :user="{ avatar: { text: 'ME' } }"
            :assistant="{ avatar: { text: 'AI' } }"
          />
        </div>
      </div>
    </ParityExample>
    <ParityExample
      name="Scroll to Start"
      no-counterpart="Nuxt UI's ChatMessages only has a button that scrolls to the end."
    />
    <ParityExample
      name="Indicator"
      no-counterpart="shadcn/ui's Message Scroller has no indicator for a reply that is on its way."
    >
      <div class="relative flex h-80 w-full max-w-sm flex-col overflow-hidden">
        <div class="min-h-0 flex-1 overflow-y-auto p-4">
          <UChatMessages :messages="messages.slice(0, 1)" status="submitted" />
        </div>
      </div>
    </ParityExample>
  </ParityPage>
</template>
