<script setup lang="ts">
const sides = ["left", "top", "bottom", "right"] as const;
</script>

<template>
  <ParityPage slug="tooltip">
    <ParityExample name="Demo" docs="tooltip-demo">
      <div class="flex justify-center p-10">
        <UTooltip text="Add to library">
          <UButton color="neutral" variant="outline" label="Hover" />
        </UTooltip>
      </div>
    </ParityExample>
    <ParityExample name="Side" docs="tooltip-sides">
      <div class="flex flex-wrap justify-center gap-2 p-10">
        <UTooltip v-for="side in sides" :key="side" text="Add to library" :content="{ side }">
          <UButton color="neutral" variant="outline" :label="side" class="w-fit capitalize" />
        </UTooltip>
      </div>
    </ParityExample>
    <ParityExample name="With Keyboard Shortcut" docs="tooltip-keyboard">
      <div class="flex justify-center p-10">
        <UTooltip text="Save Changes" :kbds="['S']">
          <UButton
            size="sm"
            color="neutral"
            variant="outline"
            icon="i-lucide-save"
            aria-label="Save"
          />
        </UTooltip>
      </div>
    </ParityExample>
    <ParityExample name="Disabled Button" docs="tooltip-disabled">
      <div class="flex justify-center p-10">
        <UTooltip text="This feature is currently unavailable">
          <span class="inline-block w-fit">
            <UButton color="neutral" variant="outline" disabled label="Disabled" />
          </span>
        </UTooltip>
      </div>
    </ParityExample>
    <ParityExample name="Long Text">
      <div class="flex justify-center p-10">
        <UTooltip
          text="Members of this workspace can see the library, but only owners can add new items to it."
        >
          <UButton color="neutral" variant="outline" label="Library" />
        </UTooltip>
      </div>
    </ParityExample>
  </ParityPage>
</template>
