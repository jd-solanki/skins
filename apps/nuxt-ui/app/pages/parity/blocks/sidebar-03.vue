<script setup lang="ts">
import AppSidebar from "~/parity/blocks/sidebar-03/AppSidebar.vue";

const open = ref(true);
</script>

<template>
  <div class="group/sidebar-wrapper flex min-h-svh w-full">
    <AppSidebar v-model:open="open" />
    <main class="relative flex w-full flex-1 flex-col bg-background">
      <header class="flex h-16 shrink-0 items-center gap-2 border-b">
        <div class="flex items-center gap-2 px-3">
          <UButton
            color="neutral"
            variant="ghost"
            size="sm"
            icon="i-lucide-panel-left"
            aria-label="Toggle Sidebar"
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
        </div>
      </header>
      <div class="flex flex-1 flex-col gap-4 p-4">
        <div class="grid auto-rows-min gap-4 md:grid-cols-3">
          <div class="aspect-video rounded-xl bg-muted/50" />
          <div class="aspect-video rounded-xl bg-muted/50" />
          <div class="aspect-video rounded-xl bg-muted/50" />
        </div>
        <div class="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min" />
      </div>
    </main>
  </div>
</template>
