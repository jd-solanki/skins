<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { name: "John Doe" };
const demo2 = { name: "John Doe", description: "Software Engineer" };
const demo3 = {
  name: "John Doe",
  description: "Software Engineer",
  avatar: { src: "https://i.pravatar.cc/150?u=john-doe", loading: "lazy", icon: "i-lucide-image" },
};
const demo4 = {
  name: "John Doe",
  description: "Software Engineer",
  "avatar.src": "https://i.pravatar.cc/150?u=john-doe",
  chip: { color: "primary", position: "top-right" },
};
const demo5 = {
  name: "John Doe",
  description: "Software Engineer",
  "avatar.src": "https://i.pravatar.cc/150?u=john-doe",
  chip: true,
  size: "xl",
};
const demo6 = {
  orientation: "vertical",
  name: "John Doe",
  description: "Software Engineer",
  "avatar.src": "https://i.pravatar.cc/150?u=john-doe",
};
const demo7 = {
  to: "https://github.com/benjamincanac",
  target: "_blank",
  name: "Benjamin Canac",
  description: "Software Engineer",
  "avatar.src": "https://github.com/benjamincanac.png",
};
</script>
<template>
  <DocsPage slug="user">
    <DocsSection title="Name">
      <DocsDemo
        theme="user"
        :props="demo1"
        :controls="[{ key: 'name', label: 'name' }]"
        v-slot="{ props }"
      >
        <UUser v-bind="props"></UUser>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="user"
        :props="demo2"
        :controls="[
          { key: 'name', label: 'name' },
          { key: 'description', label: 'description' },
        ]"
        v-slot="{ props }"
      >
        <UUser v-bind="props"></UUser>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        theme="user"
        :props="demo3"
        :controls="[
          { key: 'avatar.src', label: 'avatar.src' },
          { key: 'avatar.loading', label: 'avatar.loading' },
          { key: 'avatar.icon', label: 'avatar.icon' },
        ]"
        v-slot="{ props }"
      >
        <UUser v-bind="props"></UUser>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Chip">
      <DocsDemo
        theme="user"
        :props="demo4"
        :controls="[
          {
            key: 'chip.color',
            label: 'chip.color',
            items: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'],
          },
          {
            key: 'chip.position',
            label: 'chip.position',
            items: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
          },
        ]"
        v-slot="{ props }"
      >
        <UUser v-bind="props"></UUser>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="user"
        :props="demo5"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UUser v-bind="props"></UUser>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="user"
        :props="demo6"
        :controls="[
          { key: 'orientation', label: 'orientation' },
          { key: 'name', label: 'name' },
          { key: 'description', label: 'description' },
        ]"
        v-slot="{ props }"
      >
        <UUser v-bind="props"></UUser>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Link">
      <DocsDemo
        theme="user"
        :props="demo7"
        :controls="[{ key: 'to', label: 'to' }]"
        v-slot="{ props }"
      >
        <UUser v-bind="props"></UUser>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
