<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";

import DropdownMenuComplex from "~/parity/examples/dropdown-menu/Complex.vue";

const demoItems: DropdownMenuItem[] = [
  { type: "label", label: "My Account" },
  { label: "Profile", kbds: ["shift", "command", "p"] },
  { label: "Billing", kbds: ["command", "b"] },
  { label: "Settings", kbds: ["command", "s"] },
  { type: "separator" },
  { label: "Team" },
  {
    label: "Invite users",
    children: [
      { label: "Email" },
      { label: "Message" },
      { type: "separator" },
      { label: "More..." },
    ],
  },
  { label: "New Team", kbds: ["command", "+", "t"] },
  { type: "separator" },
  { label: "GitHub" },
  { label: "Support" },
  { label: "API", disabled: true },
  { type: "separator" },
  { label: "Log out", kbds: ["shift", "command", "q"] },
];

const basicItems: DropdownMenuItem[] = [
  { type: "label", label: "My Account" },
  { label: "Profile" },
  { label: "Billing" },
  { label: "Settings" },
  { type: "separator" },
  { label: "GitHub" },
  { label: "Support" },
  { label: "API", disabled: true },
];

const submenuItems: DropdownMenuItem[] = [
  { label: "Team" },
  {
    label: "Invite users",
    children: [
      { label: "Email" },
      { label: "Message" },
      {
        label: "More options",
        children: [
          { label: "Calendly" },
          { label: "Slack" },
          { type: "separator" },
          { label: "Webhook" },
        ],
      },
      { type: "separator" },
      { label: "Advanced..." },
    ],
  },
  { label: "New Team", kbds: ["command", "+", "t"] },
];

const shortcutItems: DropdownMenuItem[] = [
  { type: "label", label: "My Account" },
  { label: "Profile", kbds: ["shift", "command", "p"] },
  { label: "Billing", kbds: ["command", "b"] },
  { label: "Settings", kbds: ["command", "s"] },
  { type: "separator" },
  { label: "Log out", kbds: ["shift", "command", "q"] },
];

const iconItems: DropdownMenuItem[] = [
  { label: "Profile", icon: "i-lucide-user" },
  { label: "Billing", icon: "i-lucide-credit-card" },
  { label: "Settings", icon: "i-lucide-settings" },
  { type: "separator" },
  { label: "Log out", icon: "i-lucide-log-out", color: "error" },
];

const showStatusBar = ref(true);
const showPanel = ref(false);
const checkboxItems = computed<DropdownMenuItem[]>(() => [
  { type: "label", label: "Appearance" },
  checkbox("Status Bar", showStatusBar),
  { type: "checkbox", label: "Activity Bar", disabled: true },
  checkbox("Panel", showPanel),
]);

const email = ref(true);
const sms = ref(false);
const push = ref(true);
const checkboxIconItems = computed<DropdownMenuItem[]>(() => [
  { type: "label", label: "Notification Preferences" },
  checkbox("Email notifications", email, "i-lucide-mail"),
  checkbox("SMS notifications", sms, "i-lucide-message-square"),
  checkbox("Push notifications", push, "i-lucide-bell"),
]);

const position = ref("bottom");
const radioItems = computed<DropdownMenuItem[]>(() => [
  { type: "label", label: "Panel Position" },
  radio("Top", "top", position),
  radio("Bottom", "bottom", position),
  radio("Right", "right", position),
]);

const paymentMethod = ref("card");
const radioIconItems = computed<DropdownMenuItem[]>(() => [
  { type: "label", label: "Select Payment Method" },
  radio("Credit Card", "card", paymentMethod, "i-lucide-credit-card"),
  radio("PayPal", "paypal", paymentMethod, "i-lucide-wallet"),
  radio("Bank Transfer", "bank", paymentMethod, "i-lucide-building-2"),
]);

const destructiveItems: DropdownMenuItem[] = [
  { label: "Edit", icon: "i-lucide-pencil" },
  { label: "Share", icon: "i-lucide-share" },
  { type: "separator" },
  { label: "Delete", icon: "i-lucide-trash", color: "error" },
];

const avatarItems: DropdownMenuItem[] = [
  { label: "Account", icon: "i-lucide-badge-check" },
  { label: "Billing", icon: "i-lucide-credit-card" },
  { label: "Notifications", icon: "i-lucide-bell" },
  { type: "separator" },
  { label: "Sign Out", icon: "i-lucide-log-out" },
];

