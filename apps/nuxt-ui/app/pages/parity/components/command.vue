<script setup lang="ts">
import type { CommandPaletteGroup } from "@nuxt/ui";

import CommandDialog from "~/parity/examples/command/CommandDialog.vue";

const settings: CommandPaletteGroup = {
  id: "settings",
  label: "Settings",
  items: [
    { label: "Profile", icon: "i-lucide-user", kbds: ["command", "p"] },
    { label: "Billing", icon: "i-lucide-credit-card", kbds: ["command", "b"] },
    { label: "Settings", icon: "i-lucide-settings", kbds: ["command", "s"] },
  ],
};

const demoGroups: CommandPaletteGroup[] = [
  {
    id: "suggestions",
    label: "Suggestions",
    items: [
      { label: "Calendar", icon: "i-lucide-calendar" },
      { label: "Search Emoji", icon: "i-lucide-face-slightly-smiling" },
      { label: "Calculator", icon: "i-lucide-calculator", disabled: true },
    ],
  },
  settings,
];

const basicGroups: CommandPaletteGroup[] = [
  {
    id: "suggestions",
    label: "Suggestions",
    items: [{ label: "Calendar" }, { label: "Search Emoji" }, { label: "Calculator" }],
  },
];

const iconGroups: CommandPaletteGroup[] = [
  {
    id: "suggestions",
    label: "Suggestions",
    items: [
      { label: "Calendar", icon: "i-lucide-calendar" },
      { label: "Search Emoji", icon: "i-lucide-face-slightly-smiling" },
      { label: "Calculator", icon: "i-lucide-calculator" },
    ],
  },
  settings,
];

const scrollableGroups: CommandPaletteGroup[] = [
  {
    id: "navigation",
    label: "Navigation",
    items: [
      { label: "Home", icon: "i-lucide-house", kbds: ["command", "h"] },
      { label: "Inbox", icon: "i-lucide-inbox", kbds: ["command", "i"] },
      { label: "Documents", icon: "i-lucide-file-text", kbds: ["command", "d"] },
      { label: "Folders", icon: "i-lucide-folder", kbds: ["command", "f"] },
    ],
  },
  {
    id: "actions",
    label: "Actions",
    items: [
      { label: "New File", icon: "i-lucide-plus", kbds: ["command", "n"] },
      { label: "New Folder", icon: "i-lucide-folder-plus", kbds: ["shift", "command", "n"] },
      { label: "Copy", icon: "i-lucide-copy", kbds: ["command", "c"] },
      { label: "Cut", icon: "i-lucide-scissors", kbds: ["command", "x"] },
      { label: "Paste", icon: "i-lucide-clipboard-paste", kbds: ["command", "v"] },
      { label: "Delete", icon: "i-lucide-trash", kbds: ["backspace"] },
    ],
  },
  {
    id: "view",
    label: "View",
    items: [
      { label: "Grid View", icon: "i-lucide-layout-grid" },
      { label: "List View", icon: "i-lucide-list" },
      { label: "Zoom In", icon: "i-lucide-zoom-in", kbds: ["command", "+"] },
      { label: "Zoom Out", icon: "i-lucide-zoom-out", kbds: ["command", "-"] },
    ],
  },
  {
    id: "account",
    label: "Account",
    items: [
      { label: "Profile", icon: "i-lucide-user", kbds: ["command", "p"] },
      { label: "Billing", icon: "i-lucide-credit-card", kbds: ["command", "b"] },
      { label: "Settings", icon: "i-lucide-settings", kbds: ["command", "s"] },
      { label: "Notifications", icon: "i-lucide-bell" },
      { label: "Help & Support", icon: "i-lucide-circle-question-mark" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      { label: "Calculator", icon: "i-lucide-calculator" },
      { label: "Calendar", icon: "i-lucide-calendar" },
      { label: "Image Editor", icon: "i-lucide-image" },
      { label: "Code Editor", icon: "i-lucide-code" },
    ],
  },
];

const languages: CommandPaletteGroup[] = [
  { id: "languages", items: [{ label: "English" }, { label: "French" }, { label: "German" }] },
];
</script>

<template>
  <ParityPage slug="command">
    <ParityExample name="Demo" docs="command-demo">
      <UCommandPalette
        :groups="demoGroups"
        :autofocus="false"
        placeholder="Type a command or search..."
        class="max-w-sm rounded-lg border"
      >
        <template #empty>No results found.</template>
      </UCommandPalette>
    </ParityExample>
    <ParityExample name="Basic" docs="command-basic">
      <CommandDialog :groups="basicGroups" />
    </ParityExample>
    <ParityExample name="Shortcuts" docs="command-shortcuts">
      <CommandDialog :groups="[settings]" />
    </ParityExample>
    <ParityExample name="Groups" docs="command-groups">
      <CommandDialog :groups="iconGroups" />
    </ParityExample>
    <ParityExample name="Scrollable" docs="command-scrollable">
      <CommandDialog :groups="scrollableGroups" />
    </ParityExample>
    <ParityExample name="Checked">
      <UCommandPalette
        :groups="languages"
        :default-value="{ label: 'English' }"
        :autofocus="false"
        placeholder="Search a language..."
        class="max-w-sm border"
      >
        <template #empty>No results found.</template>
      </UCommandPalette>
    </ParityExample>
  </ParityPage>
</template>
