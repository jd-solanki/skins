<script setup lang="ts">
const sides = ["left", "top", "bottom", "right"] as const;
</script>

<template>
  <ParityPage slug="popover">
    <ParityExample name="Demo" docs="popover-demo"
      ><div class="flex justify-center">
        <UPopover :ui="{ content: 'w-80' }">
          <UButton color="neutral" variant="outline" label="Open popover" />
          <template #content>
            <div class="grid gap-4">
              <div class="space-y-2">
                <h4 class="leading-none font-medium">Dimensions</h4>
                <p class="text-sm text-muted">Set the dimensions for the layer.</p>
              </div>
              <div class="grid gap-2">
                <div class="grid grid-cols-3 items-center gap-4">
                  <label for="width" class="text-sm leading-none font-medium select-none"
                    >Width</label
                  >
                  <UInput id="width" default-value="100%" class="col-span-2 h-8" />
                </div>
                <div class="grid grid-cols-3 items-center gap-4">
                  <label for="maxWidth" class="text-sm leading-none font-medium select-none"
                    >Max. width</label
                  >
                  <UInput id="maxWidth" default-value="300px" class="col-span-2 h-8" />
                </div>
                <div class="grid grid-cols-3 items-center gap-4">
                  <label for="height" class="text-sm leading-none font-medium select-none"
                    >Height</label
                  >
                  <UInput id="height" default-value="25px" class="col-span-2 h-8" />
                </div>
                <div class="grid grid-cols-3 items-center gap-4">
                  <label for="maxHeight" class="text-sm leading-none font-medium select-none"
                    >Max. height</label
                  >
                  <UInput id="maxHeight" default-value="none" class="col-span-2 h-8" />
                </div>
              </div>
            </div>
          </template>
        </UPopover>
      </div>
    </ParityExample>
    <ParityExample name="Basic" docs="popover-basic">
      <UPopover :content="{ align: 'start' }">
        <UButton color="neutral" variant="outline" class="w-fit" label="Open Popover" />
        <template #content>
          <div class="flex flex-col gap-1 text-sm">
            <h2 class="text-base font-medium">Dimensions</h2>
            <p class="text-muted">Set the dimensions for the layer.</p>
          </div>
        </template>
      </UPopover>
    </ParityExample>
    <ParityExample name="Align" docs="popover-alignments">
      <div class="flex gap-6">
        <UPopover :content="{ align: 'start' }" :ui="{ content: 'w-40' }">
          <UButton color="neutral" variant="outline" size="sm" label="Start" />
          <template #content>Aligned to start</template>
        </UPopover>
        <UPopover :content="{ align: 'center' }" :ui="{ content: 'w-40' }">
          <UButton color="neutral" variant="outline" size="sm" label="Center" />
          <template #content>Aligned to center</template>
        </UPopover>
        <UPopover :content="{ align: 'end' }" :ui="{ content: 'w-40' }">
          <UButton color="neutral" variant="outline" size="sm" label="End" />
          <template #content>Aligned to end</template>
        </UPopover>
      </div>
    </ParityExample>
    <ParityExample name="With Form" docs="popover-form">
      <UPopover :content="{ align: 'start' }" :ui="{ content: 'w-64' }">
        <UButton color="neutral" variant="outline" label="Open Popover" />
        <template #content>
          <div class="flex flex-col gap-1 text-sm">
            <h2 class="text-base font-medium">Dimensions</h2>
            <p class="text-muted">Set the dimensions for the layer.</p>
          </div>
          <div class="flex w-full flex-col gap-4">
            <UFormField orientation="horizontal" label="Width" :ui="{ wrapper: 'w-1/2' }">
              <UInput default-value="100%" />
            </UFormField>
            <UFormField orientation="horizontal" label="Height" :ui="{ wrapper: 'w-1/2' }">
              <UInput default-value="25px" />
            </UFormField>
          </div>
        </template>
      </UPopover>
    </ParityExample>
    <ParityExample name="Sides">
      <div class="flex justify-center gap-2 py-32">
        <UPopover v-for="side in sides" :key="side" :content="{ side }" :ui="{ content: 'w-40' }">
          <UButton color="neutral" variant="outline" :label="side" />
          <template #content>On the {{ side }} side</template>
        </UPopover>
      </div>
    </ParityExample>
    <ParityExample name="With Actions">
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
    </ParityExample>
    <ParityExample name="Arrow" no-counterpart="shadcn/ui's Popover has no arrow.">
      <UPopover arrow>
        <UButton color="neutral" variant="outline" label="Open" />
        <template #content>Points at its trigger</template>
      </UPopover>
    </ParityExample>
  </ParityPage>
</template>
