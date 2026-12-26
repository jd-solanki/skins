<script setup lang="ts">
import type { BreadcrumbItem, NavigationMenuItem } from "@nuxt/ui";

const open = ref(true);

const nav: NavigationMenuItem[] = [
  { label: "Notifications", icon: "i-lucide-bell" },
  { label: "Navigation", icon: "i-lucide-menu" },
  { label: "Home", icon: "i-lucide-house" },
  { label: "Appearance", icon: "i-lucide-paintbrush" },
  { label: "Messages & media", icon: "i-lucide-message-circle" },
  { label: "Language & region", icon: "i-lucide-globe" },
  { label: "Accessibility", icon: "i-lucide-keyboard" },
  { label: "Mark as read", icon: "i-lucide-check" },
  { label: "Audio & video", icon: "i-lucide-video" },
  { label: "Connected accounts", icon: "i-lucide-link" },
  { label: "Privacy & visibility", icon: "i-lucide-lock" },
  { label: "Advanced", icon: "i-lucide-settings" },
].map((item) => ({ ...item, to: "#", active: item.label === "Messages & media" }));

const breadcrumb: BreadcrumbItem[] = [
  { label: "Settings", to: "#", ui: { item: "hidden md:block", separator: "hidden md:flex" } },
  { label: "Messages & media" },
];
</script>

<template>
  <UModal
    v-model:open="open"
    title="Settings"
    description="Customize your settings here."
    :ui="{
      content: 'overflow-hidden p-0 md:max-h-[500px] md:max-w-[700px] lg:max-w-[800px]',
      wrapper: 'sr-only',
      body: 'm-0 grid overflow-hidden p-0 sm:p-0',
    }"
  >
    <UButton size="sm" label="Open Dialog" />

    <template #body>
      <div class="group/sidebar-wrapper flex min-h-svh w-full items-start">
        <USidebar collapsible="none" class="hidden md:flex">
          <UNavigationMenu orientation="vertical" :items="nav" />
        </USidebar>
        <main class="flex h-[480px] flex-1 flex-col overflow-hidden">
          <header
            class="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12"
          >
            <div class="flex items-center gap-2 px-4">
              <UBreadcrumb :items="breadcrumb" />
            </div>
          </header>
          <div class="flex flex-1 flex-col gap-4 overflow-y-auto p-4 pt-0">
            <div
              v-for="index in 10"
              :key="index"
              class="aspect-video max-w-3xl rounded-xl bg-muted/50"
            />
          </div>
        </main>
      </div>
    </template>
  </UModal>
</template>
