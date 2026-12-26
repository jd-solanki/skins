<script setup lang="ts">
import type { ContextMenuItem } from "@nuxt/ui";

const triggerClass =
  "flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm";

const bookmarks = ref(true);
const urls = ref(false);

const defaultItems: ContextMenuItem[] = [
  { label: "Back" },
  { label: "Forward", disabled: true },
  { label: "Reload" },
];

const iconItems: ContextMenuItem[] = [
  { label: "Copy", icon: "i-lucide-copy" },
  { label: "Cut", icon: "i-lucide-scissors" },
  { label: "Paste", icon: "i-lucide-clipboard-paste", disabled: true },
  { type: "separator" },
  { label: "Delete", icon: "i-lucide-trash", color: "error" },
];

const shortcutItems: ContextMenuItem[] = [
  { label: "Back", kbds: ["command", "["] },
  { label: "Forward", kbds: ["command", "]"], disabled: true },
  { label: "Reload", kbds: ["command", "r"] },
];

const checkboxItems = computed<ContextMenuItem[]>(() => [
  { type: "label", label: "View" },
  {
    type: "checkbox",
    label: "Show Bookmarks Bar",
    checked: bookmarks.value,
    onUpdateChecked: (value) => (bookmarks.value = value),
  },
  {
    type: "checkbox",
    label: "Show Full URLs",
    checked: urls.value,
    onUpdateChecked: (value) => (urls.value = value),
  },
  { type: "checkbox", label: "Show Developer Tools", checked: true, disabled: true },
]);

const submenuItems: ContextMenuItem[] = [
  { label: "Copy", kbds: ["command", "c"] },
  {
    label: "More Tools",
    children: [
      { label: "Save Page..." },
      { label: "Create Shortcut..." },
      { type: "separator" },
      { label: "Delete", color: "error" },
    ],
  },
  { label: "Reload" },
];
</script>

<template>
  <ComponentPage slug="context-menu">
    <Example name="Default">
      <UContextMenu :items="defaultItems">
        <div :class="triggerClass">Right click here</div>
      </UContextMenu>
    </Example>
    <Example name="Icons">
      <UContextMenu :items="iconItems">
        <div :class="triggerClass">Right click here</div>
      </UContextMenu>
    </Example>
    <Example name="Shortcuts">
      <UContextMenu :items="shortcutItems">
        <div :class="triggerClass">Right click here</div>
      </UContextMenu>
    </Example>
    <Example name="Checkboxes">
      <UContextMenu :items="checkboxItems">
        <div :class="triggerClass">Right click here</div>
      </UContextMenu>
    </Example>
    <Example name="Submenu">
      <UContextMenu :items="submenuItems">
        <div :class="triggerClass">Right click here</div>
      </UContextMenu>
    </Example>
    <Example
      name="Radio Group"
      no-counterpart="Nuxt UI's menu has no radio item. Checkbox items with one checked stand in for it."
    />
    <Example
      name="Side"
      no-counterpart="Nuxt UI's context menu has no side option: it opens to the right of the pointer, or to the left when there is no room."
    />
  </ComponentPage>
</template>
