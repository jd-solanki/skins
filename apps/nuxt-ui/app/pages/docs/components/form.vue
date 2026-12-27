<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import FormExampleBasic from "~/docs/examples/form/FormExampleBasic.vue";
import FormExampleElements from "~/docs/examples/form/FormExampleElements.vue";
import FormExampleErrorPattern from "~/docs/examples/form/FormExampleErrorPattern.vue";
import FormExampleHtml5Validation from "~/docs/examples/form/FormExampleHtml5Validation.vue";
import FormExampleJoi from "~/docs/examples/form/FormExampleJoi.vue";
import FormExampleNested from "~/docs/examples/form/FormExampleNested.vue";
import FormExampleNestedList from "~/docs/examples/form/FormExampleNestedList.vue";
import FormExampleOnError from "~/docs/examples/form/FormExampleOnError.vue";
import FormExampleRegle from "~/docs/examples/form/FormExampleRegle.vue";
import FormExampleSuperstruct from "~/docs/examples/form/FormExampleSuperstruct.vue";
import FormExampleValibot from "~/docs/examples/form/FormExampleValibot.vue";
import FormExampleYup from "~/docs/examples/form/FormExampleYup.vue";
import FormExampleZod from "~/docs/examples/form/FormExampleZod.vue";
const demo1 = { class: "w-60" };
const demo2 = { class: "w-60" };
const demo3 = { class: "w-60" };
const demo4 = { class: "w-60" };
const demo5 = { class: "w-60" };
const demo6 = { class: "w-60" };
const demo7 = { class: "w-60" };
const demo8 = { class: "w-60" };
const demo9 = { "validate-on": ["input", "change", "blur"] };
const demo10 = { class: "w-60" };
const demo11 = { class: "w-60" };
</script>
<template>
  <DocsPage slug="form">
    <DocsSection title="Schema validation">
      <DocsDemo :props="demo1" v-slot="{ props }">
        <FormExampleValibot v-bind="props" />
      </DocsDemo>
      <DocsDemo :props="demo2" v-slot="{ props }">
        <FormExampleZod v-bind="props" />
      </DocsDemo>
      <DocsDemo :props="demo3" v-slot="{ props }">
        <FormExampleRegle v-bind="props" />
      </DocsDemo>
      <DocsDemo :props="demo4" v-slot="{ props }">
        <FormExampleYup v-bind="props" />
      </DocsDemo>
      <DocsDemo :props="demo5" v-slot="{ props }">
        <FormExampleJoi v-bind="props" />
      </DocsDemo>
      <DocsDemo :props="demo6" v-slot="{ props }">
        <FormExampleSuperstruct v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Custom validation">
      <DocsDemo :props="demo7" v-slot="{ props }">
        <FormExampleBasic v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Error reporting">
      <DocsDemo :props="demo8" v-slot="{ props }">
        <FormExampleErrorPattern v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Input events">
      <DocsDemo
        :props="demo9"
        :controls="[
          { key: 'validate-on', label: 'validate-on', items: ['input', 'change', 'blur'] },
        ]"
        v-slot="{ props }"
      >
        <FormExampleElements v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Error event">
      <DocsDemo :props="demo10" v-slot="{ props }">
        <FormExampleOnError v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="HTML5 validation">
      <DocsDemo :props="demo11" v-slot="{ props }">
        <FormExampleHtml5Validation v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Nesting forms">
      <DocsDemo v-slot="{ props }">
        <FormExampleNested v-bind="props" />
      </DocsDemo>
      <DocsDemo v-slot="{ props }">
        <FormExampleNestedList v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
