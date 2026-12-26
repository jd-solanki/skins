<script setup lang="ts">
const sizes = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl"] as const;
</script>

<template>
  <ComponentPage slug="progress">
    <Example name="Default">
      <UProgress :model-value="66" />
    </Example>
    <Example name="Width">
      <UProgress :model-value="33" class="w-[60%]" />
    </Example>
    <Example name="Empty and Full">
      <div class="flex flex-col gap-4">
        <UProgress :model-value="0" />
        <UProgress :model-value="4" />
        <UProgress :model-value="100" />
      </div>
    </Example>
    <Example name="With Value">
      <div class="flex w-full max-w-sm flex-col gap-4">
        <UProgress :model-value="56" status />
      </div>
    </Example>
    <Example
      name="With Label"
      no-counterpart="Nuxt UI's Progress has no label. Its status slot takes free content, which the app has to style."
    />
    <Example
      name="Indeterminate"
      no-counterpart="shadcn/ui's bar stays empty while the value is unknown. Nuxt UI animates it."
    >
      <UProgress />
    </Example>
    <Example name="Steps" no-counterpart="shadcn/ui's Progress has no named steps.">
      <UProgress :model-value="1" :max="['Waiting', 'Uploading', 'Done']" />
    </Example>
    <Example name="Size" no-counterpart="shadcn/ui's Progress has one size, Nuxt UI's md.">
      <div class="flex flex-col gap-4">
        <UProgress v-for="size in sizes" :key="size" :size="size" :model-value="50" />
      </div>
    </Example>
    <Example name="Vertical" no-counterpart="shadcn/ui's Progress is horizontal only.">
      <UProgress :model-value="50" orientation="vertical" status class="h-32" />
    </Example>
  </ComponentPage>
</template>
