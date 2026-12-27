<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const { items } = defineProps<{
  items: { label: string; icon: string; defaultOpen?: boolean; pages: string[] }[];
  collapsed: boolean;
}>();

/** A link to "#" leads to the open page, which would mark it active. */
const link = { to: "#", active: false };

const menu = computed<NavigationMenuItem[]>(() => [
  { label: "Platform", type: "label" },
  ...items.map(({ pages, ...item }) => ({
    ...item,
    children: pages.map((label) => ({ label, ...link })),
  })),
]);
</script>

<template>
  <UNavigationMenu
    orientation="vertical"
    :collapsed="collapsed"
    tooltip
    trailing-icon="i-lucide-chevron-right"
    :items="menu"
    :ui="{ linkTrailingIcon: 'group-data-[state=open]:rotate-90' }"
  />
</template>
