<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import FieldGroupBadgeExample from "~/docs/examples/field-group/FieldGroupBadgeExample.vue";
import FieldGroupDropdownExample from "~/docs/examples/field-group/FieldGroupDropdownExample.vue";
import FieldGroupTooltipExample from "~/docs/examples/field-group/FieldGroupTooltipExample.vue";
const demo1 = { size: "xl" };
const demo2 = { orientation: "vertical" };
</script>
<template>
  <DocsPage slug="field-group">
    <DocsSection title="Usage">
      <DocsDemo theme="fieldGroup" v-slot="{ props }">
        <UFieldGroup v-bind="props"
          ><UButton color="neutral" variant="subtle" label="Button"></UButton>
          <UButton color="neutral" variant="outline" icon="i-lucide-chevron-down"></UButton
        ></UFieldGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="fieldGroup"
        :props="demo1"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UFieldGroup v-bind="props"
          ><UButton color="neutral" variant="subtle" label="Button"></UButton>
          <UButton color="neutral" variant="outline" icon="i-lucide-chevron-down"></UButton
        ></UFieldGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="fieldGroup"
        :props="demo2"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <UFieldGroup v-bind="props"
          ><UButton color="neutral" variant="subtle" label="Submit"></UButton>
          <UButton color="neutral" variant="outline" label="Cancel"></UButton
        ></UFieldGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With input">
      <DocsDemo theme="fieldGroup" v-slot="{ props }">
        <UFieldGroup v-bind="props"
          ><UInput color="neutral" variant="outline" placeholder="Enter token"></UInput>
          <UButton color="neutral" variant="subtle" icon="i-lucide-clipboard"></UButton
        ></UFieldGroup>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With tooltip">
      <DocsDemo v-slot="{ props }">
        <FieldGroupTooltipExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With dropdown menu">
      <DocsDemo v-slot="{ props }">
        <FieldGroupDropdownExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With badge">
      <DocsDemo v-slot="{ props }">
        <FieldGroupBadgeExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
