<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const emit = defineEmits<{ toggleSidebar: [] }>();

const route = useRoute();

const sections = computed<NavigationMenuItem[]>(() => [
  { label: "Components", to: "/components", active: !route.path.startsWith("/blocks") },
  { label: "Blocks", to: "/blocks", active: route.path.startsWith("/blocks") },
]);
</script>

<template>
  <UHeader :ui="{ container: 'max-w-none', title: 'text-base' }">
    <template #left>
      <UButton
        color="neutral"
        variant="ghost"
        icon="i-lucide-panel-left"
        aria-label="Toggle sidebar"
        @click="emit('toggleSidebar')"
      />
      <ULink to="/" class="font-semibold text-highlighted">Skins</ULink>
    </template>

    <UNavigationMenu :items="sections" />

    <template #right>
      <LookSwitch />
      <UColorModeButton />
    </template>

    <template #body>
      <UNavigationMenu orientation="vertical" :items="sections" />
    </template>
  </UHeader>
</template>
