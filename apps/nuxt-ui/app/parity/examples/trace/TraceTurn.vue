<script setup lang="ts">
import { message } from "../message";

defineProps<{ question: string; answer: string }>();
</script>

<template>
  <UChatMessage v-bind="message(question, 'user')" variant="soft" side="right" />
  <UChatMessage v-bind="message(answer)" :ui="{ body: 'gap-4' }">
    <template #body>
      <div class="flex w-full min-w-0 flex-col gap-2"><slot /></div>
      <p>{{ answer }}</p>
    </template>
  </UChatMessage>
</template>
