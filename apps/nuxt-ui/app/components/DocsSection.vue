<script setup lang="ts">
defineProps<{ title: string }>();
</script>

<template>
  <section :id="toAnchor(title)" class="flex scroll-mt-24 flex-col gap-5">
    <h2 class="text-lg font-semibold text-highlighted">{{ title }}</h2>
    <slot />
  </section>
</template>
