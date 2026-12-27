<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ThemeDeepExample from "~/docs/examples/theme/ThemeDeepExample.vue";
import ThemeFormExample from "~/docs/examples/theme/ThemeFormExample.vue";
import ThemeMultipleExample from "~/docs/examples/theme/ThemeMultipleExample.vue";
import ThemeNestedExample from "~/docs/examples/theme/ThemeNestedExample.vue";
import ThemePriorityExample from "~/docs/examples/theme/ThemePriorityExample.vue";
import ThemePropsExample from "~/docs/examples/theme/ThemePropsExample.vue";
import ThemeProseExample from "~/docs/examples/theme/ThemeProseExample.vue";
import ThemeUiExample from "~/docs/examples/theme/ThemeUiExample.vue";
</script>
<template>
  <DocsPage slug="theme">
    <DocsSection title="Slot classes">
      <DocsDemo v-slot="{ props }">
        <ThemeUiExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Prop defaults">
      <DocsDemo v-slot="{ props }">
        <ThemePropsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Multiple components">
      <DocsDemo v-slot="{ props }">
        <ThemeMultipleExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Nested themes">
      <DocsDemo v-slot="{ props }">
        <ThemeNestedExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Explicit priority">
      <DocsDemo v-slot="{ props }">
        <ThemePriorityExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Deep propagation">
      <DocsDemo v-slot="{ props }">
        <ThemeDeepExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Form components">
      <DocsDemo v-slot="{ props }">
        <ThemeFormExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Prose components">
      <DocsDemo v-slot="{ props }">
        <ThemeProseExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
