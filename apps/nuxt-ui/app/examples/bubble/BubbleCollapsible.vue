<script setup lang="ts">
import { message } from "../message";

const text = `The accessibility review found two focus states that were visually too subtle in dark mode.

I checked the dialog, menu, and drawer paths because each one renders focusable controls inside a layered surface.

The dialog and drawer are fine. The menu needs the hover and focus tokens split so keyboard focus stays visible when the pointer is not involved.

I also recommend keeping the change in the style file instead of the primitive so the other themes can choose their own focus treatment later.`;

const preview = `${text.slice(0, 180)}...`;
const open = ref(false);
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-8 py-12">
    <UChatMessage v-bind="message('How can I help you today?')" variant="soft" />
    <UChatMessage
      v-bind="message(text)"
      variant="soft"
      side="right"
      :ui="{ content: 'whitespace-pre-line' }"
    >
      <template #content>
        <div>
          <div>{{ open ? text : preview }}</div>
          <UCollapsible v-model:open="open">
            <UButton
              variant="link"
              class="gap-1 p-0 text-muted"
              :label="open ? 'Show less' : 'Show more'"
              trailing-icon="i-lucide-chevron-down"
              :ui="{ trailingIcon: open ? 'rotate-180' : '' }"
            />
          </UCollapsible>
        </div>
      </template>
    </UChatMessage>
  </div>
</template>
