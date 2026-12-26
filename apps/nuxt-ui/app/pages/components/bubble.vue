<script setup lang="ts">
import type { UIMessage } from "ai";

function message(text: string, role: UIMessage["role"] = "assistant") {
  return { id: text, role, parts: [{ type: "text" as const, text }] };
}

const variants = [
  {
    name: "Default",
    color: "primary",
    variant: "solid",
    text: "This is the default primary bubble.",
  },
  // Nuxt UI has one grey without a frame, which stands in for both of shadcn/ui's.
  { name: "Secondary", color: "neutral", variant: "soft", text: "This is the secondary variant." },
  {
    name: "Muted",
    color: "neutral",
    variant: "soft",
    text: "This one is muted. It has a lower emphasis color.",
  },
  {
    name: "Tinted",
    color: "primary",
    variant: "soft",
    text: "This one is a softer color of the primary color.",
  },
  {
    name: "Outline",
    color: "neutral",
    variant: "outline",
    text: "We can also use an outlined variant.",
  },
  {
    name: "Destructive",
    color: "error",
    variant: "soft",
    text: "Are you sure I can run this command?",
  },
  { name: "Ghost", color: "neutral", variant: "naked", text: "Ghost bubbles have no frame." },
] as const;
</script>

<template>
  <ComponentPage slug="bubble">
    <Example v-for="{ name, color, variant, text } in variants" :key="name" :name="name">
      <div class="flex w-full max-w-sm flex-col gap-8">
        <UChatMessage v-bind="message(text)" :color="color" :variant="variant" />
        <UChatMessage
          v-bind="message(text, 'user')"
          :color="color"
          :variant="variant"
          side="right"
        />
      </div>
    </Example>
    <Example name="Long Text">
      <div class="flex w-full max-w-sm flex-col gap-8">
        <UChatMessage
          v-bind="
            message(
              'I can switch sides, wrap long messages, and keep the whole thread easy to scan.',
            )
          "
          variant="soft"
        />
        <UChatMessage
          v-bind="
            message(
              'https://example.com/a-link-that-is-far-too-long-to-fit-on-a-single-line-of-a-bubble',
              'user',
            )
          "
          color="primary"
          variant="solid"
          side="right"
        />
        <UChatMessage
          v-bind="
            message(
              'Ghost bubbles work for assistant text and other content that should not be framed, and they take the full width of the container.',
            )
          "
        />
      </div>
    </Example>
    <Example name="Group">
      <div class="flex w-full max-w-sm flex-col gap-2">
        <UChatMessage v-bind="message('The build failed.')" variant="soft" />
        <UChatMessage v-bind="message('Can you share the exact error?')" variant="soft" />
      </div>
    </Example>
    <Example
      name="Reactions"
      no-counterpart="Nuxt UI's ChatMessage has no reactions, and no slot that sits on the edge of its box."
    />
    <Example
      name="Button"
      no-counterpart="Nuxt UI's ChatMessage cannot turn its box into a link or a button. Its as prop changes the whole row."
    />
  </ComponentPage>
</template>
