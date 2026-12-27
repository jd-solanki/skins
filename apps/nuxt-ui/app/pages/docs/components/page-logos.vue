<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import PageLogosWithItems from "~/docs/examples/page/PageLogosWithItems.vue";
import PageLogosWithSlot from "~/docs/examples/page/PageLogosWithSlot.vue";
const demo1 = {
  items: [
    "i-simple-icons-github",
    "i-simple-icons-discord",
    "i-simple-icons-x",
    "i-simple-icons-instagram",
    "i-simple-icons-linkedin",
    "i-simple-icons-facebook",
  ],
  class: "mb-10",
};
const demo2 = {
  title: "Trusted by the best front-end teams",
  items: [
    "i-simple-icons-github",
    "i-simple-icons-discord",
    "i-simple-icons-x",
    "i-simple-icons-instagram",
    "i-simple-icons-linkedin",
    "i-simple-icons-facebook",
  ],
  class: "my-10",
};
const demo3 = {
  title: "Trusted by the best front-end teams",
  marquee: true,
  items: [
    "i-simple-icons-github",
    "i-simple-icons-discord",
    "i-simple-icons-x",
    "i-simple-icons-instagram",
    "i-simple-icons-linkedin",
    "i-simple-icons-facebook",
  ],
  class: "my-10",
};
</script>
<template>
  <DocsPage slug="page-logos">
    <DocsSection title="Usage">
      <DocsDemo theme="pageLogos" :props="demo1" v-slot="{ props }">
        <UPageLogos v-bind="props"></UPageLogos>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="pageLogos"
        :props="demo2"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UPageLogos v-bind="props"></UPageLogos>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo frame-class="[&>div]:my-10" v-slot="{ props }">
        <PageLogosWithItems v-bind="props" />
      </DocsDemo>
      <DocsDemo frame-class="[&>div]:my-10" v-slot="{ props }">
        <PageLogosWithSlot v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Marquee">
      <DocsDemo
        theme="pageLogos"
        :props="demo3"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UPageLogos v-bind="props"></UPageLogos>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
