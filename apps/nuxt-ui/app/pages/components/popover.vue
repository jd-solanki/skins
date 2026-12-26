<script setup lang="ts">
const sides = ["left", "top", "bottom", "right"] as const;
const alignments = ["start", "center", "end"] as const;
</script>

<template>
  <ComponentPage slug="popover">
    <Example name="Default">
      <UPopover :content="{ align: 'start' }">
        <UButton color="neutral" variant="outline" label="Open" />
        <template #content>
          <div class="flex flex-col gap-1 text-sm">
            <h2 class="text-base font-medium">Dimensions</h2>
            <p class="text-muted">Set the dimensions for the layer.</p>
          </div>
        </template>
      </UPopover>
    </Example>
    <Example name="Alignments">
      <div class="flex justify-center gap-6">
        <UPopover
          v-for="align in alignments"
          :key="align"
          :content="{ align }"
          :ui="{ content: 'w-40' }"
        >
          <UButton color="neutral" variant="outline" size="sm" :label="align" />
          <template #content>Aligned to {{ align }}</template>
        </UPopover>
      </div>
    </Example>
    <Example name="Sides">
      <div class="flex justify-center gap-2 py-32">
        <UPopover v-for="side in sides" :key="side" :content="{ side }" :ui="{ content: 'w-40' }">
          <UButton color="neutral" variant="outline" :label="side" />
          <template #content>On the {{ side }} side</template>
        </UPopover>
      </div>
    </Example>
    <Example name="Form">
      <UPopover :content="{ align: 'start' }" :ui="{ content: 'w-64' }">
        <UButton color="neutral" variant="outline" label="Open" />
        <template #content>
          <div class="flex flex-col gap-1 text-sm">
            <h2 class="text-base font-medium">Dimensions</h2>
            <p class="text-muted">Set the dimensions for the layer.</p>
          </div>
          <div class="grid grid-cols-3 items-center gap-4">
            <label for="width" class="text-sm leading-none font-medium select-none">Width</label>
            <UInput id="width" default-value="100%" class="col-span-2" />
            <label for="height" class="text-sm leading-none font-medium select-none">Height</label>
            <UInput id="height" default-value="25px" class="col-span-2" />
          </div>
        </template>
      </UPopover>
    </Example>
    <Example name="With Actions">
      <UPopover :content="{ align: 'start' }">
        <UButton color="neutral" variant="outline" label="Delete" />
        <template #content>
          <p>The layer and everything on it will be deleted.</p>
          <div class="flex justify-end gap-2">
            <UButton color="neutral" variant="outline" size="sm" label="Cancel" />
            <UButton size="sm" label="Delete" />
          </div>
        </template>
      </UPopover>
    </Example>
    <Example name="Arrow" no-counterpart="shadcn/ui's Popover has no arrow.">
      <UPopover arrow>
        <UButton color="neutral" variant="outline" label="Open" />
        <template #content>Points at its trigger</template>
      </UPopover>
    </Example>
  </ComponentPage>
</template>
