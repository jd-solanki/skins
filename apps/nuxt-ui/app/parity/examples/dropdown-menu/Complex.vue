<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";

const notifications = reactive({ email: true, sms: false, push: true });
const theme = ref("light");

function checkbox(
  label: string,
  icon: string,
  notification: keyof typeof notifications,
): DropdownMenuItem {
  return {
    type: "checkbox",
    label,
    icon,
    checked: notifications[notification],
    onUpdateChecked: (value) => (notifications[notification] = value),
  };
}

/** Nuxt UI's menu has no radio item: checkboxes that share one value look and act the same. */
function themeRadio(label: string, icon: string, value: string): DropdownMenuItem {
  return {
    type: "checkbox",
    label,
    icon,
    checked: theme.value === value,
    onUpdateChecked: () => (theme.value = value),
  };
}

const items = computed<DropdownMenuItem[]>(() => [
  { type: "label", label: "File" },
  { label: "New File", icon: "i-lucide-file", kbds: ["command", "n"] },
  { label: "New Folder", icon: "i-lucide-folder", kbds: ["shift", "command", "n"] },
  {
    label: "Open Recent",
    icon: "i-lucide-folder-open",
    children: [
      { type: "label", label: "Recent Projects" },
      { label: "Project Alpha", icon: "i-lucide-file-code" },
      { label: "Project Beta", icon: "i-lucide-file-code" },
      {
        label: "More Projects",
        icon: "i-lucide-ellipsis",
        children: [
          { label: "Project Gamma", icon: "i-lucide-file-code" },
          { label: "Project Delta", icon: "i-lucide-file-code" },
        ],
      },
      { type: "separator" },
      { label: "Browse...", icon: "i-lucide-folder-search" },
    ],
  },
  { type: "separator" },
  { label: "Save", icon: "i-lucide-save", kbds: ["command", "s"] },
  { label: "Export", icon: "i-lucide-download", kbds: ["shift", "command", "e"] },
  { type: "separator" },
  { type: "label", label: "View" },
  checkbox("Show Sidebar", "i-lucide-eye", "email"),
  checkbox("Show Status Bar", "i-lucide-panels-top-left", "sms"),
  {
    label: "Theme",
    icon: "i-lucide-palette",
    children: [
      { type: "label", label: "Appearance" },
      themeRadio("Light", "i-lucide-sun", "light"),
      themeRadio("Dark", "i-lucide-moon", "dark"),
      themeRadio("System", "i-lucide-monitor", "system"),
    ],
  },
  { type: "separator" },
  { type: "label", label: "Account" },
  { label: "Profile", icon: "i-lucide-user", kbds: ["shift", "command", "p"] },
  { label: "Billing", icon: "i-lucide-credit-card" },
  {
    label: "Settings",
    icon: "i-lucide-settings",
    children: [
      { type: "label", label: "Preferences" },
      { label: "Keyboard Shortcuts", icon: "i-lucide-keyboard" },
      { label: "Language", icon: "i-lucide-languages" },
      {
        label: "Notifications",
        icon: "i-lucide-bell",
        children: [
          { type: "label", label: "Notification Types" },
          checkbox("Push Notifications", "i-lucide-bell", "push"),
          checkbox("Email Notifications", "i-lucide-mail", "email"),
        ],
      },
      { type: "separator" },
      { label: "Privacy & Security", icon: "i-lucide-shield" },
    ],
  },
  { type: "separator" },
  { label: "Help & Support", icon: "i-lucide-circle-question-mark" },
  { label: "Documentation", icon: "i-lucide-file-text" },
  { type: "separator" },
  {
    label: "Sign Out",
    icon: "i-lucide-log-out",
    color: "error",
    kbds: ["shift", "command", "q"],
  },
]);
</script>

<template>
  <UDropdownMenu :items="items" :ui="{ content: 'w-44' }">
    <UButton color="neutral" variant="outline" label="Complex Menu" />
  </UDropdownMenu>
</template>
