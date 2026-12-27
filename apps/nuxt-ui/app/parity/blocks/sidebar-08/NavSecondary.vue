<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const { items } = defineProps<{ items: { label: string; icon: string }[] }>();

const links = computed<NavigationMenuItem[]>(() =>
  // A link to "#" leads to the open page, which would mark it active.
  items.map((item) => ({ ...item, to: "#", active: false })),
);
</script>

<!-- shadcn/ui's block asks for the small menu button. NavigationMenu has no size prop. -->
<template>
  <UNavigationMenu orientation="vertical" :items="links" :ui="{ link: 'h-7 text-xs' }" />
</template>
