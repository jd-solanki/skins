<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = {
  parts: [
    { type: "text", id: "1", text: "Hello! Tell me more about building AI chatbots with Nuxt UI." },
  ],
  role: "user",
  id: "1",
};
const demo2 = {
  side: "right",
  parts: [
    { type: "text", id: "1", text: "Hello! Tell me more about building AI chatbots with Nuxt UI." },
  ],
  role: "user",
  id: "1",
};
const demo3 = {
  variant: "soft",
  parts: [
    { type: "text", id: "1", text: "Hello! Tell me more about building AI chatbots with Nuxt UI." },
  ],
  role: "user",
  id: "1",
};
const demo4 = {
  variant: "soft",
  color: "primary",
  parts: [
    { type: "text", id: "1", text: "Hello! Tell me more about building AI chatbots with Nuxt UI." },
  ],
  role: "user",
  id: "1",
};
const demo5 = {
  icon: "i-lucide-user",
  variant: "soft",
  side: "right",
  parts: [
    { type: "text", id: "1", text: "Hello! Tell me more about building AI chatbots with Nuxt UI." },
  ],
  role: "user",
  id: "1",
};
const demo6 = {
  avatar: { src: "https://github.com/benjamincanac.png", loading: "lazy" },
  variant: "soft",
  side: "right",
  parts: [
    { type: "text", id: "1", text: "Hello! Tell me more about building AI chatbots with Nuxt UI." },
  ],
  role: "user",
  id: "1",
};
const demo7 = {
  avatar: { icon: "i-lucide-bot" },
  parts: [
    {
      type: "text",
      id: "1",
      text: "Nuxt UI offers several features for building AI chatbots including the ChatMessage, ChatMessages, and ChatPrompt components. Best practices include using the Chat class from AI SDK, implementing proper message styling with variants, and utilizing the built-in actions for message interactions. The components are fully customizable with theming support and responsive design.",
    },
  ],
  role: "assistant",
  id: "1",
};
const demo8 = {
  actions: [{ label: "Copy to clipboard", icon: "i-lucide-copy" }],
  parts: [
    {
      type: "text",
      id: "1",
      text: "Nuxt UI offers several features for building AI chatbots including the ChatMessage, ChatMessages, and ChatPrompt components. Best practices include using the Chat class from AI SDK, implementing proper message styling with variants, and utilizing the built-in actions for message interactions. The components are fully customizable with theming support and responsive design.",
    },
  ],
  role: "user",
  id: "1",
};
</script>
<template>
  <DocsPage slug="chat-message">
    <DocsSection title="Usage">
      <DocsDemo>
        <UChatMessage
          :parts="
            [
              {
                type: 'text',
                id: '1',
                text: 'Hello! Tell me more about building AI chatbots with Nuxt UI.',
              },
            ] as any
          "
          side="right"
          variant="soft"
          role="user"
          id="1"
          :avatar="{ src: 'https://github.com/benjamincanac.png', loading: 'lazy' } as any"
        >
        </UChatMessage>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Parts">
      <DocsDemo theme="chatMessage" :props="demo1" v-slot="{ props }">
        <UChatMessage v-bind="props"></UChatMessage>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Side">
      <DocsDemo
        theme="chatMessage"
        :props="demo2"
        :controls="[{ key: 'side', label: 'side' }]"
        v-slot="{ props }"
      >
        <UChatMessage v-bind="props"></UChatMessage>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="chatMessage"
        :props="demo3"
        :controls="[{ key: 'variant', label: 'variant' }]"
        v-slot="{ props }"
      >
        <UChatMessage v-bind="props"></UChatMessage>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="chatMessage"
        :props="demo4"
        :controls="[
          { key: 'variant', label: 'variant' },
          { key: 'color', label: 'color' },
        ]"
        v-slot="{ props }"
      >
        <UChatMessage v-bind="props"></UChatMessage>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="chatMessage"
        :props="demo5"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UChatMessage v-bind="props"></UChatMessage>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        theme="chatMessage"
        :props="demo6"
        :controls="[{ key: 'avatar.src', label: 'avatar.src' }]"
        v-slot="{ props }"
      >
        <UChatMessage v-bind="props"></UChatMessage>
      </DocsDemo>
      <DocsDemo
        theme="chatMessage"
        :props="demo7"
        :controls="[{ key: 'avatar.icon', label: 'avatar.icon' }]"
        v-slot="{ props }"
      >
        <UChatMessage v-bind="props"></UChatMessage>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Actions">
      <DocsDemo theme="chatMessage" :props="demo8" v-slot="{ props }">
        <UChatMessage v-bind="props"></UChatMessage>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
