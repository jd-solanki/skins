<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

import SearchForm from "./SearchForm.vue";

const open = defineModel<boolean>("open", { default: true });

const openSections = ref(["Build Your Application"]);

const sections: { label: string; children: NavigationMenuItem[] }[] = [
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
];

const navMain = computed<NavigationMenuItem[]>(() =>
  sections.map((section) => ({
    ...section,
    value: section.label,
    trailingIcon: openSections.value.includes(section.label) ? "i-lucide-minus" : "i-lucide-plus",
  })),
);

/** A link to "#" leads to the open page, which would mark it active. */
function links(...labels: string[]): NavigationMenuItem[] {
  return labels.map((label) => ({ label, to: "#", active: false }));
}
</script>

<template>
  <USidebar v-model:open="open" rail>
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
      <SearchForm />
    </template>
    <UNavigationMenu
      v-model="openSections"
      orientation="vertical"
      :items="navMain"
      :ui="{ linkTrailingIcon: 'group-data-[state=open]:rotate-0' }"
    />
  </USidebar>
</template>
