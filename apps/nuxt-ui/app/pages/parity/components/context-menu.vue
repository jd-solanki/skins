<script setup lang="ts">
import type { ContextMenuItem } from "@nuxt/ui";

import ContextMenuArea from "~/parity/examples/context-menu/ContextMenuArea.vue";

const separator: ContextMenuItem = { type: "separator" };

const historyItems: ContextMenuItem[] = [
  { label: "Back", kbds: ["command", "["] },
  { label: "Forward", kbds: ["command", "]"], disabled: true },
  { label: "Reload", kbds: ["command", "r"] },
];

const toolItems: ContextMenuItem[] = [
  { label: "Save Page..." },
  { label: "Create Shortcut..." },
  { label: "Name Window..." },
  separator,
  { label: "Developer Tools" },
  separator,
  { label: "Delete", color: "error" },
];

const demoItems: ContextMenuItem[] = [
  ...historyItems,
  { label: "More Tools", children: toolItems, ui: { content: "w-44" } },
  separator,
  { type: "checkbox", label: "Show Bookmarks", checked: true },
  { type: "checkbox", label: "Show Full URLs" },
  separator,
  { type: "label", label: "People" },
  { type: "checkbox", label: "Pedro Duarte", checked: true },
  { type: "checkbox", label: "Colm Tuite" },
];

const basicItems: ContextMenuItem[] = [
  { label: "Back" },
  { label: "Forward", disabled: true },
  { label: "Reload" },
];

const submenuItems: ContextMenuItem[] = [
  { label: "Copy", kbds: ["command", "c"] },
  { label: "Cut", kbds: ["command", "x"] },
  { label: "More Tools", children: toolItems },
];

const shortcutItems: ContextMenuItem[] = [
  ...historyItems,
  separator,
  { label: "Save", kbds: ["command", "s"] },
  { label: "Save As...", kbds: ["shift", "command", "s"] },
];

const groupItems: ContextMenuItem[] = [
  { type: "label", label: "File" },
  { label: "New File", kbds: ["command", "n"] },
  { label: "Open File", kbds: ["command", "o"] },
  { label: "Save", kbds: ["command", "s"] },
  separator,
  { type: "label", label: "Edit" },
  { label: "Undo", kbds: ["command", "z"] },
  { label: "Redo", kbds: ["shift", "command", "z"] },
  separator,
  { label: "Cut", kbds: ["command", "x"] },
  { label: "Copy", kbds: ["command", "c"] },
  { label: "Paste", kbds: ["command", "v"] },
  separator,
  { label: "Delete", kbds: ["backspace"], color: "error" },
];

const iconItems: ContextMenuItem[] = [
  { label: "Copy", icon: "i-lucide-copy" },
  { label: "Cut", icon: "i-lucide-scissors" },
  { label: "Paste", icon: "i-lucide-clipboard-paste" },
  separator,
  { label: "Delete", icon: "i-lucide-trash", color: "error" },
];

/** Keeps the menu open after a choice, as shadcn/ui's does. */
const keepOpen = (event: Event) => event.preventDefault();

const views = ref(["Show Bookmarks Bar", "Show Developer Tools"]);
const checkboxItems = computed<ContextMenuItem[]>(() =>
  ["Show Bookmarks Bar", "Show Full URLs", "Show Developer Tools"].map((label) => ({
    type: "checkbox",
    label,
    checked: views.value.includes(label),
    onSelect: keepOpen,
    onUpdateChecked: (checked) => {
      views.value = checked
        ? [...views.value, label]
        : views.value.filter((view) => view !== label);
    },
  })),
);

/** Nuxt UI's menu has no radio item. A checkbox that cannot be unchecked stands in for one. */
function radioItems(selected: Ref<string>, labels: string[]): ContextMenuItem[] {
  return labels.map((label) => ({
    type: "checkbox",
    label,
    checked: selected.value === label,
    onSelect: keepOpen,
    onUpdateChecked: () => (selected.value = label),
  }));
}

const user = ref("Pedro Duarte");
const theme = ref("Light");
const radioGroups = computed<ContextMenuItem[]>(() => [
  { type: "label", label: "People" },
  ...radioItems(user, ["Pedro Duarte", "Colm Tuite"]),
  separator,
  { type: "label", label: "Theme" },
  ...radioItems(theme, ["Light", "Dark", "System"]),
]);

const destructiveItems: ContextMenuItem[] = [
  { label: "Edit", icon: "i-lucide-pencil" },
  { label: "Share", icon: "i-lucide-share" },
  separator,
  { label: "Delete", icon: "i-lucide-trash", color: "error" },
];

const sideItems: ContextMenuItem[] = [{ label: "Back" }, { label: "Forward" }, { label: "Reload" }];

const disabledCheckboxItems: ContextMenuItem[] = [
  { type: "label", label: "View" },
  { type: "checkbox", label: "Show Full URLs" },
  { type: "checkbox", label: "Show Developer Tools", checked: true, disabled: true },
];
</script>

<template>
  <ParityPage slug="context-menu">
    <ParityExample name="Demo" docs="context-menu-demo">
      <UContextMenu :items="demoItems" :ui="{ content: 'w-48' }">
        <ContextMenuArea />
      </UContextMenu>
    </ParityExample>
    <ParityExample name="Basic" docs="context-menu-basic">
      <UContextMenu :items="basicItems">
        <ContextMenuArea />
      </UContextMenu>
    </ParityExample>
    <ParityExample name="Submenu" docs="context-menu-submenu">
      <UContextMenu :items="submenuItems">
        <ContextMenuArea />
      </UContextMenu>
    </ParityExample>
    <ParityExample name="Shortcuts" docs="context-menu-shortcuts">
      <UContextMenu :items="shortcutItems">
        <ContextMenuArea />
      </UContextMenu>
    </ParityExample>
    <ParityExample name="Groups" docs="context-menu-groups">
      <UContextMenu :items="groupItems">
        <ContextMenuArea />
      </UContextMenu>
    </ParityExample>
    <ParityExample name="Icons" docs="context-menu-icons">
      <UContextMenu :items="iconItems">
        <ContextMenuArea />
      </UContextMenu>
    </ParityExample>
    <ParityExample name="Checkboxes" docs="context-menu-checkboxes">
      <UContextMenu :items="checkboxItems">
        <ContextMenuArea />
      </UContextMenu>
    </ParityExample>
    <ParityExample name="Radio" docs="context-menu-radio">
      <UContextMenu :items="radioGroups">
        <ContextMenuArea />
      </UContextMenu>
    </ParityExample>
    <ParityExample name="Destructive" docs="context-menu-destructive">
      <UContextMenu :items="destructiveItems">
        <ContextMenuArea />
      </UContextMenu>
    </ParityExample>
    <ParityExample name="Sides" docs="context-menu-sides">
      <div class="grid w-full max-w-sm grid-cols-2 gap-4">
        <UContextMenu
          v-for="side in ['top', 'right', 'bottom', 'left']"
          :key="side"
          :items="sideItems"
        >
          <ContextMenuArea :hint="`(${side})`" />
        </UContextMenu>
      </div>
    </ParityExample>
    <ParityExample name="Disabled Checkbox">
      <UContextMenu :items="disabledCheckboxItems">
        <ContextMenuArea />
      </UContextMenu>
    </ParityExample>
  </ParityPage>
</template>
