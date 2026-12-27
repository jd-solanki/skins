<script setup lang="ts">
import AppSidebar from "~/parity/blocks/sidebar-02/AppSidebar.vue";

const open = ref(true);
</script>

<template>
  <div class="group/sidebar-wrapper flex min-h-svh w-full">
    <AppSidebar v-model:open="open" />
    <main class="relative flex w-full flex-1 flex-col bg-background">
      <header
        class="sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4"
      >
        <UButton
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-lucide-panel-left"
          aria-label="Toggle Sidebar"
          class="-ml-1"
          @click="open = !open"
        />
        <USeparator orientation="vertical" class="mr-2 h-4 self-auto" />
        <UBreadcrumb
          :items="[
            {
              label: 'Build Your Application',
              to: '#',
              ui: { item: 'hidden md:block', separator: 'hidden md:flex' },
            },
            { label: 'Data Fetching' },
          ]"
        />
      </header>
      <div class="flex flex-1 flex-col gap-4 p-4">
        <div
          v-for="index in 24"
          :key="index"
          class="aspect-video h-12 w-full rounded-lg bg-muted/50"
        />
      </div>
    </main>
  </div>
</template>
