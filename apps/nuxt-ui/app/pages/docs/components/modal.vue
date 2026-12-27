<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import ModalCommandPaletteExample from "~/docs/examples/modal/ModalCommandPaletteExample.vue";
import ModalFooterSlotExample from "~/docs/examples/modal/ModalFooterSlotExample.vue";
import ModalNestedExample from "~/docs/examples/modal/ModalNestedExample.vue";
import ModalOpenExample from "~/docs/examples/modal/ModalOpenExample.vue";
import ModalProgrammaticExample from "~/docs/examples/modal/ModalProgrammaticExample.vue";
const demo1 = { title: "Modal with title" };
const demo2 = {
  title: "Modal with description",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
};
const demo3 = {
  title: "Modal with close button",
  close: { color: "primary", variant: "outline", class: "rounded-full" },
};
const demo4 = { title: "Modal with close button", closeIcon: "i-lucide-arrow-right" };
const demo5 = { transition: false, title: "Modal without transition" };
const demo6 = { overlay: false, title: "Modal without overlay" };
const demo7 = { modal: false, title: "Modal interactive" };
const demo8 = { dismissible: false, modal: true, title: "Modal non-dismissible" };
const demo9 = { scrollable: true, overlay: true, title: "Modal scrollable" };
const demo10 = { fullscreen: true, title: "Modal fullscreen" };
const demo11 = { unmountOnHide: false, title: "Modal" };
</script>
<template>
  <DocsPage slug="modal">
    <DocsSection title="Usage">
      <DocsDemo theme="modal" v-slot="{ props }">
        <UModal v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #content> <Placeholder class="h-48 m-4"></Placeholder> </template
        ></UModal>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="modal"
        :props="demo1"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UModal v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-48"></Placeholder> </template
        ></UModal>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="modal"
        :props="demo2"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UModal v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-48"></Placeholder> </template
        ></UModal>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close">
      <DocsDemo
        theme="modal"
        :props="demo3"
        :controls="[{ key: 'close.class', label: 'close.class' }]"
        v-slot="{ props }"
      >
        <UModal v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-48"></Placeholder> </template
        ></UModal>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close Icon">
      <DocsDemo
        theme="modal"
        :props="demo4"
        :controls="[{ key: 'closeIcon', label: 'closeIcon' }]"
        v-slot="{ props }"
      >
        <UModal v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-48"></Placeholder> </template
        ></UModal>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Transition">
      <DocsDemo
        theme="modal"
        :props="demo5"
        :controls="[{ key: 'transition', label: 'transition' }]"
        v-slot="{ props }"
      >
        <UModal v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-48"></Placeholder> </template
        ></UModal>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Overlay">
      <DocsDemo
        theme="modal"
        :props="demo6"
        :controls="[{ key: 'overlay', label: 'overlay' }]"
        v-slot="{ props }"
      >
        <UModal v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-48"></Placeholder> </template
        ></UModal>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Modal">
      <DocsDemo
        theme="modal"
        :props="demo7"
        :controls="[{ key: 'modal', label: 'modal' }]"
        v-slot="{ props }"
      >
        <UModal v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-48"></Placeholder> </template
        ></UModal>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Dismissible">
      <DocsDemo
        theme="modal"
        :props="demo8"
        :controls="[
          { key: 'dismissible', label: 'dismissible' },
          { key: 'modal', label: 'modal' },
        ]"
        v-slot="{ props }"
      >
        <UModal v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-48"></Placeholder> </template
        ></UModal>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Scrollable">
      <DocsDemo
        theme="modal"
        :props="demo9"
        :controls="[
          { key: 'scrollable', label: 'scrollable' },
          { key: 'overlay', label: 'overlay' },
        ]"
        v-slot="{ props }"
      >
        <UModal v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-screen"></Placeholder> </template
        ></UModal>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Fullscreen">
      <DocsDemo theme="modal" :props="demo10" v-slot="{ props }">
        <UModal v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-full"></Placeholder> </template
        ></UModal>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Unmount">
      <DocsDemo
        theme="modal"
        :props="demo11"
        :controls="[{ key: 'unmountOnHide', label: 'unmountOnHide' }]"
        v-slot="{ props }"
      >
        <UModal v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-48"></Placeholder> </template
        ></UModal>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control open state">
      <DocsDemo v-slot="{ props }">
        <ModalOpenExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Programmatic usage">
      <DocsDemo v-slot="{ props }">
        <ModalProgrammaticExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Nested modals">
      <DocsDemo v-slot="{ props }">
        <ModalNestedExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With footer slot">
      <DocsDemo v-slot="{ props }">
        <ModalFooterSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With command palette">
      <DocsDemo v-slot="{ props }">
        <ModalCommandPaletteExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
