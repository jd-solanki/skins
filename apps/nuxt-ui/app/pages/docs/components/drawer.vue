<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import DrawerCommandPaletteExample from "~/docs/examples/drawer/DrawerCommandPaletteExample.vue";
import DrawerDismissibleExample from "~/docs/examples/drawer/DrawerDismissibleExample.vue";
import DrawerFooterSlotExample from "~/docs/examples/drawer/DrawerFooterSlotExample.vue";
import DrawerNestedExample from "~/docs/examples/drawer/DrawerNestedExample.vue";
import DrawerOpenExample from "~/docs/examples/drawer/DrawerOpenExample.vue";
import DrawerResponsiveExample from "~/docs/examples/drawer/DrawerResponsiveExample.vue";
const demo1 = { title: "Drawer with title" };
const demo2 = {
  title: "Drawer with description",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
};
const demo3 = {
  title: "Drawer with close button",
  close: { color: "primary", variant: "outline", class: "rounded-full" },
};
const demo4 = { title: "Drawer with close button", close: true, closeIcon: "i-lucide-arrow-right" };
const demo5 = { direction: "right" };
const demo6 = { direction: "right", inset: true };
const demo7 = { handle: false };
const demo8 = { handleOnly: true };
const demo9 = { overlay: false };
const demo10 = { modal: false };
const demo11 = { shouldScaleBackground: true, setBackgroundColorOnScale: true };
const demo12 = { noBodyStyles: true, overlay: false };
</script>
<template>
  <DocsPage slug="drawer">
    <DocsSection title="Usage">
      <DocsDemo theme="drawer" v-slot="{ props }">
        <UDrawer v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-up"
          ></UButton>
          <template #content> <Placeholder class="h-48 m-4"></Placeholder> </template
        ></UDrawer>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="drawer"
        :props="demo1"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UDrawer v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-up"
          ></UButton>
          <template #body> <Placeholder class="h-48"></Placeholder> </template
        ></UDrawer>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="drawer"
        :props="demo2"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UDrawer v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-up"
          ></UButton>
          <template #body> <Placeholder class="h-48"></Placeholder> </template
        ></UDrawer>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close">
      <DocsDemo
        theme="drawer"
        :props="demo3"
        :controls="[{ key: 'close.class', label: 'close.class' }]"
        v-slot="{ props }"
      >
        <UDrawer v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-up"
          ></UButton>
          <template #body> <Placeholder class="h-48"></Placeholder> </template
        ></UDrawer>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Close Icon">
      <DocsDemo
        theme="drawer"
        :props="demo4"
        :controls="[
          { key: 'close', label: 'close' },
          { key: 'closeIcon', label: 'closeIcon' },
        ]"
        v-slot="{ props }"
      >
        <UDrawer v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-up"
          ></UButton>
          <template #body> <Placeholder class="h-48"></Placeholder> </template
        ></UDrawer>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Direction">
      <DocsDemo
        theme="drawer"
        :props="demo5"
        :controls="[{ key: 'direction', label: 'direction' }]"
        v-slot="{ props }"
      >
        <UDrawer v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-up"
          ></UButton>
          <template #content>
            <Placeholder class="min-w-96 min-h-96 size-full m-4"></Placeholder> </template
        ></UDrawer>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Inset">
      <DocsDemo
        theme="drawer"
        :props="demo6"
        :controls="[
          { key: 'direction', label: 'direction' },
          { key: 'inset', label: 'inset' },
        ]"
        v-slot="{ props }"
      >
        <UDrawer v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-up"
          ></UButton>
          <template #content>
            <Placeholder class="min-w-96 min-h-96 size-full m-4"></Placeholder> </template
        ></UDrawer>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Handle">
      <DocsDemo
        theme="drawer"
        :props="demo7"
        :controls="[{ key: 'handle', label: 'handle' }]"
        v-slot="{ props }"
      >
        <UDrawer v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-up"
          ></UButton>
          <template #content> <Placeholder class="h-48 m-4"></Placeholder> </template
        ></UDrawer>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Handle Only">
      <DocsDemo
        theme="drawer"
        :props="demo8"
        :controls="[{ key: 'handleOnly', label: 'handleOnly' }]"
        v-slot="{ props }"
      >
        <UDrawer v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-up"
          ></UButton>
          <template #content> <Placeholder class="h-48 m-4"></Placeholder> </template
        ></UDrawer>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Overlay">
      <DocsDemo
        theme="drawer"
        :props="demo9"
        :controls="[{ key: 'overlay', label: 'overlay' }]"
        v-slot="{ props }"
      >
        <UDrawer v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-up"
          ></UButton>
          <template #content> <Placeholder class="h-48 m-4"></Placeholder> </template
        ></UDrawer>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Modal">
      <DocsDemo
        theme="drawer"
        :props="demo10"
        :controls="[{ key: 'modal', label: 'modal' }]"
        v-slot="{ props }"
      >
        <UDrawer v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-up"
          ></UButton>
          <template #content> <Placeholder class="h-48 m-4"></Placeholder> </template
        ></UDrawer>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Dismissible">
      <DocsDemo v-slot="{ props }">
        <DrawerDismissibleExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Scale Background">
      <DocsDemo
        theme="drawer"
        :props="demo11"
        :controls="[
          { key: 'shouldScaleBackground', label: 'shouldScaleBackground' },
          { key: 'setBackgroundColorOnScale', label: 'setBackgroundColorOnScale' },
        ]"
        v-slot="{ props }"
      >
        <UDrawer v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-up"
          ></UButton>
          <template #content> <Placeholder class="h-screen m-4"></Placeholder> </template
        ></UDrawer>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="No Body Styles">
      <DocsDemo
        theme="drawer"
        :props="demo12"
        :controls="[
          { key: 'noBodyStyles', label: 'noBodyStyles' },
          { key: 'overlay', label: 'overlay' },
        ]"
        v-slot="{ props }"
      >
        <UDrawer v-bind="props"
          ><UButton
            label="Open"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-up"
          ></UButton>
          <template #content> <Placeholder class="h-48 m-4"></Placeholder> </template
        ></UDrawer>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control open state">
      <DocsDemo v-slot="{ props }">
        <DrawerOpenExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Responsive drawer">
      <DocsDemo v-slot="{ props }">
        <DrawerResponsiveExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Nested drawers">
      <DocsDemo v-slot="{ props }">
        <DrawerNestedExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With footer slot">
      <DocsDemo v-slot="{ props }">
        <DrawerFooterSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With command palette">
      <DocsDemo v-slot="{ props }">
        <DrawerCommandPaletteExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
