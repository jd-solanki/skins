<script setup lang="ts">
import FontWeightSelector from "~/parity/examples/toggle-group/FontWeightSelector.vue";

const formats = [
  { value: "bold", icon: "i-lucide-bold", "aria-label": "Toggle bold" },
  { value: "italic", icon: "i-lucide-italic", "aria-label": "Toggle italic" },
  { value: "underline", icon: "i-lucide-underline", "aria-label": "Toggle underline" },
];

const filters = [
  { value: "all", label: "All", "aria-label": "Toggle all" },
  { value: "missed", label: "Missed", "aria-label": "Toggle missed" },
];

const sides = [
  { value: "top", label: "Top", "aria-label": "Toggle top" },
  { value: "bottom", label: "Bottom", "aria-label": "Toggle bottom" },
  { value: "left", label: "Left", "aria-label": "Toggle left" },
  { value: "right", label: "Right", "aria-label": "Toggle right" },
];

const threeSides = sides.slice(0, 3);
</script>

<template>
  <ParityPage slug="toggle-group">
    <ParityExample name="Demo" docs="toggle-group-demo">
      <UToggleGroup variant="outline" type="multiple" :items="formats" />
    </ParityExample>
    <ParityExample name="Outline" docs="toggle-group-outline">
      <UToggleGroup variant="outline" :items="filters" default-value="all" />
    </ParityExample>
    <ParityExample name="Size" docs="toggle-group-sizes">
      <div class="flex flex-col gap-4">
        <UToggleGroup size="sm" variant="outline" :items="sides" default-value="top" />
        <UToggleGroup variant="outline" :items="sides" default-value="top" />
      </div>
    </ParityExample>
    <ParityExample name="Spacing" docs="toggle-group-spacing">
      <UToggleGroup size="sm" variant="outline" :items="sides" default-value="top" />
    </ParityExample>
    <ParityExample name="Vertical" docs="toggle-group-vertical">
      <UToggleGroup
        orientation="vertical"
        type="multiple"
        :items="formats"
        :default-value="['bold', 'italic']"
      />
    </ParityExample>
    <ParityExample name="Disabled" docs="toggle-group-disabled">
      <UToggleGroup disabled :items="formats" />
    </ParityExample>
    <ParityExample name="Custom" docs="toggle-group-font-weight-selector">
      <FontWeightSelector />
    </ParityExample>
    <ParityExample name="Large">
      <UToggleGroup size="lg" variant="outline" :items="threeSides" default-value="top" />
    </ParityExample>
    <ParityExample name="Attached">
      <div class="flex flex-col items-start gap-4">
        <UToggleGroup variant="outline" attached :items="threeSides" default-value="bottom" />
        <UToggleGroup
          attached
          type="multiple"
          :items="formats"
          :default-value="['bold', 'italic']"
        />
      </div>
    </ParityExample>
    <ParityExample name="Vertical Default Spacing">
      <UToggleGroup
        orientation="vertical"
        type="multiple"
        :items="formats"
        :default-value="['bold', 'italic']"
      />
    </ParityExample>
    <ParityExample name="Vertical Attached">
      <UToggleGroup
        orientation="vertical"
        variant="outline"
        attached
        :items="threeSides"
        default-value="top"
      />
    </ParityExample>
    <ParityExample name="Disabled Pressed">
      <UToggleGroup disabled type="multiple" :items="formats" :default-value="['bold']" />
    </ParityExample>
  </ParityPage>
</template>
