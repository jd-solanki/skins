<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { orientation: "vertical", class: "h-48" };
const demo2 = { label: "Hello World" };
const demo3 = { position: "start", label: "Hello World" };
const demo4 = { icon: "i-simple-icons-nuxtdotjs" };
const demo5 = { avatar: { src: "https://github.com/nuxt.png", loading: "lazy" } };
const demo6 = { color: "primary", type: "solid" };
const demo7 = { type: "dashed" };
const demo8 = { size: "lg" };
</script>
<template>
  <DocsPage slug="separator">
    <DocsSection title="Usage">
      <DocsDemo theme="separator" frame-class="p-8" v-slot="{ props }">
        <USeparator v-bind="props"></USeparator>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="separator"
        :props="demo1"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        frame-class="p-8"
        v-slot="{ props }"
      >
        <USeparator v-bind="props"></USeparator>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Label">
      <DocsDemo
        theme="separator"
        :props="demo2"
        :controls="[{ key: 'label', label: 'label' }]"
        frame-class="p-8"
        v-slot="{ props }"
      >
        <USeparator v-bind="props"></USeparator>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Position">
      <DocsDemo
        theme="separator"
        :props="demo3"
        :controls="[
          { key: 'position', label: 'position' },
          { key: 'label', label: 'label' },
        ]"
        frame-class="p-8"
        v-slot="{ props }"
      >
        <USeparator v-bind="props"></USeparator>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="separator"
        :props="demo4"
        :controls="[{ key: 'icon', label: 'icon' }]"
        frame-class="p-8"
        v-slot="{ props }"
      >
        <USeparator v-bind="props"></USeparator>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        theme="separator"
        :props="demo5"
        :controls="[{ key: 'avatar.src', label: 'avatar.src' }]"
        frame-class="p-8"
        v-slot="{ props }"
      >
        <USeparator v-bind="props"></USeparator>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="separator"
        :props="demo6"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'type', label: 'type' },
        ]"
        frame-class="p-8"
        v-slot="{ props }"
      >
        <USeparator v-bind="props"></USeparator>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Type">
      <DocsDemo
        theme="separator"
        :props="demo7"
        :controls="[{ key: 'type', label: 'type' }]"
        frame-class="p-8"
        v-slot="{ props }"
      >
        <USeparator v-bind="props"></USeparator>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="separator"
        :props="demo8"
        :controls="[{ key: 'size', label: 'size' }]"
        frame-class="p-8"
        v-slot="{ props }"
      >
        <USeparator v-bind="props"></USeparator>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
