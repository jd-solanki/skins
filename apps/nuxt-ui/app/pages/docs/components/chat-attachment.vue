<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { name: "quarterly-report.pdf", type: "application/pdf" };
const demo2 = {
  name: "landscape.jpg",
  type: "image/jpeg",
  url: "https://picsum.photos/id/1015/200",
};
const demo3 = {
  description: "Uploaded 2 minutes ago",
  name: "quarterly-report.pdf",
  type: "application/pdf",
};
const demo4 = { status: "uploading", name: "quarterly-report.pdf", type: "application/pdf" };
const demo5 = {
  orientation: "vertical",
  name: "landscape.jpg",
  type: "image/jpeg",
  url: "https://picsum.photos/id/1015/200",
};
const demo6 = {
  variant: "thumbnail",
  name: "landscape.jpg",
  type: "image/jpeg",
  url: "https://picsum.photos/id/1015/200",
  removable: true,
};
const demo7 = { size: "sm", name: "quarterly-report.pdf", type: "application/pdf" };
const demo8 = { removable: true, name: "quarterly-report.pdf", type: "application/pdf" };
const demo9 = { icon: "i-lucide-file-text", name: "quarterly-report.pdf", type: "application/pdf" };
</script>
<template>
  <DocsPage slug="chat-attachment">
    <DocsSection title="Name">
      <DocsDemo
        theme="chatAttachment"
        :props="demo1"
        :controls="[
          { key: 'name', label: 'name' },
          { key: 'type', label: 'type' },
        ]"
        v-slot="{ props }"
      >
        <UChatAttachment v-bind="props"></UChatAttachment>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Url">
      <DocsDemo
        theme="chatAttachment"
        :props="demo2"
        :controls="[
          { key: 'name', label: 'name' },
          { key: 'type', label: 'type' },
          { key: 'url', label: 'url' },
        ]"
        v-slot="{ props }"
      >
        <UChatAttachment v-bind="props"></UChatAttachment>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="chatAttachment"
        :props="demo3"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UChatAttachment v-bind="props"></UChatAttachment>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Status">
      <DocsDemo
        theme="chatAttachment"
        :props="demo4"
        :controls="[{ key: 'status', label: 'status' }]"
        v-slot="{ props }"
      >
        <UChatAttachment v-bind="props"></UChatAttachment>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="chatAttachment"
        :props="demo5"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <UChatAttachment v-bind="props"></UChatAttachment>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="chatAttachment"
        :props="demo6"
        :controls="[{ key: 'variant', label: 'variant' }]"
        v-slot="{ props }"
      >
        <UChatAttachment v-bind="props"></UChatAttachment>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="chatAttachment"
        :props="demo7"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UChatAttachment v-bind="props"></UChatAttachment>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Removable">
      <DocsDemo
        theme="chatAttachment"
        :props="demo8"
        :controls="[{ key: 'removable', label: 'removable' }]"
        v-slot="{ props }"
      >
        <UChatAttachment v-bind="props"></UChatAttachment>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="chatAttachment"
        :props="demo9"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UChatAttachment v-bind="props"></UChatAttachment>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
