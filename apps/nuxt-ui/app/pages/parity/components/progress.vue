<script setup lang="ts">
const controlled = ref(50);
const sizes = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl"] as const;
</script>

<template>
  <ParityPage slug="progress">
    <ParityExample name="Demo" docs="progress-demo">
      <!-- The docs start at 13 and move here after half a second, which no measurement can rely on. -->
      <UProgress :model-value="66" class="w-[60%]" />
    </ParityExample>
    <ParityExample name="Label" docs="progress-label">
      <UFormField label="Upload progress" class="w-full max-w-sm">
        <template #hint>
          <span class="tabular-nums">56%</span>
        </template>
        <UProgress :model-value="56" />
      </UFormField>
    </ParityExample>
    <ParityExample name="Controlled" docs="progress-controlled">
      <div class="flex w-full max-w-sm flex-col gap-4">
        <UProgress :model-value="controlled" class="w-full" />
        <USlider v-model="controlled" :min="0" :max="100" :step="1" />
      </div>
    </ParityExample>
    <ParityExample name="Empty and Full">
      <div class="flex flex-col gap-4">
        <UProgress :model-value="0" />
        <UProgress :model-value="4" />
        <UProgress :model-value="100" />
      </div>
    </ParityExample>
    <ParityExample name="With Value">
      <div class="flex w-full max-w-sm flex-col gap-4">
        <UProgress :model-value="56" status />
      </div>
    </ParityExample>
    <ParityExample
      name="Indeterminate"
      no-counterpart="shadcn/ui's bar stays empty while the value is unknown. Nuxt UI animates it."
    >
      <UProgress />
    </ParityExample>
    <ParityExample name="Steps" no-counterpart="shadcn/ui's Progress has no named steps.">
      <UProgress :model-value="1" :max="['Waiting', 'Uploading', 'Done']" />
    </ParityExample>
    <ParityExample name="Size" no-counterpart="shadcn/ui's Progress has one size, Nuxt UI's md.">
      <div class="flex flex-col gap-4">
        <UProgress v-for="size in sizes" :key="size" :size="size" :model-value="50" />
      </div>
    </ParityExample>
    <ParityExample name="Vertical" no-counterpart="shadcn/ui's Progress is horizontal only.">
      <UProgress :model-value="50" orientation="vertical" status class="h-32" />
    </ParityExample>
  </ParityPage>
</template>
