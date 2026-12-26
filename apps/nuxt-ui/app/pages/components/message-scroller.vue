<script setup lang="ts">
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
    <Example name="Default">
      <div class="relative flex h-80 w-full max-w-sm flex-col overflow-hidden">
        <div class="min-h-0 flex-1 overflow-y-auto p-4">
          <UChatMessages :messages="messages" />
        </div>
      </div>
    </Example>
    <Example name="Short">
      <div class="relative flex h-80 w-full max-w-sm flex-col overflow-hidden">
        <div class="min-h-0 flex-1 overflow-y-auto p-4">
          <UChatMessages :messages="messages.slice(0, 2)" />
        </div>
      </div>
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
    <Example name="Primary User Messages">
      <div class="relative flex h-80 w-full max-w-sm flex-col overflow-hidden">
        <div class="min-h-0 flex-1 overflow-y-auto p-4">
          <UChatMessages :messages="messages" :user="{ color: 'primary', variant: 'solid' }" />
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
