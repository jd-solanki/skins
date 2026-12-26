<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

import SearchForm from "./SearchForm.vue";
import VersionSwitcher from "./VersionSwitcher.vue";

const open = defineModel<boolean>("open", { default: true });

const versions = ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"];

const navMain: NavigationMenuItem[][] = [
  [{ label: "Getting Started", type: "label" }, ...links("Installation", "Project Structure")],
  [
    { label: "Build Your Application", type: "label" },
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
  [
    { label: "API Reference", type: "label" },
    ...links(
      "Components",
      "File Conventions",
      "Functions",
      "next.config.js Options",
      "CLI",
      "Edge Runtime",
    ),
  ],
  [
    { label: "Architecture", type: "label" },
    ...links(
      "Accessibility",
      "Fast Refresh",
      "Next.js Compiler",
      "Supported Browsers",
      "Turbopack",
    ),
  ],
];

/** A link to "#" leads to the open page, which would mark it active. */
function links(...labels: string[]): NavigationMenuItem[] {
  return labels.map((label) => ({ label, to: "#", active: false }));
}
</script>

<template>
  <USidebar v-model:open="open" rail>
    <template #header>
      <VersionSwitcher :versions="versions" :default-version="versions[0]!" />
      <SearchForm />
    </template>
    <UNavigationMenu
      v-for="(items, index) in navMain"
      :key="index"
      orientation="vertical"
      :items="items"
    />
  </USidebar>
</template>
