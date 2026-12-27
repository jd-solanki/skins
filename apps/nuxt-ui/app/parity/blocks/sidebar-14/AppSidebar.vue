<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const open = defineModel<boolean>("open");

/** A link to "#" leads to the open page, which would mark it active. */
const link = { to: "#", active: false };

const items: NavigationMenuItem[] = [
  { label: "Table of Contents", type: "label" },
  section("Getting Started", ["Installation", "Project Structure"]),
  section("Build Your Application", [
    "Routing",
    "Data Fetching",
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
  ]),
  section("API Reference", [
    "Components",
    "File Conventions",
    "Functions",
    "next.config.js Options",
    "CLI",
    "Edge Runtime",
  ]),
  section("Architecture", [
    "Accessibility",
    "Fast Refresh",
    "Next.js Compiler",
    "Supported Browsers",
    "Turbopack",
  ]),
  section("Community", ["Contribution Guide"]),
];

function section(label: string, pages: string[]): NavigationMenuItem {
  return {
    label,
    ...link,
    class: "font-medium",
    defaultOpen: true,
    children: pages.map((page) => ({ label: page, to: "#", active: page === "Data Fetching" })),
  };
}
</script>

<!-- The sections always stay open, so the toggle that Nuxt UI adds to them is left out. -->
<template>
  <USidebar v-model:open="open" side="right" rail>
    <UNavigationMenu orientation="vertical" :items="items" :ui="{ linkTrailing: 'hidden' }" />
  </USidebar>
</template>
