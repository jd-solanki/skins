<script setup lang="ts">
import type { InputMenuItem } from "@nuxt/ui";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];

const timezones = [
  {
    region: "Americas",
    items: [
      "(GMT-5) New York",
      "(GMT-8) Los Angeles",
      "(GMT-6) Chicago",
      "(GMT-5) Toronto",
      "(GMT-8) Vancouver",
      "(GMT-3) São Paulo",
    ],
  },
  {
    region: "Europe",
    items: [
      "(GMT+0) London",
      "(GMT+1) Paris",
      "(GMT+1) Berlin",
      "(GMT+1) Rome",
      "(GMT+1) Madrid",
      "(GMT+1) Amsterdam",
    ],
  },
  {
    region: "Asia/Pacific",
    items: [
      "(GMT+9) Tokyo",
      "(GMT+8) Shanghai",
      "(GMT+8) Singapore",
      "(GMT+4) Dubai",
      "(GMT+11) Sydney",
      "(GMT+9) Seoul",
    ],
  },
];

const timezoneItems: InputMenuItem[] = timezones.flatMap(({ region, items }) => [
  { type: "label", label: region },
  ...items.map((label) => ({ label })),
]);

const separatedTimezoneItems: InputMenuItem[] = timezones.flatMap(({ region, items }, index) => [
  ...(index > 0 ? [{ type: "separator" as const }] : []),
  { type: "label", label: region },
  ...items.map((label) => ({ label })),
]);

const countries = [
  { label: "Argentina", description: "South America (ar)" },
  { label: "Australia", description: "Oceania (au)" },
  { label: "Brazil", description: "South America (br)" },
  { label: "Canada", description: "North America (ca)" },
  { label: "China", description: "Asia (cn)" },
  { label: "Colombia", description: "South America (co)" },
  { label: "Egypt", description: "Africa (eg)" },
  { label: "France", description: "Europe (fr)" },
  { label: "Germany", description: "Europe (de)" },
  { label: "Italy", description: "Europe (it)" },
  { label: "Japan", description: "Asia (jp)" },
  { label: "Kenya", description: "Africa (ke)" },
  { label: "Mexico", description: "North America (mx)" },
  { label: "New Zealand", description: "Oceania (nz)" },
  { label: "Nigeria", description: "Africa (ng)" },
  { label: "South Africa", description: "Africa (za)" },
  { label: "South Korea", description: "Asia (kr)" },
  { label: "United Kingdom", description: "Europe (gb)" },
  { label: "United States", description: "North America (us)" },
];

const countryNames = ["Select country", ...countries.map(({ label }) => label)];
</script>

<template>
  <ParityPage slug="combobox">
    <ParityExample name="Demo" docs="combobox-demo">
      <UInputMenu :items="frameworks" placeholder="Select a framework">
        <template #empty>No items found.</template>
      </UInputMenu>
    </ParityExample>
    <ParityExample name="Basic" docs="combobox-basic">
      <UInputMenu :items="frameworks" placeholder="Select a framework">
        <template #empty>No items found.</template>
      </UInputMenu>
    </ParityExample>
    <ParityExample name="Multiple" docs="combobox-multiple">
      <UInputMenu
        :items="frameworks"
        :default-value="['Next.js']"
        multiple
        :trailing="false"
        class="w-full max-w-xs"
      >
        <template #empty>No items found.</template>
      </UInputMenu>
    </ParityExample>
    <ParityExample name="Clear Button" docs="combobox-clear">
      <UInputMenu
        :items="frameworks"
        placeholder="Select a framework"
        default-value="Next.js"
        clear
      >
        <template #empty>No items found.</template>
      </UInputMenu>
    </ParityExample>
    <ParityExample name="Groups" docs="combobox-groups">
      <UInputMenu :items="separatedTimezoneItems" placeholder="Select a timezone">
        <template #empty>No timezones found.</template>
      </UInputMenu>
    </ParityExample>
    <ParityExample name="Custom Items" docs="combobox-custom">
      <UInputMenu :items="countries" placeholder="Search countries...">
        <template #empty>No countries found.</template>
      </UInputMenu>
    </ParityExample>
    <ParityExample name="Invalid" docs="combobox-invalid">
      <UInputMenu :items="frameworks" placeholder="Select a framework" color="error" highlight>
        <template #empty>No items found.</template>
      </UInputMenu>
    </ParityExample>
    <ParityExample name="Disabled" docs="combobox-disabled">
      <UInputMenu :items="frameworks" placeholder="Select a framework" disabled>
        <template #empty>No items found.</template>
      </UInputMenu>
    </ParityExample>
    <ParityExample name="Auto Highlight" docs="combobox-auto-highlight">
      <UInputMenu :items="frameworks" placeholder="Select a framework">
        <template #empty>No items found.</template>
      </UInputMenu>
    </ParityExample>
    <ParityExample name="Popup" docs="combobox-popup">
      <USelectMenu
        :items="countryNames"
        default-value="Select country"
        :search-input="{ placeholder: 'Search' }"
        class="w-64 justify-between font-normal"
      >
        <template #empty>No items found.</template>
      </USelectMenu>
    </ParityExample>
    <ParityExample name="Input Group" docs="combobox-input-group">
      <UInputMenu
        :items="timezoneItems"
        icon="i-lucide-globe"
        placeholder="Select a timezone"
        :content="{ align: 'start', alignOffset: -28 }"
        :ui="{ content: 'w-60' }"
      >
        <template #empty>No timezones found.</template>
      </UInputMenu>
    </ParityExample>
    <ParityExample name="Popup With Placeholder">
      <USelectMenu
        :items="frameworks"
        placeholder="Select a framework"
        :search-input="{ placeholder: 'Search' }"
        class="w-64 justify-between font-normal"
      >
        <template #empty>No items found.</template>
      </USelectMenu>
    </ParityExample>
  </ParityPage>
</template>
