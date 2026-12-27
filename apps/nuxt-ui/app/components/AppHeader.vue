<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const route = useRoute();
const navigation = useSectionNavigation();

const sections = computed<NavigationMenuItem[]>(() => [
  {
    label: "Components",
    to: "/docs/components",
    active: route.path.startsWith("/docs/components"),
  },
  { label: "Blocks", to: "/docs/blocks", active: route.path.startsWith("/docs/blocks") },
]);
</script>

<template>
  <UHeader>
    <template #title>Skins</template>

    <UNavigationMenu :items="sections" variant="link" />

    <template #right>
      <LookSwitch />
      <UColorModeButton />
    </template>

    <template #body>
      <UNavigationMenu orientation="vertical" :items="sections" class="-mx-2.5" />
      <template v-if="navigation">
        <USeparator type="dashed" class="mt-4 mb-6" />
        <UContentNavigation :navigation="navigation" highlight />
      </template>
    </template>
  </UHeader>
</template>
