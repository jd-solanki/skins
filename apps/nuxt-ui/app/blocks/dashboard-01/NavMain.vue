<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

defineProps<{ items: NavigationMenuItem[] }>();

const quickCreate: NavigationMenuItem[] = [
  {
    label: "Quick Create",
    icon: "i-lucide-circle-plus",
    class:
      "min-w-8 bg-primary text-primary-foreground duration-200 ease-linear hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground",
  },
];
</script>

<template>
  <div class="flex flex-col gap-2">
    <div class="flex items-center gap-2">
      <UNavigationMenu orientation="vertical" :items="quickCreate" />
      <UButton color="neutral" variant="outline" icon="i-lucide-mail" aria-label="Inbox" />
    </div>
    <UNavigationMenu orientation="vertical" :items="items" />
  </div>
</template>
