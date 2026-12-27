<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
const demo1 = { to: "", as: "button" };
const demo2 = { to: "/docs/components/link" };
const demo3 = {
  raw: true,
  to: "/docs/components/link",
  activeClass: "font-bold",
  inactiveClass: "text-muted",
};
</script>
<template>
  <DocsPage slug="link">
    <DocsSection title="Tag">
      <DocsDemo
        theme="link"
        :props="demo1"
        :controls="[
          { key: 'to', label: 'to' },
          { key: 'as', label: 'as' },
        ]"
        v-slot="{ props }"
      >
        <ULink v-bind="props"><template #default> Link </template></ULink>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Style">
      <DocsDemo
        theme="link"
        :props="demo2"
        :controls="[{ key: 'to', label: 'to' }]"
        v-slot="{ props }"
      >
        <ULink v-bind="props"><template #default> Link </template></ULink>
      </DocsDemo>
      <DocsDemo
        theme="link"
        :props="demo3"
        :controls="[
          { key: 'to', label: 'to' },
          { key: 'activeClass', label: 'activeClass' },
          { key: 'inactiveClass', label: 'inactiveClass' },
        ]"
        v-slot="{ props }"
      >
        <ULink v-bind="props">Link</ULink>
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
