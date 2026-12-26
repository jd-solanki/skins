<script setup lang="ts">
/** Names the menu when several are side by side. */
defineProps<{ hint?: string }>();
</script>

<template>
  <div
    class="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm"
  >
    <span class="hidden pointer-fine:inline-block">Right click {{ hint ?? "here" }}</span>
    <span class="hidden pointer-coarse:inline-block">Long press {{ hint ?? "here" }}</span>
  </div>
</template>
