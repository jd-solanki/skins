<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import PopoverAnchorSlotExample from "~/docs/examples/popover/PopoverAnchorSlotExample.vue";
import PopoverCommandPaletteExample from "~/docs/examples/popover/PopoverCommandPaletteExample.vue";
import PopoverCursorExample from "~/docs/examples/popover/PopoverCursorExample.vue";
import PopoverDismissibleExample from "~/docs/examples/popover/PopoverDismissibleExample.vue";
import PopoverOpenExample from "~/docs/examples/popover/PopoverOpenExample.vue";
const demo1 = { mode: "hover", enableTouch: true };
const demo2 = { mode: "hover", openDelay: 500, closeDelay: 300 };
const demo3 = { content: { align: "center", side: "bottom", sideOffset: 8 } };
const demo4 = { arrow: true };
const demo5 = { modal: true };
</script>
<template>
  <DocsPage slug="popover">
    <DocsSection title="Usage">
      <DocsDemo theme="popover" v-slot="{ props }">
        <UPopover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #content> <Placeholder class="size-48 m-4 inline-flex"></Placeholder> </template
        ></UPopover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Mode">
      <DocsDemo
        theme="popover"
        :props="demo1"
        :controls="[
          { key: 'mode', label: 'mode', items: ['click', 'hover'] },
          { key: 'enableTouch', label: 'enableTouch' },
        ]"
        v-slot="{ props }"
      >
        <UPopover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #content> <Placeholder class="size-48 m-4 inline-flex"></Placeholder> </template
        ></UPopover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Delay">
      <DocsDemo
        theme="popover"
        :props="demo2"
        :controls="[
          { key: 'openDelay', label: 'openDelay' },
          { key: 'closeDelay', label: 'closeDelay' },
        ]"
        v-slot="{ props }"
      >
        <UPopover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #content> <Placeholder class="size-48 m-4 inline-flex"></Placeholder> </template
        ></UPopover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Content">
      <DocsDemo
        theme="popover"
        :props="demo3"
        :controls="[
          { key: 'content.align', label: 'content.align', items: ['start', 'center', 'end'] },
          { key: 'content.side', label: 'content.side', items: ['right', 'left', 'top', 'bottom'] },
          { key: 'content.sideOffset', label: 'content.sideOffset' },
        ]"
        v-slot="{ props }"
      >
        <UPopover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #content> <Placeholder class="size-48 m-4 inline-flex"></Placeholder> </template
        ></UPopover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Arrow">
      <DocsDemo theme="popover" :props="demo4" v-slot="{ props }">
        <UPopover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #content> <Placeholder class="size-48 m-4 inline-flex"></Placeholder> </template
        ></UPopover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Modal">
      <DocsDemo
        theme="popover"
        :props="demo5"
        :controls="[{ key: 'modal', label: 'modal' }]"
        v-slot="{ props }"
      >
        <UPopover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #content> <Placeholder class="size-48 m-4 inline-flex"></Placeholder> </template
        ></UPopover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Dismissible">
      <DocsDemo v-slot="{ props }">
        <PopoverDismissibleExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control open state">
      <DocsDemo v-slot="{ props }">
        <PopoverOpenExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With command palette">
      <DocsDemo v-slot="{ props }">
        <PopoverCommandPaletteExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With following cursor">
      <DocsDemo v-slot="{ props }">
        <PopoverCursorExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With anchor slot">
      <DocsDemo v-slot="{ props }">
        <PopoverAnchorSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
