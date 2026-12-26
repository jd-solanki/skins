<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";

const statusBar = ref(true);
const panel = ref(false);
const email = ref(true);
const sms = ref(false);
const push = ref(true);

function checkbox(label: string, checked: Ref<boolean>, icon?: string): DropdownMenuItem {
  return {
    type: "checkbox",
    label,
    icon,
    checked: checked.value,
    onUpdateChecked: (value) => (checked.value = value),
  };
}

const defaultItems: DropdownMenuItem[] = [
  { type: "label", label: "My Account" },
  { label: "Profile" },
  { label: "Billing" },
  { label: "Settings" },
  { type: "separator" },
  { label: "GitHub" },
  { label: "Support" },
  { label: "API", disabled: true },
];

const iconItems: DropdownMenuItem[] = [
  { label: "Profile", icon: "i-lucide-user" },
  { label: "Billing", icon: "i-lucide-credit-card" },
  { label: "Settings", icon: "i-lucide-settings", disabled: true },
  { type: "separator" },
  { label: "Log out", icon: "i-lucide-log-out", color: "error" },
];

const shortcutItems: DropdownMenuItem[] = [
  { type: "label", label: "My Account" },
  { label: "Profile", kbds: ["shift", "command", "p"] },
  { label: "Billing", kbds: ["command", "b"] },
  { type: "separator" },
  { label: "Log out", kbds: ["shift", "command", "q"] },
];

const destructiveItems: DropdownMenuItem[] = [
  { label: "Edit", icon: "i-lucide-pencil" },
  { label: "Share", icon: "i-lucide-share" },
  { type: "separator" },
  { label: "Delete", icon: "i-lucide-trash", color: "error" },
];

const checkboxItems = computed<DropdownMenuItem[]>(() => [
  { type: "label", label: "Appearance" },
  checkbox("Status Bar", statusBar),
  { type: "checkbox", label: "Activity Bar", disabled: true },
  checkbox("Panel", panel),
]);

const checkboxIconItems = computed<DropdownMenuItem[]>(() => [
  { type: "label", label: "Notification Preferences" },
  checkbox("Email notifications", email, "i-lucide-mail"),
  checkbox("SMS notifications", sms, "i-lucide-message-square"),
  checkbox("Push notifications", push, "i-lucide-bell"),
]);

const submenuItems: DropdownMenuItem[] = [
  { label: "Team" },
  {
    label: "Invite users",
    children: [
      { label: "Email" },
      { label: "Message" },
      { label: "More options", children: [{ label: "Calendly" }, { label: "Slack" }] },
      { type: "separator" },
      { label: "Advanced..." },
    ],
  },
  { label: "New Team", kbds: ["command", "t"] },
];

const longTextItems: DropdownMenuItem[] = [
  { label: "Invite people to the workspace", icon: "i-lucide-user" },
  { label: "Copy the link" },
  { type: "checkbox", label: "Notify all members", checked: true },
  { type: "checkbox", label: "Notify all owners" },
];
</script>

<template>
  <ComponentPage slug="dropdown-menu">
    <Example name="Default">
      <UDropdownMenu :items="defaultItems">
        <UButton color="neutral" variant="outline" label="Open" />
      </UDropdownMenu>
    </Example>
    <Example name="Icons">
      <UDropdownMenu :items="iconItems">
        <UButton color="neutral" variant="outline" label="Open" />
      </UDropdownMenu>
    </Example>
    <Example name="Shortcuts">
      <UDropdownMenu :items="shortcutItems">
        <UButton color="neutral" variant="outline" label="Open" />
      </UDropdownMenu>
    </Example>
    <Example name="Destructive">
      <UDropdownMenu :items="destructiveItems">
        <UButton color="neutral" variant="outline" label="Actions" />
      </UDropdownMenu>
    </Example>
    <Example name="Checkboxes">
      <UDropdownMenu :items="checkboxItems" :ui="{ content: 'w-40' }">
        <UButton color="neutral" variant="outline" label="Open" />
      </UDropdownMenu>
    </Example>
    <Example name="Checkboxes With Icons">
      <UDropdownMenu :items="checkboxIconItems" :ui="{ content: 'w-48' }">
        <UButton color="neutral" variant="outline" label="Notifications" />
      </UDropdownMenu>
    </Example>
    <Example
      name="Radio Group"
      no-counterpart="Nuxt UI's menu has no radio item. Checkbox items with one checked stand in for it."
    />
    <Example name="Submenu">
      <UDropdownMenu :items="submenuItems">
        <UButton color="neutral" variant="outline" label="Open" />
      </UDropdownMenu>
    </Example>
    <Example name="Long Text">
      <UDropdownMenu :items="longTextItems">
        <UButton color="neutral" variant="outline" label="Open" />
      </UDropdownMenu>
    </Example>
  </ComponentPage>
</template>
