<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";
import { blockCategories, blocks, catalog } from "@skins/catalog";

const open = defineModel<boolean>("open");
const route = useRoute();

const componentGroups: NavigationMenuItem[][] = [
  [
    { label: "Components", type: "label" },
    ...catalog.map(({ slug, shadcn }) => ({ label: shadcn, to: `/components/${slug}` })),
  ],
];

const blockGroups: NavigationMenuItem[][] = blockCategories.map((category) => [
  { label: category, type: "label" },
  ...blocks
    .filter((block) => block.category === category)
    .map(({ slug }) => ({ label: slug, to: `/blocks#${slug}` })),
]);

const groups = computed(() => (route.path.startsWith("/blocks") ? blockGroups : componentGroups));
</script>

<template>
  <USidebar
    v-model:open="open"
    title="Skins"
    :ui="{ container: 'top-(--ui-header-height) h-[calc(100svh-var(--ui-header-height))]' }"
  >
    <UNavigationMenu
      v-for="(items, index) in groups"
      :key="index"
      orientation="vertical"
      :items="items"
    />
  </USidebar>
</template>
