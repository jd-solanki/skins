<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import FileUploadDefaultSlotExample from "~/docs/examples/file-upload/FileUploadDefaultSlotExample.vue";
import FileUploadFilesBottomSlotExample from "~/docs/examples/file-upload/FileUploadFilesBottomSlotExample.vue";
import FileUploadFilesTopSlotExample from "~/docs/examples/file-upload/FileUploadFilesTopSlotExample.vue";
import FileUploadFormValidationExample from "~/docs/examples/file-upload/FileUploadFormValidationExample.vue";
import FileUploadItemsExample from "~/docs/examples/file-upload/FileUploadItemsExample.vue";
import FileUploadRejectExample from "~/docs/examples/file-upload/FileUploadRejectExample.vue";
import FileUploadStatusExample from "~/docs/examples/file-upload/FileUploadStatusExample.vue";
const demo1 = { modelValue: null, class: "w-96 min-h-48" };
const demo2 = { multiple: true, class: "w-96 min-h-48" };
const demo3 = { dropzone: false, class: "w-96 min-h-48" };
const demo4 = { interactive: false, class: "w-96 min-h-48" };
const demo5 = { accept: "image/*", class: "w-96 min-h-48" };
const demo6 = { label: "Drop your image here", class: "w-96 min-h-48" };
const demo7 = {
  label: "Drop your image here",
  description: "SVG, PNG, JPG or GIF (max. 2MB)",
  class: "w-96 min-h-48",
};
const demo8 = {
  icon: "i-lucide-image",
  label: "Drop your image here",
  description: "SVG, PNG, JPG or GIF (max. 2MB)",
  class: "w-96 min-h-48",
};
const demo9 = {
  color: "neutral",
  highlight: true,
  label: "Drop your image here",
  description: "SVG, PNG, JPG or GIF (max. 2MB)",
  class: "w-96 min-h-48",
};
const demo10 = { variant: "button" };
const demo11 = {
  size: "xl",
  variant: "area",
  label: "Drop your image here",
  description: "SVG, PNG, JPG or GIF (max. 2MB)",
};
const demo12 = {
  layout: "list",
  multiple: true,
  label: "Drop your images here",
  description: "SVG, PNG, JPG or GIF (max. 2MB)",
  class: "w-96",
  ui: { base: "min-h-48" },
};
const demo13 = {
  position: "inside",
  layout: "list",
  multiple: true,
  label: "Drop your images here",
  description: "SVG, PNG, JPG or GIF (max. 2MB)",
  class: "w-96",
  ui: { base: "min-h-48" },
};
</script>
<template>
  <DocsPage slug="file-upload">
    <DocsSection title="Usage">
      <DocsDemo theme="fileUpload" :props="demo1" v-slot="{ props }">
        <UFileUpload v-bind="props"></UFileUpload>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Multiple">
      <DocsDemo
        theme="fileUpload"
        :props="demo2"
        :controls="[{ key: 'multiple', label: 'multiple' }]"
        v-slot="{ props }"
      >
        <UFileUpload v-bind="props"></UFileUpload>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Dropzone">
      <DocsDemo
        theme="fileUpload"
        :props="demo3"
        :controls="[{ key: 'dropzone', label: 'dropzone' }]"
        v-slot="{ props }"
      >
        <UFileUpload v-bind="props"></UFileUpload>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Interactive">
      <DocsDemo
        theme="fileUpload"
        :props="demo4"
        :controls="[{ key: 'interactive', label: 'interactive' }]"
        v-slot="{ props }"
      >
        <UFileUpload v-bind="props"></UFileUpload>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Accept">
      <DocsDemo theme="fileUpload" :props="demo5" v-slot="{ props }">
        <UFileUpload v-bind="props"></UFileUpload>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Label">
      <DocsDemo
        theme="fileUpload"
        :props="demo6"
        :controls="[{ key: 'label', label: 'label' }]"
        v-slot="{ props }"
      >
        <UFileUpload v-bind="props"></UFileUpload>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="fileUpload"
        :props="demo7"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UFileUpload v-bind="props"></UFileUpload>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="fileUpload"
        :props="demo8"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UFileUpload v-bind="props"></UFileUpload>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="fileUpload"
        :props="demo9"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UFileUpload v-bind="props"></UFileUpload>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="fileUpload"
        :props="demo10"
        :controls="[{ key: 'variant', label: 'variant' }]"
        v-slot="{ props }"
      >
        <UFileUpload v-bind="props"></UFileUpload>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="fileUpload"
        :props="demo11"
        :controls="[
          { key: 'size', label: 'size' },
          { key: 'variant', label: 'variant' },
        ]"
        v-slot="{ props }"
      >
        <UFileUpload v-bind="props"></UFileUpload>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Layout">
      <DocsDemo
        theme="fileUpload"
        :props="demo12"
        :controls="[{ key: 'layout', label: 'layout' }]"
        v-slot="{ props }"
      >
        <UFileUpload v-bind="props"></UFileUpload>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Position">
      <DocsDemo
        theme="fileUpload"
        :props="demo13"
        :controls="[{ key: 'position', label: 'position' }]"
        v-slot="{ props }"
      >
        <UFileUpload v-bind="props"></UFileUpload>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With custom file items">
      <DocsDemo v-slot="{ props }">
        <FileUploadItemsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With upload status">
      <DocsDemo v-slot="{ props }">
        <FileUploadStatusExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With Form validation">
      <DocsDemo v-slot="{ props }">
        <FileUploadFormValidationExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With rejected files">
      <DocsDemo v-slot="{ props }">
        <FileUploadRejectExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With default slot">
      <DocsDemo v-slot="{ props }">
        <FileUploadDefaultSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With files-bottom slot">
      <DocsDemo v-slot="{ props }">
        <FileUploadFilesBottomSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With files-top slot">
      <DocsDemo v-slot="{ props }">
        <FileUploadFilesTopSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
