<script setup lang="ts">
const sizes = ["sm", "md", "lg"] as const;
const variants = ["solid", "outline", "soft", "subtle"] as const;
</script>

<template>
  <ComponentPage slug="kbd">
    <Example name="Default">
      <UKbd value="K" />
    </Example>
    <Example name="Symbols">
      <kbd class="inline-flex items-center gap-1">
        <UKbd value="command" />
        <UKbd value="shift" />
        <UKbd value="option" />
        <UKbd value="control" />
      </kbd>
    </Example>
    <Example name="Group">
      <p class="text-sm">
        Use
        <kbd class="inline-flex items-center gap-1">
          <UKbd value="Ctrl" />
          <span>+</span>
          <UKbd value="B" />
        </kbd>
        to open the sidebar
      </p>
    </Example>
    <Example name="In Button">
      <UButton color="neutral" variant="outline" label="Accept">
        <template #trailing>
          <UKbd value="⏎" />
        </template>
      </UButton>
    </Example>
    <Example name="In Tooltip">
      <div class="flex justify-center p-10">
        <UTooltip text="Save changes" :kbds="['command', 's']">
          <UButton color="neutral" variant="outline" label="Save" />
        </UTooltip>
      </div>
    </Example>
    <Example name="Size" no-counterpart="shadcn/ui's Kbd has one size, Nuxt UI's md.">
      <div class="flex items-center gap-2">
        <UKbd v-for="size in sizes" :key="size" :size="size" value="K" />
      </div>
    </Example>
    <Example name="Variant" no-counterpart="shadcn/ui's Kbd has one look, Nuxt UI's soft neutral.">
      <div class="flex items-center gap-2">
        <UKbd v-for="variant in variants" :key="variant" :variant="variant" value="K" />
      </div>
    </Example>
  </ComponentPage>
</template>
