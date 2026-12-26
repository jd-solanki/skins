<script setup lang="ts">
import type { CommandPaletteGroup } from "@nuxt/ui";

const open = ref(false);

const settings: CommandPaletteGroup = {
  id: "settings",
  label: "Settings",
  items: [
    { label: "Profile", icon: "i-lucide-user", kbds: ["command", "p"] },
    { label: "Billing", icon: "i-lucide-credit-card", kbds: ["command", "b"] },
    { label: "Settings", icon: "i-lucide-settings", kbds: ["command", "s"] },
  ],
};

const defaultGroups: CommandPaletteGroup[] = [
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

const languages: CommandPaletteGroup[] = [
  { id: "languages", items: [{ label: "English" }, { label: "French" }, { label: "German" }] },
];

const scrollableGroups: CommandPaletteGroup[] = ["Files", "Views", "Tools"].map((label) => ({
  id: label,
  label,
  items: Array.from({ length: 6 }, (_, index) => ({ label: `${label} command ${index + 1}` })),
}));

const dialogGroups: CommandPaletteGroup[] = [
  {
    id: "suggestions",
    label: "Suggestions",
    items: [{ label: "Calendar" }, { label: "Search Emoji" }, { label: "Calculator" }],
  },
  settings,
];
</script>

<template>
  <ComponentPage slug="command">
    <Example name="Default">
      <UCommandPalette
        :groups="defaultGroups"
        :autofocus="false"
        placeholder="Type a command or search..."
        class="max-w-sm border"
      >
        <template #empty>No results found.</template>
      </UCommandPalette>
    </Example>
    <Example name="Checked">
      <UCommandPalette
        :groups="languages"
        :default-value="{ label: 'English' }"
        :autofocus="false"
        placeholder="Search a language..."
        class="max-w-sm border"
      >
        <template #empty>No results found.</template>
      </UCommandPalette>
    </Example>
    <Example name="Scrollable">
      <UCommandPalette
        :groups="scrollableGroups"
        :autofocus="false"
        placeholder="Type a command or search..."
        class="max-w-sm border"
      >
        <template #empty>No results found.</template>
      </UCommandPalette>
    </Example>
    <Example name="Dialog">
      <UButton color="neutral" variant="outline" label="Open Menu" @click="open = true" />
      <UModal v-model:open="open">
        <template #content>
          <UCommandPalette :groups="dialogGroups" placeholder="Type a command or search...">
            <template #empty>No results found.</template>
          </UCommandPalette>
        </template>
      </UModal>
    </Example>
  </ComponentPage>
</template>
