<script setup lang="ts">
import TraceLink from "./TraceLink.vue";

defineProps<{ sources: readonly { title: string; href: string }[] }>();
</script>

<template>
  <div class="flex w-full min-w-0 flex-col gap-2">
    <TraceLink
      v-for="source in sources"
      :key="source.href"
      v-bind="source"
      external
      icon="i-lucide-globe"
      chevron="i-lucide-arrow-up-right"
    />
  </div>
</template>
