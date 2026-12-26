<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const defaultItems: NavigationMenuItem[] = [
  {
    label: "Getting started",
    ui: { content: "w-auto", childList: "w-96" },
    children: [
      {
        label: "Introduction",
        description: "Re-usable components built with Tailwind CSS.",
        to: "/components/card",
      },
      {
        label: "Installation",
        description: "How to install dependencies and structure your app.",
        to: "/components/button",
      },
      {
        label: "Typography",
        description: "Styles for headings, paragraphs, lists...etc",
        to: "/components/badge",
      },
    ],
  },
  {
    label: "Components",
    ui: { content: "w-auto", childList: "w-[600px] grid-cols-2 gap-2" },
    children: [
      {
        label: "Alert Dialog",
        description:
          "A modal dialog that interrupts the user with important content and expects a response.",
        to: "/components/alert-dialog",
      },
      {
        label: "Hover Card",
        description: "For sighted users to preview content available behind a link.",
        to: "/components/hover-card",
      },
      {
        label: "Progress",
        description:
          "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
        to: "/components/progress",
      },
      {
        label: "Scroll Area",
        description: "Visually or semantically separates content.",
        to: "/components/scroll-area",
      },
    ],
  },
  {
    label: "With Icon",
    ui: { content: "w-auto", childList: "w-[200px]" },
    children: [
      { label: "Backlog", icon: "i-lucide-circle-alert", to: "/components/alert" },
      { label: "To Do", icon: "i-lucide-circle-dashed", to: "/components/progress" },
      { label: "Done", icon: "i-lucide-circle-check", to: "/components/checkbox" },
    ],
  },
  { label: "Docs", to: "/components/button" },
];

const activeItems: NavigationMenuItem[] = [
  { label: "Home", to: "/components/card", active: true },
  {
    label: "Issues",
    ui: { content: "w-auto", childList: "w-[200px]" },
    children: [
      { label: "Backlog", icon: "i-lucide-circle-alert", to: "/components/alert", active: true },
      { label: "Done", icon: "i-lucide-circle-check", to: "/components/checkbox" },
    ],
  },
];

const iconItems: NavigationMenuItem[] = [
  { label: "Home", icon: "i-lucide-house", to: "/components/card" },
  { label: "Docs", icon: "i-lucide-book-open", to: "/components/button" },
];

const disabledItems: NavigationMenuItem[] = [
  {
    label: "Products",
    disabled: true,
    ui: { content: "w-auto", childList: "w-[200px]" },
    children: [{ label: "Analytics", to: "/components/card" }],
  },
  { label: "Docs", to: "/components/button" },
];

const alignItems: NavigationMenuItem[] = [
  {
    label: "Resources",
    ui: { content: "w-auto", childList: "w-[200px]" },
    children: [
      { label: "Blog", to: "/components/card" },
      { label: "Changelog", to: "/components/badge" },
    ],
  },
];
</script>

<template>
  <ComponentPage slug="navigation-menu">
    <Example name="Default">
      <UNavigationMenu content-orientation="vertical" :items="defaultItems" />
    </Example>
    <Example name="Active">
      <UNavigationMenu content-orientation="vertical" :items="activeItems" />
    </Example>
    <Example name="Link Icon">
      <UNavigationMenu content-orientation="vertical" :items="iconItems" />
    </Example>
    <Example name="Disabled">
      <UNavigationMenu content-orientation="vertical" :items="disabledItems" />
    </Example>
    <Example name="Align End">
      <div class="flex justify-end">
        <UNavigationMenu
          content-orientation="vertical"
          :viewport="{ align: 'end' }"
          :items="alignItems"
        />
      </div>
    </Example>
  </ComponentPage>
</template>
