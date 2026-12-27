<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ChipShowExample from "~/docs/examples/chip/ChipShowExample.vue";
const demo1 = { color: "neutral" };
const demo2 = { size: "3xl" };
const demo3 = { text: 5, size: "3xl" };
const demo4 = { position: "bottom-left" };
const demo5 = { inset: true };
const demo6 = { standalone: true, inset: true };
</script>
<template>
  <DocsPage slug="chip">
    <DocsSection title="Usage">
      <DocsDemo theme="chip" v-slot="{ props }">
        <UChip v-bind="props"
          ><UButton icon="i-lucide-mail" color="neutral" variant="subtle"></UButton
        ></UChip>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="chip"
        :props="demo1"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UChip v-bind="props"
          ><UButton icon="i-lucide-mail" color="neutral" variant="subtle"></UButton
        ></UChip>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="chip"
        :props="demo2"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UChip v-bind="props"
          ><UButton icon="i-lucide-mail" color="neutral" variant="subtle"></UButton
        ></UChip>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Text">
      <DocsDemo
        theme="chip"
        :props="demo3"
        :controls="[
          { key: 'text', label: 'text' },
          { key: 'size', label: 'size' },
        ]"
        v-slot="{ props }"
      >
        <UChip v-bind="props"
          ><UButton icon="i-lucide-mail" color="neutral" variant="subtle"></UButton
        ></UChip>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Position">
      <DocsDemo
        theme="chip"
        :props="demo4"
        :controls="[{ key: 'position', label: 'position' }]"
        v-slot="{ props }"
      >
        <UChip v-bind="props"
          ><UButton icon="i-lucide-mail" color="neutral" variant="subtle"></UButton
        ></UChip>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Inset">
      <DocsDemo
        theme="chip"
        :props="demo5"
        :controls="[{ key: 'inset', label: 'inset' }]"
        v-slot="{ props }"
      >
        <UChip v-bind="props"
          ><UAvatar src="https://github.com/benjamincanac.png" loading="lazy"></UAvatar
        ></UChip>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Standalone">
      <DocsDemo
        theme="chip"
        :props="demo6"
        :controls="[
          { key: 'standalone', label: 'standalone' },
          { key: 'inset', label: 'inset' },
        ]"
        v-slot="{ props }"
      >
        <UChip v-bind="props"></UChip>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control visibility">
      <DocsDemo v-slot="{ props }">
        <ChipShowExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
