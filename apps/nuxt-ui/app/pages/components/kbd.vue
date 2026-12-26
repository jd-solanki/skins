<script setup lang="ts">
const sizes = ["sm", "md", "lg"] as const;
const variants = ["solid", "outline", "soft", "subtle"] as const;
</script>

<template>
  <ComponentPage slug="kbd">
    <Example name="Demo" docs="kbd-demo">
      <div class="flex flex-col items-center gap-4">
        <kbd class="inline-flex items-center gap-1">
          <UKbd value="command" />
          <UKbd value="shift" />
          <UKbd value="option" />
          <UKbd value="control" />
        </kbd>
        <kbd class="inline-flex items-center gap-1">
          <UKbd value="Ctrl" />
          <span>+</span>
          <UKbd value="B" />
        </kbd>
      </div>
    </Example>
    <Example name="Group" docs="kbd-group">
      <div class="flex flex-col items-center gap-4">
        <p class="text-sm text-muted-foreground">
          Use
          <kbd class="inline-flex items-center gap-1">
            <UKbd value="Ctrl + B" />
            <UKbd value="Ctrl + K" />
          </kbd>
          to open the command palette
        </p>
      </div>
    </Example>
    <Example name="Button" docs="kbd-button">
      <UButton color="neutral" variant="outline" label="Accept">
        <template #trailing>
          <UKbd value="⏎" class="translate-x-0.5" />
        </template>
      </UButton>
    </Example>
    <Example name="Tooltip" docs="kbd-tooltip">
      <div class="flex flex-wrap gap-4">
        <UFieldGroup>
          <UTooltip text="Save Changes" :kbds="['S']">
            <UButton color="neutral" variant="outline" label="Save" />
          </UTooltip>
          <UTooltip text="Print Document" :kbds="['Ctrl', 'P']">
            <UButton color="neutral" variant="outline" label="Print" />
          </UTooltip>
        </UFieldGroup>
      </div>
    </Example>
    <Example name="Input Group" docs="kbd-input-group">
      <div class="flex w-full max-w-xs flex-col gap-6">
        <UInput icon="i-lucide-search" placeholder="Search...">
          <template #trailing>
            <UKbd value="command" />
            <UKbd value="K" />
          </template>
        </UInput>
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