const longTextItems: DropdownMenuItem[] = [
  { label: "Invite people to the workspace", icon: "i-lucide-user" },
  { label: "Copy the link" },
  { type: "checkbox", label: "Notify all members", checked: true },
  { type: "checkbox", label: "Notify all owners" },
];

function checkbox(label: string, checked: Ref<boolean>, icon?: string): DropdownMenuItem {
  return {
    type: "checkbox",
    label,
    icon,
    checked: checked.value,
    onUpdateChecked: (value) => (checked.value = value),
  };
}

/** Nuxt UI's menu has no radio item: checkboxes that share one value look and act the same. */
function radio(
  label: string,
  value: string,
  selected: Ref<string>,
  icon?: string,
): DropdownMenuItem {
  return {
    type: "checkbox",
    label,
    icon,
    checked: selected.value === value,
    onUpdateChecked: () => (selected.value = value),
  };
}
</script>

<template>
  <ParityPage slug="dropdown-menu">
    <ParityExample name="Demo" docs="dropdown-menu-demo">
      <UDropdownMenu :items="demoItems" :ui="{ content: 'w-40' }">
        <UButton color="neutral" variant="outline" label="Open" />
      </UDropdownMenu>
    </ParityExample>
    <ParityExample name="Basic" docs="dropdown-menu-basic">
      <UDropdownMenu :items="basicItems">
        <UButton color="neutral" variant="outline" label="Open" />
      </UDropdownMenu>
    </ParityExample>
    <ParityExample name="Submenu" docs="dropdown-menu-submenu">
      <UDropdownMenu :items="submenuItems">
        <UButton color="neutral" variant="outline" label="Open" />
      </UDropdownMenu>
    </ParityExample>
    <ParityExample name="Shortcuts" docs="dropdown-menu-shortcuts">
      <UDropdownMenu :items="shortcutItems">
        <UButton color="neutral" variant="outline" label="Open" />
      </UDropdownMenu>
    </ParityExample>
    <ParityExample name="Icons" docs="dropdown-menu-icons">
      <UDropdownMenu :items="iconItems">
        <UButton color="neutral" variant="outline" label="Open" />
      </UDropdownMenu>
    </ParityExample>
    <ParityExample name="Checkboxes" docs="dropdown-menu-checkboxes">
      <UDropdownMenu :items="checkboxItems" :ui="{ content: 'w-40' }">
        <UButton color="neutral" variant="outline" label="Open" />
      </UDropdownMenu>
    </ParityExample>
    <ParityExample name="Checkboxes Icons" docs="dropdown-menu-checkboxes-icons">
      <UDropdownMenu :items="checkboxIconItems" :ui="{ content: 'w-48' }">
        <UButton color="neutral" variant="outline" label="Notifications" />
      </UDropdownMenu>
    </ParityExample>
    <ParityExample name="Radio Group" docs="dropdown-menu-radio-group">
      <UDropdownMenu :items="radioItems" :ui="{ content: 'w-32' }">
        <UButton color="neutral" variant="outline" label="Open" />
      </UDropdownMenu>
    </ParityExample>
    <ParityExample name="Radio Icons" docs="dropdown-menu-radio-icons">
      <UDropdownMenu :items="radioIconItems" :ui="{ content: 'min-w-56' }">
        <UButton color="neutral" variant="outline" label="Payment Method" />
      </UDropdownMenu>
    </ParityExample>
    <ParityExample name="Destructive" docs="dropdown-menu-destructive">
      <UDropdownMenu :items="destructiveItems">
        <UButton color="neutral" variant="outline" label="Actions" />
      </UDropdownMenu>
    </ParityExample>
    <ParityExample name="Avatar" docs="dropdown-menu-avatar">
      <div class="flex justify-center">
        <UDropdownMenu :items="avatarItems" :content="{ align: 'end' }">
          <UButton color="neutral" variant="ghost" square class="rounded-full">
            <UAvatar src="https://github.com/shadcn.png" alt="shadcn" text="LR" />
          </UButton>
        </UDropdownMenu>
      </div>
    </ParityExample>
    <ParityExample name="Complex" docs="dropdown-menu-complex">
      <DropdownMenuComplex />
    </ParityExample>
    <ParityExample name="Long Text">
      <UDropdownMenu :items="longTextItems">
        <UButton color="neutral" variant="outline" label="Open" />
      </UDropdownMenu>
    </ParityExample>
  </ParityPage>
</template>
