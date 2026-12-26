<script setup lang="ts">
import { useMediaQuery } from "./useMediaQuery";

const { level = 0 } = defineProps<{ level?: number }>();

const drawers = [
  {
    trigger: "Open Drawer",
    title: "Drawer",
    description: "Open another drawer from the same direction.",
  },
  {
    trigger: "Open Nested Drawer",
    title: "Nested Drawer",
    description: "The parent drawer stays mounted behind this one.",
  },
  {
    trigger: "Open Third Drawer",
    title: "Third Drawer",
    description: "Two drawers are stacked behind this one.",
  },
  {
    trigger: "Open Fourth Drawer",
    title: "Fourth Drawer",
    description: "This is the frontmost drawer in the stack.",
  },
];
const drawer = computed(() => drawers[level]!);
const open = ref(false);
const isMobile = useMediaQuery("(max-width: 767px)");
</script>

<template>
  <UDrawer
    v-model:open="open"
    :nested="level > 0"
    :handle="isMobile"
    :direction="isMobile ? 'bottom' : 'right'"
    :title="drawer.title"
    :description="drawer.description"
  >
    <UButton color="neutral" :variant="level === 0 ? 'soft' : 'outline'" :label="drawer.trigger" />
    <template #body
      ><div class="bg-muted" :class="isMobile ? 'aspect-video w-full' : 'size-full'"
    /></template>
    <template #footer
      ><NestedDrawer v-if="level < drawers.length - 1" :level="level + 1" />
      <UButton color="neutral" variant="outline" label="Close" @click="open = false"
    /></template>
  </UDrawer>
</template>
