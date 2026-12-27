<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import CollapsibleIconExample from "~/docs/examples/collapsible/CollapsibleIconExample.vue";
import CollapsibleOpenExample from "~/docs/examples/collapsible/CollapsibleOpenExample.vue";
const demo1 = { class: "flex flex-col gap-2 w-48" };
const demo2 = { unmountOnHide: false, class: "flex flex-col gap-2 w-48" };
const demo3 = { class: "flex flex-col gap-2 w-48", disabled: true };
</script>
<template>
  <DocsPage slug="collapsible">
    <DocsSection title="Usage">
      <DocsDemo theme="collapsible" :props="demo1" v-slot="{ props }">
        <UCollapsible v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-down"
            block
          ></UButton>
          <template #content> <Placeholder class="h-48"></Placeholder> </template
        ></UCollapsible>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Unmount">
      <DocsDemo
        theme="collapsible"
        :props="demo2"
        :controls="[{ key: 'unmountOnHide', label: 'unmountOnHide' }]"
        v-slot="{ props }"
      >
        <UCollapsible v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-down"
            block
          ></UButton>
          <template #content> <Placeholder class="h-48"></Placeholder> </template
        ></UCollapsible>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="collapsible"
        :props="demo3"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UCollapsible v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-down"
            block
          ></UButton>
          <template #content> <Placeholder class="h-48"></Placeholder> </template
        ></UCollapsible>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control open state">
      <DocsDemo v-slot="{ props }">
        <CollapsibleOpenExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With rotating icon">
      <DocsDemo v-slot="{ props }">
        <CollapsibleIconExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
