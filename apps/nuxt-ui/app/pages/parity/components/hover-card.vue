<script setup lang="ts">
const sides = ["left", "top", "bottom", "right"] as const;
const alignments = ["start", "center", "end"] as const;
</script>

<template>
  <ParityPage slug="hover-card">
    <ParityExample name="Demo" docs="hover-card-demo">
      <div class="flex justify-center">
        <UPopover
          mode="hover"
          :open-delay="10"
          :close-delay="100"
          :ui="{ content: 'flex w-64 flex-col gap-0.5' }"
        >
          <UButton variant="link" label="Hover Here" />
          <template #content>
            <div class="font-semibold">@nextjs</div>
            <div>The React Framework – created and maintained by @vercel.</div>
            <div class="mt-1 text-xs text-muted">Joined December 2021</div>
          </template>
        </UPopover>
      </div>
    </ParityExample>
    <ParityExample name="Sides" docs="hover-card-sides">
      <div class="flex flex-wrap justify-center gap-2 py-32">
        <UPopover
          v-for="side in sides"
          :key="side"
          mode="hover"
          :open-delay="100"
          :close-delay="100"
          :content="{ side }"
        >
          <UButton color="neutral" variant="outline" class="capitalize" :label="side" />
          <template #content>
            <div class="flex flex-col gap-1">
              <h4 class="font-medium">Hover Card</h4>
              <p>This hover card appears on the {{ side }} side of the trigger.</p>
            </div>
          </template>
        </UPopover>
      </div>
    </ParityExample>
    <ParityExample name="Alignments">
      <div class="flex justify-center gap-6">
        <UPopover
          v-for="align in alignments"
          :key="align"
          mode="hover"
          :content="{ align }"
          :ui="{ content: 'w-40' }"
        >
          <UButton color="neutral" variant="outline" :label="align" />
          <template #content>Aligned to {{ align }}</template>
        </UPopover>
      </div>
    </ParityExample>
    <ParityExample name="With Avatar">
      <div class="flex justify-center">
        <UPopover mode="hover">
          <UButton variant="link" label="Ada Lovelace" />
          <template #content>
            <div class="flex gap-3">
              <UAvatar alt="Ada Lovelace" />
              <div class="flex flex-col gap-1">
                <h4 class="font-medium">Ada Lovelace</h4>
                <p class="text-muted">Wrote the first published program.</p>
              </div>
            </div>
          </template>
        </UPopover>
      </div>
    </ParityExample>
  </ParityPage>
</template>
