<script setup lang="ts">
const variants = ["ghost", "outline", "subtle", "soft", "solid"] as const;
</script>

<template>
  <ComponentPage slug="toggle">
    <Example name="Default">
      <UToggle label="Italic" />
    </Example>
    <Example name="Outline">
      <UToggle variant="outline" label="Italic" />
    </Example>
    <Example name="Pressed">
      <div class="flex flex-wrap items-center gap-2">
        <UToggle default-value label="Default" />
        <UToggle variant="outline" default-value label="Outline" />
      </div>
    </Example>
    <Example name="With Icon">
      <div class="flex flex-wrap items-center gap-2">
        <UToggle icon="i-lucide-italic" label="Italic" />
        <UToggle variant="outline" icon="i-lucide-bookmark" label="Bookmark" />
      </div>
    </Example>
    <Example name="Icon">
      <div class="flex flex-wrap items-center gap-2">
        <UToggle size="sm" icon="i-lucide-bold" aria-label="Toggle bold" />
        <UToggle icon="i-lucide-bold" aria-label="Toggle bold" />
        <UToggle size="lg" variant="outline" icon="i-lucide-bold" aria-label="Toggle bold" />
      </div>
    </Example>
    <Example name="Size">
      <div class="flex flex-wrap items-center gap-2">
        <UToggle variant="outline" size="sm" label="Small" />
        <UToggle variant="outline" label="Default" />
        <UToggle variant="outline" size="lg" label="Large" />
        <UToggle variant="outline" size="sm" label="S" />
        <UToggle variant="outline" label="M" />
        <UToggle variant="outline" size="lg" label="L" />
      </div>
    </Example>
    <Example name="Disabled">
      <div class="flex flex-wrap items-center gap-2">
        <UToggle disabled label="Disabled" />
        <UToggle variant="outline" disabled label="Disabled" />
        <UToggle variant="outline" disabled default-value label="Pressed" />
      </div>
    </Example>
    <Example
      name="Color"
      no-counterpart="shadcn/ui's Toggle has no colours and no filled variants."
    >
      <div class="flex flex-wrap items-center gap-2">
        <template v-for="variant in variants" :key="variant">
          <UToggle color="error" :variant="variant" :label="variant" />
          <UToggle color="error" :variant="variant" default-value label="Pressed" />
        </template>
        <UToggle active-color="primary" active-variant="solid" default-value label="Solid" />
      </div>
    </Example>
  </ComponentPage>
</template>
