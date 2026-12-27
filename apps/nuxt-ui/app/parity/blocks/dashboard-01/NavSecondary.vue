<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

defineProps<{ items: NavigationMenuItem[] }>();
</script>

<template>
  <UNavigationMenu orientation="vertical" :items="items" />
</template>
