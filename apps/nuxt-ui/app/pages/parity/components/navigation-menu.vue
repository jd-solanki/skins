<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const demoItems: NavigationMenuItem[] = [
  {
    label: "Getting started",
    ui: { content: "w-auto", childList: "w-96" },
    children: [
      {
        label: "Introduction",
        description: "Re-usable components built with Tailwind CSS.",
        to: "/docs",
      },
      {
        label: "Installation",
        description: "How to install dependencies and structure your app.",
        to: "/docs/installation",
      },
      {
        label: "Typography",
        description: "Styles for headings, paragraphs, lists...etc",
        to: "/docs/primitives/typography",
      },
    ],
  },
  {
    label: "Components",
    ui: {
      item: "hidden md:flex",
      content: "w-auto",
      childList: "w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]",
    },
    children: [
      {
        label: "Alert Dialog",
        description:
          "A modal dialog that interrupts the user with important content and expects a response.",
        to: "/docs/primitives/alert-dialog",
      },
      {
        label: "Hover Card",
        description: "For sighted users to preview content available behind a link.",
        to: "/docs/primitives/hover-card",
      },
      {
        label: "Progress",
        description:
          "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
        to: "/docs/primitives/progress",
      },
      {
        label: "Scroll-area",
        description: "Visually or semantically separates content.",
        to: "/docs/primitives/scroll-area",
      },
      {
        label: "Tabs",
        description:
          "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
        to: "/docs/primitives/tabs",
      },
      {
        label: "Tooltip",
        description:
          "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
        to: "/docs/primitives/tooltip",
      },
    ],
  },
  {
    label: "With Icon",
    ui: { content: "w-auto", childList: "w-[200px]" },
    children: [
      { label: "Backlog", icon: "i-lucide-circle-alert", to: "#", active: false },
      { label: "To Do", icon: "i-lucide-circle-dashed", to: "#", active: false },
      { label: "Done", icon: "i-lucide-circle-check", to: "#", active: false },
    ],
  },
  { label: "Docs", to: "/docs" },
];

const activeItems: NavigationMenuItem[] = [
  { label: "Home", to: "/parity/components/card", active: true },
  {
    label: "Issues",
    ui: { content: "w-auto", childList: "w-[200px]" },
    children: [
      {
        label: "Backlog",
        icon: "i-lucide-circle-alert",
        to: "/parity/components/alert",
        active: true,
      },
      { label: "Done", icon: "i-lucide-circle-check", to: "/parity/components/checkbox" },
    ],
  },
];

const iconItems: NavigationMenuItem[] = [
  { label: "Home", icon: "i-lucide-house", to: "/parity/components/card" },
  { label: "Docs", icon: "i-lucide-book-open", to: "/parity/components/button" },
];

const disabledItems: NavigationMenuItem[] = [
  {
    label: "Products",
    disabled: true,
    ui: { content: "w-auto", childList: "w-[200px]" },
    children: [{ label: "Analytics", to: "/parity/components/card" }],
  },
  { label: "Docs", to: "/parity/components/button" },
];

const alignItems: NavigationMenuItem[] = [
  {
    label: "Resources",
    ui: { content: "w-auto", childList: "w-[200px]" },
    children: [
      { label: "Blog", to: "/parity/components/card" },
      { label: "Changelog", to: "/parity/components/badge" },
    ],
  },
];
</script>

<template>
  <ParityPage slug="navigation-menu">
    <ParityExample name="Demo" docs="navigation-menu-demo">
      <UNavigationMenu content-orientation="vertical" :items="demoItems" />
    </ParityExample>
    <ParityExample name="Active">
      <UNavigationMenu content-orientation="vertical" :items="activeItems" />
    </ParityExample>
    <ParityExample name="Link Icon">
      <UNavigationMenu content-orientation="vertical" :items="iconItems" />
    </ParityExample>
    <ParityExample name="Disabled">
      <UNavigationMenu content-orientation="vertical" :items="disabledItems" />
    </ParityExample>
    <ParityExample name="Align End">
      <div class="flex justify-end">
        <UNavigationMenu
          content-orientation="vertical"
          :viewport="{ align: 'end' }"
          :items="alignItems"
        />
      </div>
    </ParityExample>
  </ParityPage>
</template>
