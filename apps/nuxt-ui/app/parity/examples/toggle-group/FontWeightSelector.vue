<script setup lang="ts">
const itemClass = "flex size-16 flex-col items-center justify-center rounded-xl";

const weights = [
  { value: "light", label: "Light", weightClass: "font-light" },
  { value: "normal", label: "Normal", weightClass: "font-normal" },
  { value: "medium", label: "Medium", weightClass: "font-medium" },
  { value: "bold", label: "Bold", weightClass: "font-bold" },
].map((weight) => ({ ...weight, class: itemClass, "aria-label": weight.label }));

const fontWeight = ref("normal");
</script>

<template>
  <UFormField label="Font Weight">
    <UToggleGroup v-model="fontWeight" variant="outline" size="lg" :items="weights">
      <template #default="{ item }">
        <span class="text-2xl leading-none" :class="item.weightClass">Aa</span>
        <span class="text-xs text-muted-foreground">{{ item.label }}</span>
      </template>
    </UToggleGroup>
    <template #help>
      Use
      <code class="rounded-md bg-muted px-1 py-0.5 font-mono">font-{{ fontWeight }}</code>
      to set the font weight.
    </template>
  </UFormField>
</template>
