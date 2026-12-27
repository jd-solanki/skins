<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import SlideoverFooterSlotExample from "~/docs/examples/slideover/SlideoverFooterSlotExample.vue";
import SlideoverNestedExample from "~/docs/examples/slideover/SlideoverNestedExample.vue";
import SlideoverOpenExample from "~/docs/examples/slideover/SlideoverOpenExample.vue";
import SlideoverProgrammaticExample from "~/docs/examples/slideover/SlideoverProgrammaticExample.vue";
const demo1 = { title: "Slideover with title" };
const demo2 = {
  title: "Slideover with description",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
};
const demo3 = {
  title: "Slideover with close button",
  close: { color: "primary", variant: "outline", class: "rounded-full" },
};
const demo4 = { title: "Slideover with close button", closeIcon: "i-lucide-arrow-right" };
const demo5 = { side: "left", title: "Slideover with side" };
const demo6 = { side: "right", inset: true, title: "Slideover with inset" };
const demo7 = { transition: false, title: "Slideover without transition" };
const demo8 = { overlay: false, title: "Slideover without overlay" };
const demo9 = { modal: false, title: "Slideover interactive" };
const demo10 = { dismissible: false, modal: true, title: "Slideover non-dismissible" };
const demo11 = { unmountOnHide: false, title: "Slideover" };
</script>
<template>
  <DocsPage slug="slideover">
    <DocsSection title="Usage">
      <DocsDemo theme="slideover" v-slot="{ props }">
        <USlideover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #content> <Placeholder class="h-full m-4"></Placeholder> </template
        ></USlideover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="slideover"
        :props="demo1"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <USlideover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-full"></Placeholder> </template
        ></USlideover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="slideover"
        :props="demo2"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <USlideover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-full"></Placeholder> </template
        ></USlideover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close">
      <DocsDemo
        theme="slideover"
        :props="demo3"
        :controls="[{ key: 'close.class', label: 'close.class' }]"
        v-slot="{ props }"
      >
        <USlideover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-full"></Placeholder> </template
        ></USlideover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close Icon">
      <DocsDemo
        theme="slideover"
        :props="demo4"
        :controls="[{ key: 'closeIcon', label: 'closeIcon' }]"
        v-slot="{ props }"
      >
        <USlideover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-full"></Placeholder> </template
        ></USlideover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Side">
      <DocsDemo
        theme="slideover"
        :props="demo5"
        :controls="[{ key: 'side', label: 'side' }]"
        v-slot="{ props }"
      >
        <USlideover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-full min-h-48"></Placeholder> </template
        ></USlideover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Inset">
      <DocsDemo
        theme="slideover"
        :props="demo6"
        :controls="[
          { key: 'side', label: 'side' },
          { key: 'inset', label: 'inset' },
        ]"
        v-slot="{ props }"
      >
        <USlideover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body>
            <Placeholder class="min-w-96 min-h-96 size-full"></Placeholder> </template
        ></USlideover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Transition">
      <DocsDemo
        theme="slideover"
        :props="demo7"
        :controls="[{ key: 'transition', label: 'transition' }]"
        v-slot="{ props }"
      >
        <USlideover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-full"></Placeholder> </template
        ></USlideover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Overlay">
      <DocsDemo
        theme="slideover"
        :props="demo8"
        :controls="[{ key: 'overlay', label: 'overlay' }]"
        v-slot="{ props }"
      >
        <USlideover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-full"></Placeholder> </template
        ></USlideover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Modal">
      <DocsDemo
        theme="slideover"
        :props="demo9"
        :controls="[{ key: 'modal', label: 'modal' }]"
        v-slot="{ props }"
      >
        <USlideover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-full"></Placeholder> </template
        ></USlideover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Dismissible">
      <DocsDemo
        theme="slideover"
        :props="demo10"
        :controls="[
          { key: 'dismissible', label: 'dismissible' },
          { key: 'modal', label: 'modal' },
        ]"
        v-slot="{ props }"
      >
        <USlideover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-full"></Placeholder> </template
        ></USlideover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Unmount">
      <DocsDemo
        theme="slideover"
        :props="demo11"
        :controls="[{ key: 'unmountOnHide', label: 'unmountOnHide' }]"
        v-slot="{ props }"
      >
        <USlideover v-bind="props"
          ><UButton label="Open" color="neutral" variant="subtle"></UButton>
          <template #body> <Placeholder class="h-full"></Placeholder> </template
        ></USlideover>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control open state">
      <DocsDemo v-slot="{ props }">
        <SlideoverOpenExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Programmatic usage">
      <DocsDemo v-slot="{ props }">
        <SlideoverProgrammaticExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Nested slideovers">
      <DocsDemo v-slot="{ props }">
        <SlideoverNestedExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With footer slot">
      <DocsDemo v-slot="{ props }">
        <SlideoverFooterSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
