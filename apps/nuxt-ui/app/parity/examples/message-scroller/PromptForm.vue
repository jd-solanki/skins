<script setup lang="ts">
import type { ChatMessage } from "./conversations";

defineProps<{ next?: ChatMessage; placeholder: string }>();
const emit = defineEmits<{ send: [] }>();

const attachments = [
  [{ label: "Add Photos & Files", icon: "i-lucide-paperclip" }],
  [
    { label: "Create Image", icon: "i-lucide-image" },
    { label: "Deep Research", icon: "i-lucide-telescope" },
    { label: "Web Search", icon: "i-lucide-globe" },
  ],
];
</script>

<template>
  <form class="w-full" @submit.prevent="emit('send')">
    <UTextarea
      readonly
      aria-label="Next message"
      :model-value="next?.text ?? ''"
      :placeholder="placeholder"
      :ui="{ base: 'h-14 min-h-0 w-full px-3 py-2.5', trailing: 'pt-1' }"
    >
      <template #trailing>
        <UDropdownMenu
          :items="attachments"
          :content="{ align: 'start', side: 'top' }"
          :ui="{ content: 'w-44' }"
        >
          <UButton color="neutral" variant="outline" icon="i-lucide-plus" aria-label="Add files" />
        </UDropdownMenu>
        <slot />
        <UButton
          type="submit"
          icon="i-lucide-arrow-up"
          aria-label="Send"
          class="ml-auto"
          :disabled="!next"
        />
      </template>
    </UTextarea>
  </form>
</template>
