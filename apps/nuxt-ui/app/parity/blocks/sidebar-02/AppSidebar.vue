<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

import SearchForm from "./SearchForm.vue";
import VersionSwitcher from "./VersionSwitcher.vue";

const open = defineModel<boolean>("open", { default: true });

const versions = ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"];

const navMain: { title: string; items: NavigationMenuItem[] }[] = [
  { title: "Getting Started", items: links("Installation", "Project Structure") },
  {
    title: "Build Your Application",
    items: [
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
    title: "API Reference",
    items: links(
      "Components",
      "File Conventions",
      "Functions",
      "next.config.js Options",
      "CLI",
      "Edge Runtime",
    ),
  },
  {
    title: "Architecture",
    items: links(
      "Accessibility",
      "Fast Refresh",
      "Next.js Compiler",
      "Supported Browsers",
      "Turbopack",
    ),
  },
  { title: "Community", items: links("Contribution Guide") },
];

/** A link to "#" leads to the open page, which would mark it active. */
function links(...labels: string[]): NavigationMenuItem[] {
  return labels.map((label) => ({ label, to: "#", active: false }));
}
</script>

<template>
  <!-- shadcn/ui's block takes the gap between its groups away, which leaves their padding. -->
  <USidebar v-model:open="open" rail :ui="{ body: 'gap-4' }">
    <template #header>
      <VersionSwitcher :versions="versions" :default-version="versions[0]!" />
      <SearchForm />
    </template>
    <UCollapsible
      v-for="group in navMain"
      :key="group.title"
      :title="group.title"
      default-open
      class="group/collapsible"
    >
      <UButton
        block
        color="neutral"
        variant="ghost"
        :label="group.title"
        trailing-icon="i-lucide-chevron-right"
        class="text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        :ui="{
          trailingIcon: 'transition-transform group-data-[state=open]/collapsible:rotate-90',
        }"
      />
      <template #content>
        <UNavigationMenu orientation="vertical" :items="group.items" />
      </template>
    </UCollapsible>
  </USidebar>
</template>
