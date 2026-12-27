<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = {
  error: {
    status: 404,
    statusText: "Page not found",
    message: "The page you are looking for does not exist.",
  },
  class: "!min-h-96",
};
const demo2 = {
  icon: "i-lucide-file-x",
  error: {
    status: 404,
    statusText: "Page not found",
    message: "The page you are looking for does not exist.",
  },
  class: "!min-h-96",
};
const demo3 = {
  error: {
    status: 404,
    statusText: "Page not found",
    message: "The page you are looking for does not exist.",
  },
  class: "!min-h-96",
};
const demo4 = {
  clear: { color: "neutral", size: "xl", icon: "i-lucide-arrow-left", class: "rounded-full" },
  error: {
    status: 404,
    statusText: "Page not found",
    message: "The page you are looking for does not exist.",
  },
  class: "!min-h-96",
};
const demo5 = {
  redirect: "/docs/getting-started",
  error: {
    status: 404,
    statusText: "Page not found",
    message: "The page you are looking for does not exist.",
  },
  class: "!min-h-96",
};
</script>
<template>
  <DocsPage slug="error">
    <DocsSection title="Error">
      <DocsDemo
        theme="error"
        :props="demo1"
        :controls="[
          { key: 'error.status', label: 'error.status' },
          { key: 'error.statusText', label: 'error.statusText' },
          { key: 'error.message', label: 'error.message' },
        ]"
        v-slot="{ props }"
      >
        <UError v-bind="props"></UError>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="error"
        :props="demo2"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UError v-bind="props"></UError>
      </DocsDemo>
      <DocsDemo theme="error" :props="demo3" v-slot="{ props }">
        <UError v-bind="props"
          ><template #leading>
            <img
              src="https://github.com/nuxt.png"
              alt="Logo"
              class="size-10 rounded-full"
            /> </template
        ></UError>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Clear">
      <DocsDemo theme="error" :props="demo4" v-slot="{ props }">
        <UError v-bind="props"></UError>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Redirect">
      <DocsDemo
        theme="error"
        :props="demo5"
        :controls="[{ key: 'redirect', label: 'redirect' }]"
        v-slot="{ props }"
      >
        <UError v-bind="props"></UError>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
