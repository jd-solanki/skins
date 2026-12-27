<script setup lang="ts">
import type { SelectItem } from "@nuxt/ui";

const fruits = [
  { label: "Select a fruit", value: null },
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
  { label: "Grapes", value: "grapes" },
  { label: "Pineapple", value: "pineapple" },
];
const labelledFruits: SelectItem[] = [{ type: "label", label: "Fruits" }, ...fruits];
const fewFruits = fruits.slice(0, 4);
const fruitsWithDisabled = fruits.map((item) => ({ ...item, disabled: item.value === "grapes" }));

const alignItemWithTrigger = ref(true);

const groupedItems: SelectItem[] = [
  { type: "label", label: "Fruits" },
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
  { type: "separator" },
  { type: "label", label: "Vegetables" },
  { label: "Carrot", value: "carrot" },
  { label: "Broccoli", value: "broccoli" },
  { label: "Spinach", value: "spinach" },
];

const timezones: SelectItem[] = [
  { type: "label", label: "North America" },
  { label: "Eastern Standard Time", value: "est" },
  { label: "Central Standard Time", value: "cst" },
  { label: "Mountain Standard Time", value: "mst" },
  { label: "Pacific Standard Time", value: "pst" },
  { label: "Alaska Standard Time", value: "akst" },
  { label: "Hawaii Standard Time", value: "hst" },
  { type: "label", label: "Europe & Africa" },
  { label: "Greenwich Mean Time", value: "gmt" },
  { label: "Central European Time", value: "cet" },
  { label: "Eastern European Time", value: "eet" },
  { label: "Western European Summer Time", value: "west" },
  { label: "Central Africa Time", value: "cat" },
  { label: "East Africa Time", value: "eat" },
  { type: "label", label: "Asia" },
  { label: "Moscow Time", value: "msk" },
  { label: "India Standard Time", value: "ist" },
  { label: "China Standard Time", value: "cst_china" },
  { label: "Japan Standard Time", value: "jst" },
  { label: "Korea Standard Time", value: "kst" },
  { label: "Indonesia Central Standard Time", value: "ist_indonesia" },
  { type: "label", label: "Australia & Pacific" },
  { label: "Australian Western Standard Time", value: "awst" },
  { label: "Australian Central Standard Time", value: "acst" },
  { label: "Australian Eastern Standard Time", value: "aest" },
  { label: "New Zealand Standard Time", value: "nzst" },
  { label: "Fiji Time", value: "fjt" },
  { type: "label", label: "South America" },
  { label: "Argentina Time", value: "art" },
  { label: "Bolivia Time", value: "bot" },
  { label: "Brasilia Time", value: "brt" },
  { label: "Chile Standard Time", value: "clt" },
];

const fruitsWithIcon = [
  { label: "Apple", value: "apple", icon: "i-lucide-apple" },
  { label: "Banana", value: "banana", icon: "i-lucide-banana" },
  { label: "Cherry", value: "cherry", icon: "i-lucide-cherry" },
];

const vegetables = [
  { label: "Carrot", value: "carrot" },
  { label: "Broccoli", value: "broccoli" },
  { label: "Spinach", value: "spinach" },
];
const vegetablesWithDisabled = vegetables.map((item) => ({
  ...item,
  disabled: item.value === "broccoli",
}));

const longLabels = [
  { label: "Indonesia Central Standard Time", value: "ist_indonesia" },
  { label: "Greenwich Mean Time", value: "gmt" },
  { label: "East Africa Time", value: "eat" },
];
</script>

<template>
  <ParityPage slug="select">
    <ParityExample name="Demo" docs="select-demo">
      <USelect :items="labelledFruits" placeholder="Select a fruit" class="w-full max-w-48" />
    </ParityExample>
    <ParityExample name="Align Item With Trigger" docs="select-align-item">
      <div class="flex w-full max-w-xs flex-col gap-6">
        <UFormField
          orientation="horizontal"
          label="Align Item"
          description="Toggle to align the item with the trigger."
        >
          <USwitch v-model="alignItemWithTrigger" />
        </UFormField>
        <UFormField>
          <USelect
            :items="fruits"
            default-value="banana"
            :content="{ position: alignItemWithTrigger ? 'item-aligned' : 'popper' }"
          />
        </UFormField>
      </div>
    </ParityExample>
    <ParityExample name="Groups" docs="select-groups">
      <USelect :items="groupedItems" placeholder="Select a fruit" class="w-full max-w-48" />
    </ParityExample>
    <ParityExample name="Scrollable" docs="select-scrollable">
      <USelect :items="timezones" placeholder="Select a timezone" class="w-full max-w-64" />
    </ParityExample>
    <ParityExample name="Disabled" docs="select-disabled">
      <USelect
        :items="fruitsWithDisabled"
        placeholder="Select a fruit"
        disabled
        class="w-full max-w-48"
      />
    </ParityExample>
    <ParityExample name="Invalid" docs="select-invalid">
      <UFormField label="Fruit" error="Please select a fruit." class="w-full max-w-48">
        <USelect :items="fewFruits" placeholder="Select a fruit" />
      </UFormField>
    </ParityExample>
    <ParityExample name="Small">
      <USelect :items="vegetables" default-value="carrot" size="sm" aria-label="Vegetable" />
    </ParityExample>
    <ParityExample name="With Icon">
      <USelect
        :items="fruitsWithIcon"
        default-value="apple"
        class="w-full max-w-48"
        aria-label="Fruit"
      />
    </ParityExample>
    <ParityExample name="Long Text">
      <USelect
        :items="longLabels"
        default-value="ist_indonesia"
        class="w-full max-w-48"
        aria-label="Timezone"
      />
    </ParityExample>
    <ParityExample name="Disabled Item">
      <USelect
        :items="vegetablesWithDisabled"
        placeholder="Select a vegetable"
        class="w-full max-w-48"
        aria-label="Vegetable"
      />
    </ParityExample>
  </ParityPage>
</template>
