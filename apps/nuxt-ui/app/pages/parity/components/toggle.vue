<script setup lang="ts">
const variants = ["ghost", "outline", "subtle", "soft", "solid"] as const;
</script>

<template>
  <ParityPage slug="toggle">
    <ParityExample name="Demo" docs="toggle-demo">
      <UToggle size="sm" variant="outline" label="Bookmark" aria-label="Toggle bookmark">
        <template #leading>
          <UIcon
            name="i-lucide-bookmark"
            mode="svg"
            class="size-4 shrink-0 group-aria-pressed/button:*:fill-foreground"
          />
        </template>
      </UToggle>
    </ParityExample>
    <ParityExample name="Outline" docs="toggle-outline">
      <div class="flex flex-wrap items-center gap-2">
        <UToggle
          variant="outline"
          icon="i-lucide-italic"
          label="Italic"
          aria-label="Toggle italic"
        />
        <UToggle variant="outline" icon="i-lucide-bold" label="Bold" aria-label="Toggle bold" />
      </div>
    </ParityExample>
    <ParityExample name="With Text" docs="toggle-text">
      <UToggle icon="i-lucide-italic" label="Italic" aria-label="Toggle italic" />
    </ParityExample>
    <ParityExample name="Size" docs="toggle-sizes">
      <div class="flex flex-wrap items-center gap-2">
        <UToggle variant="outline" size="sm" label="Small" aria-label="Toggle small" />
        <UToggle variant="outline" label="Default" aria-label="Toggle default" />
        <UToggle variant="outline" size="lg" label="Large" aria-label="Toggle large" />
      </div>
    </ParityExample>
    <ParityExample name="Disabled" docs="toggle-disabled">
      <div class="flex flex-wrap items-center gap-2">
        <UToggle disabled label="Disabled" aria-label="Toggle disabled" />
        <UToggle variant="outline" disabled label="Disabled" aria-label="Toggle disabled outline" />
      </div>
    </ParityExample>
    <ParityExample name="Pressed">
      <div class="flex flex-wrap items-center gap-2">
        <UToggle default-value label="Default" />
        <UToggle variant="outline" default-value label="Outline" />
        <UToggle variant="outline" disabled default-value label="Disabled" />
      </div>
    </ParityExample>
    <ParityExample name="Icon">
      <div class="flex flex-wrap items-center gap-2">
        <UToggle size="sm" icon="i-lucide-bold" aria-label="Toggle bold" />
        <UToggle icon="i-lucide-bold" aria-label="Toggle bold" />
        <UToggle size="lg" variant="outline" icon="i-lucide-bold" aria-label="Toggle bold" />
      </div>
    </ParityExample>
    <ParityExample name="One Letter">
      <div class="flex flex-wrap items-center gap-2">
        <UToggle variant="outline" size="sm" label="S" />
        <UToggle variant="outline" label="M" />
        <UToggle variant="outline" size="lg" label="L" />
      </div>
    </ParityExample>
    <ParityExample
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
    </ParityExample>
  </ParityPage>
</template>
