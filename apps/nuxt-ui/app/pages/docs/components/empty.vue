<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import EmptySlotsExample from "~/docs/examples/empty/EmptySlotsExample.vue";
const demo1 = { title: "No projects found" };
const demo2 = {
  title: "No projects found",
  description: "It looks like you haven't added any projects. Create one to get started.",
};
const demo3 = {
  icon: "i-lucide-file",
  title: "No projects found",
  description: "It looks like you haven't added any projects. Create one to get started.",
};
const demo4 = {
  "avatar.src": "https://github.com/nuxt.png",
  title: "No projects found",
  description: "It looks like you haven't added any projects. Create one to get started.",
};
const demo5 = {
  icon: "i-lucide-file",
  loading: true,
  title: "Loading projects",
  description: "Please wait while we fetch your projects.",
};
const demo6 = {
  icon: "i-lucide-file",
  loading: true,
  loadingIcon: "i-lucide-loader",
  title: "Loading projects",
  description: "Please wait while we fetch your projects.",
};
const demo7 = {
  icon: "i-lucide-file",
  title: "No projects found",
  description: "It looks like you haven't added any projects. Create one to get started.",
  actions: [
    { icon: "i-lucide-plus", label: "Create new" },
    { icon: "i-lucide-refresh-cw", label: "Refresh", color: "neutral", variant: "subtle" },
  ],
};
const demo8 = {
  variant: "naked",
  icon: "i-lucide-bell",
  title: "No notifications",
  description: "You're all caught up. New notifications will appear here.",
  actions: [{ icon: "i-lucide-refresh-cw", label: "Refresh", color: "neutral", variant: "subtle" }],
};
const demo9 = {
  size: "xl",
  icon: "i-lucide-bell",
  title: "No notifications",
  description: "You're all caught up. New notifications will appear here.",
  actions: [{ icon: "i-lucide-refresh-cw", label: "Refresh", color: "neutral", variant: "subtle" }],
};
</script>
<template>
  <DocsPage slug="empty">
    <DocsSection title="Usage">
      <DocsDemo>
        <UEmpty
          icon="i-lucide-file"
          title="No projects found"
          description="It looks like you haven't added any projects. Create one to get started."
          :actions="
            [
              { icon: 'i-lucide-plus', label: 'Create new' },
              {
                icon: 'i-lucide-refresh-cw',
                label: 'Refresh',
                color: 'neutral',
                variant: 'subtle',
              },
            ] as any
          "
        >
        </UEmpty>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Title">
      <DocsDemo
        theme="empty"
        :props="demo1"
        :controls="[{ key: 'title', label: 'title' }]"
        v-slot="{ props }"
      >
        <UEmpty v-bind="props"></UEmpty>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Description">
      <DocsDemo
        theme="empty"
        :props="demo2"
        :controls="[{ key: 'description', label: 'description' }]"
        v-slot="{ props }"
      >
        <UEmpty v-bind="props"></UEmpty>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Icon">
      <DocsDemo
        theme="empty"
        :props="demo3"
        :controls="[{ key: 'icon', label: 'icon' }]"
        v-slot="{ props }"
      >
        <UEmpty v-bind="props"></UEmpty>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Avatar">
      <DocsDemo
        theme="empty"
        :props="demo4"
        :controls="[{ key: 'avatar.src', label: 'avatar.src' }]"
        v-slot="{ props }"
      >
        <UEmpty v-bind="props"></UEmpty>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading">
      <DocsDemo
        theme="empty"
        :props="demo5"
        :controls="[{ key: 'loading', label: 'loading' }]"
        v-slot="{ props }"
      >
        <UEmpty v-bind="props"></UEmpty>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading Icon">
      <DocsDemo
        theme="empty"
        :props="demo6"
        :controls="[{ key: 'loadingIcon', label: 'loadingIcon' }]"
        v-slot="{ props }"
      >
        <UEmpty v-bind="props"></UEmpty>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Actions">
      <DocsDemo theme="empty" :props="demo7" v-slot="{ props }">
        <UEmpty v-bind="props"></UEmpty>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="empty"
        :props="demo8"
        :controls="[{ key: 'variant', label: 'variant' }]"
        v-slot="{ props }"
      >
        <UEmpty v-bind="props"></UEmpty>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="empty"
        :props="demo9"
        :controls="[{ key: 'size', label: 'size' }]"
        v-slot="{ props }"
      >
        <UEmpty v-bind="props"></UEmpty>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With slots">
      <DocsDemo v-slot="{ props }">
        <EmptySlotsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
