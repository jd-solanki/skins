<script setup lang="ts">
import type { BreadcrumbItem, DropdownMenuItem } from "@nuxt/ui";

const page = { label: "Breadcrumb" };
const basicItems: BreadcrumbItem[] = [
  { label: "Home", to: "#" },
  { label: "Components", to: "#" },
  page,
];
const separatorItems: BreadcrumbItem[] = [
  { label: "Home", to: "/" },
  { label: "Components", to: "/parity/components" },
  page,
];
const collapsedItems: BreadcrumbItem[] = [
  { label: "Home", to: "/" },
  { icon: "i-lucide-ellipsis" },
  { label: "Components", to: "/docs/components" },
  page,
];
const linkItems: BreadcrumbItem[] = [
  { label: "Home", to: "#link-component" },
  { label: "Components", to: "#link-component" },
  page,
];
const itemsWithIcon: BreadcrumbItem[] = [
  { label: "Home", icon: "i-lucide-house", to: "#home" },
  { label: "Components", icon: "i-lucide-folder" },
];

const menuItems: DropdownMenuItem[] = [
  { label: "Documentation" },
  { label: "Themes" },
  { label: "GitHub" },
];
// Written out, because TypeScript finds the slot name only in one literal.
const demoItems = [
  { label: "Home", to: "#" },
  { slot: "menu" as const },
  { label: "Components", to: "#" },
  { label: "Breadcrumb" },
] satisfies BreadcrumbItem[];
const dropdownItems = [
  { label: "Home", to: "/" },
  { label: "Components", slot: "menu" as const },
  { label: "Breadcrumb" },
] satisfies BreadcrumbItem[];
</script>

<template>
  <ParityPage slug="breadcrumb">
    <ParityExample name="Demo" docs="breadcrumb-demo">
      <UBreadcrumb :items="demoItems">
        <template #menu>
          <UDropdownMenu :items="menuItems">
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
    </ParityExample>
    <ParityExample name="Basic" docs="breadcrumb-basic">
      <UBreadcrumb :items="basicItems" />
    </ParityExample>
    <ParityExample name="Custom separator" docs="breadcrumb-separator">
      <UBreadcrumb :items="separatorItems" separator-icon="i-lucide-dot" />
    </ParityExample>
    <ParityExample name="Dropdown" docs="breadcrumb-dropdown">
      <UBreadcrumb :items="dropdownItems" separator-icon="i-lucide-dot">
        <template #menu="{ item }">
          <UDropdownMenu :items="menuItems">
            <button class="flex items-center gap-1">
              {{ item.label }}
              <UIcon name="i-lucide-chevron-down" class="size-3.5" />
            </button>
          </UDropdownMenu>
        </template>
      </UBreadcrumb>
    </ParityExample>
    <ParityExample name="Collapsed" docs="breadcrumb-ellipsis">
      <UBreadcrumb :items="collapsedItems" />
    </ParityExample>
    <ParityExample name="Link component" docs="breadcrumb-link">
      <UBreadcrumb :items="linkItems" />
    </ParityExample>
    <ParityExample name="With Icon">
      <UBreadcrumb :items="itemsWithIcon" />
    </ParityExample>
  </ParityPage>
</template>
