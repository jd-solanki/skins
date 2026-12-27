<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { class: "w-full" };
const demo2 = { title: "Card with title", class: "w-full" };
const demo3 = {
  title: "Card with description",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  class: "w-full",
};
const demo4 = { variant: "subtle", class: "w-full" };
</script>
<template>
  <DocsPage slug="card">
    <DocsSection title="Usage">
      <DocsDemo theme="card" :props="demo1" v-slot="{ props }">
        <UCard v-bind="props"
          ><template #header>
            <Placeholder class="h-8"></Placeholder>
          </template>
          <template #default>
            <Placeholder class="h-32"></Placeholder>
          </template>
          <template #footer> <Placeholder class="h-8"></Placeholder> </template
        ></UCard>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="card"
        :props="demo2"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UCard v-bind="props"
          ><template #default> <Placeholder class="h-32"></Placeholder> </template
        ></UCard>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="card"
        :props="demo3"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UCard v-bind="props"
          ><template #default> <Placeholder class="h-32"></Placeholder> </template
        ></UCard>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="card"
        :props="demo4"
        :controls="[{ key: 'variant', label: 'variant' }]"
        v-slot="{ props }"
      >
        <UCard v-bind="props"
          ><template #header>
            <Placeholder class="h-8"></Placeholder>
          </template>
          <template #default>
            <Placeholder class="h-32"></Placeholder>
          </template>
          <template #footer> <Placeholder class="h-8"></Placeholder> </template
        ></UCard>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
