<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import TooltipCursorExample from "~/docs/examples/tooltip/TooltipCursorExample.vue";
import TooltipOpenExample from "~/docs/examples/tooltip/TooltipOpenExample.vue";
const demo1 = { text: "Open on GitHub" };
const demo2 = { text: "Open on GitHub" };
const demo3 = { text: "Open on GitHub", kbds: ["meta", "G"] };
const demo4 = { delayDuration: 0, text: "Open on GitHub" };
const demo5 = {
  content: { align: "center", side: "bottom", sideOffset: 8 },
  text: "Open on GitHub",
};
const demo6 = { arrow: true, text: "Open on GitHub" };
const demo7 = { disabled: true, text: "Open on GitHub" };
</script>
<template>
  <DocsPage slug="tooltip">
    <DocsSection title="Usage">
      <DocsDemo theme="tooltip" :props="demo1" v-slot="{ props }">
        <UTooltip v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton
        ></UTooltip>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Text">
      <DocsDemo
        theme="tooltip"
        :props="demo2"
        :controls="[{ key: 'text', label: 'text' }]"
        v-slot="{ props }"
      >
        <UTooltip v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton
        ></UTooltip>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Kbds">
      <DocsDemo theme="tooltip" :props="demo3" v-slot="{ props }">
        <UTooltip v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton
        ></UTooltip>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Delay">
      <DocsDemo
        theme="tooltip"
        :props="demo4"
        :controls="[{ key: 'delayDuration', label: 'delayDuration' }]"
        v-slot="{ props }"
      >
        <UTooltip v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton
        ></UTooltip>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Content">
      <DocsDemo
        theme="tooltip"
        :props="demo5"
        :controls="[
          { key: 'content.align', label: 'content.align', items: ['start', 'center', 'end'] },
          { key: 'content.side', label: 'content.side', items: ['right', 'left', 'top', 'bottom'] },
          { key: 'content.sideOffset', label: 'content.sideOffset' },
        ]"
        v-slot="{ props }"
      >
        <UTooltip v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton
        ></UTooltip>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Arrow">
      <DocsDemo theme="tooltip" :props="demo6" v-slot="{ props }">
        <UTooltip v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton
        ></UTooltip>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="tooltip"
        :props="demo7"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        v-slot="{ props }"
      >
        <UTooltip v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton
        ></UTooltip>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control open state">
      <DocsDemo v-slot="{ props }">
        <TooltipOpenExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With following cursor">
      <DocsDemo v-slot="{ props }">
        <TooltipCursorExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
