<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import AvatarMaskExample from "~/docs/examples/avatar/AvatarMaskExample.vue";
import AvatarTooltipExample from "~/docs/examples/avatar/AvatarTooltipExample.vue";
const demo1 = { src: "https://github.com/benjamincanac.png" };
const demo2 = { src: "https://github.com/benjamincanac.png", loading: "lazy" };
const demo3 = { src: "https://github.com/benjamincanac.png", size: "xl", loading: "lazy" };
const demo4 = { icon: "i-lucide-image", size: "md" };
const demo5 = { text: "+1", size: "md" };
const demo6 = { alt: "Benjamin Canac", size: "md" };
const demo7 = { color: "primary", alt: "Benjamin Canac" };
const demo8 = {
  src: "https://github.com/benjamincanac.png",
  loading: "lazy",
  chip: { inset: true },
};
</script>
<template>
  <DocsPage slug="avatar">
    <DocsSection title="Usage">
      <DocsDemo theme="avatar" :props="demo1" v-slot="{ props }">
        <UAvatar v-bind="props"></UAvatar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Src">
      <DocsDemo
        theme="avatar"
        :props="demo2"
        :controls="[{ key: 'src', label: 'src' }]"
        v-slot="{ props }"
      >
        <UAvatar v-bind="props"></UAvatar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="avatar"
        :props="demo3"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UAvatar v-bind="props"></UAvatar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="avatar"
        :props="demo4"
        :controls="[
          { key: 'icon', label: 'icon' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <UAvatar v-bind="props"></UAvatar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Text">
      <DocsDemo
        theme="avatar"
        :props="demo5"
        :controls="[
          { key: 'text', label: 'text' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <UAvatar v-bind="props"></UAvatar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Alt">
      <DocsDemo
        theme="avatar"
        :props="demo6"
        :controls="[
          { key: 'alt', label: 'alt' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <UAvatar v-bind="props"></UAvatar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="avatar"
        :props="demo7"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'alt', label: 'alt' },
        ]"
        v-slot="{ props }"
      >
        <UAvatar v-bind="props"></UAvatar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Chip">
      <DocsDemo theme="avatar" :props="demo8" v-slot="{ props }">
        <UAvatar v-bind="props"></UAvatar>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With tooltip">
      <DocsDemo v-slot="{ props }">
        <AvatarTooltipExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With mask">
      <DocsDemo v-slot="{ props }">
        <AvatarMaskExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
