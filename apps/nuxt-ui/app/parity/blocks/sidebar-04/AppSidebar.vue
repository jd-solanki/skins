<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const open = defineModel<boolean>("open", { default: true });

const navMain: NavigationMenuItem[] = [
  { label: "Getting Started", children: links("Installation", "Project Structure") },
  {
    label: "Build Your Application",
    children: [
      ...links("Routing"),
      { label: "Data Fetching", to: "#", active: true },
      ...links(
        "Rendering",
        "Caching",
        "Styling",
        "Optimizing",
        "Configuring",
        "Testing",
        "Authentication",
        "Deploying",
        "Upgrading",
        "Examples",
      ),
    ],
  },
  {
    label: "API Reference",
    children: links(
      "Components",
      "File Conventions",
      "Functions",
      "next.config.js Options",
      "CLI",
      "Edge Runtime",
    ),
  },
  {
    label: "Architecture",
    children: links(
      "Accessibility",
      "Fast Refresh",
      "Next.js Compiler",
      "Supported Browsers",
      "Turbopack",
    ),
  },
  { label: "Community", children: links("Contribution Guide") },
].map((item) => ({ ...item, to: "#", active: false, defaultOpen: true, class: "font-medium" }));

/** A link to "#" leads to the open page, which would mark it active. */
function links(...labels: string[]): NavigationMenuItem[] {
  return labels.map((label) => ({ label, to: "#", active: false }));
}
</script>

<template>
  <USidebar v-model:open="open" variant="floating" :style="{ '--sidebar-width': '19rem' }">
    <template #header>
      <UButton block color="neutral" variant="ghost" to="#">
        <template #leading>
          <div
            class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
          >
            <UIcon name="i-lucide-gallery-vertical-end" class="size-4" />
          </div>
        </template>
        <div class="flex flex-col gap-0.5 leading-none">
          <span class="font-medium">Documentation</span>
          <span>v1.0.0</span>
        </div>
      </UButton>
    </template>
    <!-- The submenus of this block are always open, so nothing toggles them. -->
    <UNavigationMenu
      orientation="vertical"
      :items="navMain"
      :ui="{ list: 'gap-2', linkTrailing: 'hidden', childList: 'ms-0 border-s-0 px-1.5' }"
    />
  </USidebar>
</template>
