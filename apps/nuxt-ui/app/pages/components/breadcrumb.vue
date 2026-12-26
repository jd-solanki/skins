<script setup lang="ts">
import type { BreadcrumbItem } from "@nuxt/ui";

const home = { label: "Home", to: "#home" };
const page = { label: "Breadcrumb" };

const items: BreadcrumbItem[] = [home, { label: "Components", to: "#components" }, page];

const itemsWithIcon: BreadcrumbItem[] = [
  { ...home, icon: "i-lucide-house" },
  { label: "Components", icon: "i-lucide-folder" },
];

const itemsWithEllipsis: BreadcrumbItem[] = [home, { icon: "i-lucide-ellipsis" }, page];

// Written out, because TypeScript finds the slot name only in one literal.
const itemsWithDropdown = [
  { label: "Home", to: "#home" },
  {
    slot: "dropdown" as const,
    children: [{ label: "Documentation" }, { label: "Themes" }, { label: "GitHub" }],
  },
  { label: "Breadcrumb" },
] satisfies BreadcrumbItem[];
</script>

<template>
  <ComponentPage slug="breadcrumb">
    <Example name="Default">
      <UBreadcrumb :items="items" />
    </Example>
    <Example name="Custom Separator">
      <UBreadcrumb :items="items" separator-icon="i-lucide-dot" />
    </Example>
    <Example name="With Icon">
      <UBreadcrumb :items="itemsWithIcon" />
    </Example>
    <Example name="Ellipsis">
      <UBreadcrumb :items="itemsWithEllipsis" />
    </Example>
    <Example name="Dropdown">
      <UBreadcrumb :items="itemsWithDropdown">
        <template #dropdown="{ item }">
          <UDropdownMenu :items="item.children">
            <UButton
              size="sm"
              color="neutral"
              variant="ghost"
              icon="i-lucide-ellipsis"
              aria-label="Toggle menu"
            />
          </UDropdownMenu>
        </template>
      </UBreadcrumb>
    </Example>
  </ComponentPage>
</template>
