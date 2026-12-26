<script setup lang="ts">
import type { SelectItem } from "@nuxt/ui";

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
  { label: "Grapes", value: "grapes" },
  { label: "Pineapple", value: "pineapple" },
];

const fruitsAndVegetables: SelectItem[] = [
  { type: "label", label: "Fruits" },
  ...fruits,
  { type: "separator" },
  { type: "label", label: "Vegetables" },
  { label: "Carrot", value: "carrot" },
  { label: "Broccoli", value: "broccoli", disabled: true },
  { label: "Spinach", value: "spinach" },
];

const fruitsWithIcon = [
  { label: "Apple", value: "apple", icon: "i-lucide-apple" },
  { label: "Banana", value: "banana", icon: "i-lucide-banana" },
  { label: "Cherry", value: "cherry", icon: "i-lucide-cherry" },
];

const timezones = [
  { label: "Indonesia Central Standard Time", value: "ist_indonesia" },
  { label: "Greenwich Mean Time", value: "gmt" },
  { label: "East Africa Time", value: "eat" },
];

const rows = Array.from({ length: 40 }, (_, index) => ({
  label: `Row ${index + 1}`,
  value: `row-${index + 1}`,
}));
</script>

<template>
  <ComponentPage slug="select">
    <Example name="Default">
      <USelect
        :items="fruits"
        placeholder="Select a fruit"
        class="w-full max-w-48"
        aria-label="Fruit"
      />
    </Example>
    <Example name="With Value">
      <USelect :items="fruits" default-value="banana" class="w-full max-w-48" aria-label="Fruit" />
    </Example>
    <Example name="Size">
      <div class="flex flex-wrap items-start gap-2">
        <USelect :items="fruits" default-value="apple" size="sm" aria-label="Small" />
        <USelect :items="fruits" default-value="apple" aria-label="Default" />
      </div>
    </Example>
    <Example name="Groups">
      <USelect
        :items="fruitsAndVegetables"
        placeholder="Select a food"
        class="w-full max-w-48"
        aria-label="Food"
      />
    </Example>
    <Example name="With Icon">
      <USelect
        :items="fruitsWithIcon"
        default-value="apple"
        class="w-full max-w-48"
        aria-label="Fruit"
      />
    </Example>
    <Example name="Below Trigger">
      <USelect
        :items="fruits"
        default-value="banana"
        :content="{ position: 'popper' }"
        class="w-full max-w-48"
        aria-label="Fruit"
      />
    </Example>
    <Example name="Scrollable">
      <USelect :items="rows" placeholder="Select a row" class="w-full max-w-48" aria-label="Row" />
    </Example>
    <Example name="Long Text">
      <USelect
        :items="timezones"
        default-value="ist_indonesia"
        class="w-full max-w-48"
        aria-label="Timezone"
      />
    </Example>
    <Example name="Disabled">
      <div class="flex flex-col gap-2">
        <USelect
          :items="fruits"
          placeholder="Select a fruit"
          disabled
          class="w-full max-w-48"
          aria-label="Fruit"
        />
        <USelect
          :items="fruits"
          default-value="banana"
          disabled
          class="w-full max-w-48"
          aria-label="Fruit"
        />
      </div>
    </Example>
    <Example name="Invalid">
      <USelect
        :items="fruits"
        placeholder="Select a fruit"
        color="error"
        highlight
        class="w-full max-w-48"
        aria-label="Fruit"
      />
    </Example>
  </ComponentPage>
</template>
