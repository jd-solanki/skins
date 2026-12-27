<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { label: "Badge" };
const demo2 = { color: "neutral" };
const demo3 = { color: "neutral", variant: "outline" };
const demo4 = { size: "xl" };
const demo5 = { icon: "i-lucide-rocket", size: "md", color: "primary", variant: "solid" };
const demo6 = { trailingIcon: "i-lucide-arrow-right", size: "md" };
const demo7 = {
  avatar: { src: "https://github.com/nuxt.png", loading: "lazy" },
  size: "md",
  color: "neutral",
  variant: "outline",
};
const demo8 = { class: "font-bold rounded-full" };
</script>
<template>
  <DocsPage slug="badge">
    <DocsSection title="Usage">
      <DocsDemo theme="badge" v-slot="{ props }">
        <UBadge v-bind="props"><template #default> Badge </template></UBadge>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Label">
      <DocsDemo
        theme="badge"
        :props="demo1"
        :controls="[{ key: 'label', label: 'label' }]"
        v-slot="{ props }"
      >
        <UBadge v-bind="props"></UBadge>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="badge"
        :props="demo2"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UBadge v-bind="props"><template #default> Badge </template></UBadge>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="badge"
        :props="demo3"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UBadge v-bind="props"><template #default> Badge </template></UBadge>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="badge"
        :props="demo4"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UBadge v-bind="props"><template #default> Badge </template></UBadge>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="badge"
        :props="demo5"
        :controls="[
          { key: 'icon', label: 'icon' },
          { key: 'size', label: 'size' },
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UBadge v-bind="props"><template #default> Badge </template></UBadge>
      </DocsDemo>
      <DocsDemo
        theme="badge"
        :props="demo6"
        :controls="[
          { key: 'trailingIcon', label: 'trailingIcon' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <UBadge v-bind="props"><template #default> Badge </template></UBadge>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        theme="badge"
        :props="demo7"
        :controls="[
          { key: 'avatar.src', label: 'avatar.src' },
          { key: 'size', label: 'size' },
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UBadge v-bind="props"><template #default> Badge </template></UBadge>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="class prop">
      <DocsDemo
        theme="badge"
        :props="demo8"
        :controls="[{ key: 'class', label: 'class' }]"
        v-slot="{ props }"
      >
        <UBadge v-bind="props"><template #default> Badge </template></UBadge>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
