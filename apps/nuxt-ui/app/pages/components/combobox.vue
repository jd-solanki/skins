<script setup lang="ts">
import type { InputMenuItem } from "@nuxt/ui";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];

const timezones: InputMenuItem[] = [
  { type: "label", label: "Americas" },
  { label: "(GMT-5) New York" },
  { label: "(GMT-8) Los Angeles" },
  { label: "(GMT-6) Chicago" },
  { type: "separator" },
  { type: "label", label: "Europe" },
  { label: "(GMT+0) London" },
  { label: "(GMT+1) Paris" },
  { label: "(GMT+1) Berlin" },
  { type: "separator" },
  { type: "label", label: "Asia/Pacific" },
  { label: "(GMT+9) Tokyo" },
  { label: "(GMT+8) Shanghai" },
  { label: "(GMT+4) Dubai" },
];
</script>

<template>
  <ComponentPage slug="combobox">
    <Example name="Default">
      <UInputMenu :items="frameworks" placeholder="Select a framework" class="w-full max-w-64">
        <template #empty>No items found.</template>
      </UInputMenu>
    </Example>
    <Example name="Clear">
      <UInputMenu
        :items="frameworks"
        default-value="Nuxt.js"
        placeholder="Select a framework"
        clear
        class="w-full max-w-64"
      >
        <template #empty>No items found.</template>
      </UInputMenu>
    </Example>
    <Example name="Groups">
      <UInputMenu :items="timezones" placeholder="Select a timezone" class="w-full max-w-64">
        <template #empty>No timezones found.</template>
      </UInputMenu>
    </Example>
    <Example name="With Icon">
      <UInputMenu
        :items="frameworks"
        icon="i-lucide-globe"
        placeholder="Select a framework"
        class="w-full max-w-64"
      >
        <template #empty>No items found.</template>
      </UInputMenu>
    </Example>
    <Example name="Multiple">
      <UInputMenu
        :items="frameworks"
        :default-value="['Next.js', 'Nuxt.js']"
        multiple
        :trailing="false"
        aria-label="Frameworks"
        class="w-full max-w-64"
      >
        <template #empty>No items found.</template>
      </UInputMenu>
    </Example>
    <Example name="Popup">
      <USelectMenu
        :items="frameworks"
        placeholder="Select a framework"
        :search-input="{ placeholder: 'Search' }"
        class="w-64"
      >
        <template #empty>No items found.</template>
      </USelectMenu>
    </Example>
    <Example name="Disabled">
      <UInputMenu
        :items="frameworks"
        default-value="Nuxt.js"
        placeholder="Select a framework"
        disabled
        class="w-full max-w-64"
      />
    </Example>
    <Example name="Invalid">
      <UInputMenu
        :items="frameworks"
        placeholder="Select a framework"
        color="error"
        highlight
        class="w-full max-w-64"
      >
        <template #empty>No items found.</template>
      </UInputMenu>
    </Example>
  </ComponentPage>
</template>
