<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import HeaderExample from "~/docs/examples/header/HeaderExample.vue";
const demo1 = { class: "w-full" };
const demo2 = { title: "Nuxt UI", class: "w-full" };
const demo3 = { class: "w-full" };
const demo4 = { to: "/docs", class: "w-full" };
const demo5 = { class: "w-full" };
const demo6 = { class: "w-full", mode: "drawer" };
const demo7 = { class: "w-full" };
const demo8 = { class: "w-full" };
const demo9 = { class: "w-full" };
</script>
<template>
  <DocsPage slug="header">
    <DocsSection title="Usage">
      <DocsDemo :props="demo1" frame-class="!px-0 !pt-0" overflow-hidden v-slot="{ props }">
        <HeaderExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="header"
        :props="demo2"
        :controls="[{ key: 'title', label: 'title' }]"
        frame-class="!px-0 !pt-0"
        v-slot="{ props }"
      >
        <UHeader v-bind="props"></UHeader>
      </DocsDemo>
      <DocsDemo
        theme="header"
        :props="demo3"
        frame-class="!px-0 !pt-0"
        overflow-hidden
        v-slot="{ props }"
      >
        <UHeader v-bind="props"
          ><template #title> <Logo class="h-6 w-auto"></Logo> </template
        ></UHeader>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="To">
      <DocsDemo
        theme="header"
        :props="demo4"
        :controls="[{ key: 'to', label: 'to' }]"
        frame-class="!px-0 !pt-0"
        v-slot="{ props }"
      >
        <UHeader v-bind="props"></UHeader>
      </DocsDemo>
      <DocsDemo
        theme="header"
        :props="demo5"
        frame-class="!px-0 !pt-0"
        overflow-hidden
        v-slot="{ props }"
      >
        <UHeader v-bind="props"
          ><template #left>
            <NuxtLink to="/docs">
              <Logo class="h-6 w-auto"></Logo>
            </NuxtLink> </template
        ></UHeader>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Mode">
      <DocsDemo
        :props="demo6"
        :controls="[{ key: 'mode', label: 'mode', items: ['modal', 'slideover', 'drawer'] }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <DocsFrame name="header-menu-example" :query="props" style="height: 300px" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Toggle">
      <DocsDemo :props="demo7" frame-class="!p-0" v-slot="{ props }">
        <DocsFrame name="header-toggle-example" :query="props" style="height: 300px" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Toggle Side">
      <DocsDemo :props="demo8" frame-class="!p-0" v-slot="{ props }">
        <DocsFrame name="header-toggle-side-example" :query="props" style="height: 300px" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With animated toggle">
      <DocsDemo :props="demo9" frame-class="!p-0" v-slot="{ props }">
        <DocsFrame name="header-toggle-animated-example" :query="props" style="height: 300px" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
