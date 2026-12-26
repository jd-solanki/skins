<script setup lang="ts">
const sizes = ["sm", "md", "lg"] as const;

const formats = [
  { value: "bold", icon: "i-lucide-bold", "aria-label": "Toggle bold" },
  { value: "italic", icon: "i-lucide-italic", "aria-label": "Toggle italic" },
  { value: "underline", icon: "i-lucide-underline", "aria-label": "Toggle underline" },
];

const sides = [
  { value: "top", label: "Top" },
  { value: "bottom", label: "Bottom" },
  { value: "left", label: "Left" },
];
</script>

<template>
  <ComponentPage slug="toggle-group">
    <Example name="Default">
      <UToggleGroup type="multiple" :items="formats" :default-value="['bold']" />
    </Example>
    <Example name="Outline">
      <UToggleGroup variant="outline" :items="sides" default-value="top" />
    </Example>
    <Example name="Size">
      <div class="flex flex-col items-start gap-4">
        <UToggleGroup
          v-for="size in sizes"
          :key="size"
          :size="size"
          variant="outline"
          :items="sides"
          default-value="top"
        />
      </div>
    </Example>
    <Example name="Attached">
      <div class="flex flex-col items-start gap-4">
        <UToggleGroup variant="outline" attached :items="sides" default-value="bottom" />
        <UToggleGroup
          attached
          type="multiple"
          :items="formats"
          :default-value="['bold', 'italic']"
        />
      </div>
    </Example>
    <Example name="Vertical">
      <UToggleGroup
        orientation="vertical"
        type="multiple"
        :items="formats"
        :default-value="['bold', 'italic']"
      />
    </Example>
    <Example name="Vertical Attached">
      <UToggleGroup
        orientation="vertical"
        variant="outline"
        attached
        :items="sides"
        default-value="top"
      />
    </Example>
    <Example name="Disabled">
      <UToggleGroup disabled type="multiple" :items="formats" :default-value="['bold']" />
    </Example>
  </ComponentPage>
</template>
