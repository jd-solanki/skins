<script setup lang="ts">
const { name, query = {} } = defineProps<{ name: string; query?: Record<string, unknown> }>();

const source = computed(() => {
  const search = new URLSearchParams(
    Object.entries(query).map(([key, value]) => [key, String(value)]),
  );
  return `/examples/${name}?${search}`;
});
</script>

<template>
  <LiveFrame :src="source" :title="name" class="h-[150px] w-full" />
</template>
