<script setup lang="ts">
const sizes = ["sm", "md", "lg"] as const;
const variants = ["solid", "outline", "soft", "subtle"] as const;
</script>

<template>
  <ParityPage slug="kbd">
    <ParityExample name="Demo" docs="kbd-demo">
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
    </ParityExample>
    <ParityExample name="Group" docs="kbd-group">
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
    </ParityExample>
    <ParityExample name="Button" docs="kbd-button">
      <UButton color="neutral" variant="outline" label="Accept">
        <template #trailing>
          <UKbd value="⏎" class="translate-x-0.5" />
        </template>
      </UButton>
    </ParityExample>
    <ParityExample name="Tooltip" docs="kbd-tooltip">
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
    </ParityExample>
    <ParityExample name="Input Group" docs="kbd-input-group">
      <div class="flex w-full max-w-xs flex-col gap-6">
        <UInput icon="i-lucide-search" placeholder="Search...">
          <template #trailing>
            <UKbd value="command" />
            <UKbd value="K" />
          </template>
        </UInput>
      </div>
    </ParityExample>
    <ParityExample name="Size" no-counterpart="shadcn/ui's Kbd has one size, Nuxt UI's md.">
      <div class="flex items-center gap-2">
        <UKbd v-for="size in sizes" :key="size" :size="size" value="K" />
      </div>
    </ParityExample>
    <ParityExample
      name="Variant"
      no-counterpart="shadcn/ui's Kbd has one look, Nuxt UI's soft neutral."
    >
      <div class="flex items-center gap-2">
        <UKbd v-for="variant in variants" :key="variant" :variant="variant" value="K" />
      </div>
    </ParityExample>
  </ParityPage>
</template>
