<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { value: "K" };
const demo2 = { value: "meta" };
const demo3 = { color: "neutral" };
const demo4 = { color: "neutral", variant: "solid" };
const demo5 = { size: "lg" };
const demo6 = { class: "font-bold rounded-full", variant: "subtle" };
</script>
<template>
  <DocsPage slug="kbd">
    <DocsSection title="Usage">
      <DocsDemo theme="kbd" v-slot="{ props }">
        <UKbd v-bind="props"><template #default> K </template></UKbd>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Value">
      <DocsDemo
        theme="kbd"
        :props="demo1"
        :controls="[{ key: 'value', label: 'value' }]"
        v-slot="{ props }"
      >
        <UKbd v-bind="props"></UKbd>
      </DocsDemo>
      <DocsDemo
        theme="kbd"
        :props="demo2"
        :controls="[
          {
            key: 'value',
            label: 'value',
            items: [
              'meta',
              'win',
              'command',
              'shift',
              'ctrl',
              'option',
              'alt',
              'enter',
              'delete',
              'backspace',
              'escape',
              'tab',
              'capslock',
              'arrowup',
              'arrowright',
              'arrowdown',
              'arrowleft',
              'pageup',
              'pagedown',
              'home',
              'end',
            ],
          },
        ]"
        v-slot="{ props }"
      >
        <UKbd v-bind="props"></UKbd>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="kbd"
        :props="demo3"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UKbd v-bind="props"><template #default> K </template></UKbd>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="kbd"
        :props="demo4"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UKbd v-bind="props"><template #default> K </template></UKbd>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="kbd"
        :props="demo5"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UKbd v-bind="props"><template #default> K </template></UKbd>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="class prop">
      <DocsDemo
        theme="kbd"
        :props="demo6"
        :controls="[
          { key: 'class', label: 'class' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UKbd v-bind="props"><template #default> K </template></UKbd>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
