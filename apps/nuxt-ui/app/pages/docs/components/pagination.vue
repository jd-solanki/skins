<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import PaginationLinksExample from "~/docs/examples/pagination/PaginationLinksExample.vue";
const demo1 = { page: 5, total: 100 };
const demo2 = { page: 5, total: 100 };
const demo3 = { page: 5, itemsPerPage: 20, total: 100 };
const demo4 = { page: 5, siblingCount: 1, total: 100 };
const demo5 = { page: 5, showEdges: true, siblingCount: 1, total: 100 };
const demo6 = { page: 5, showControls: false, showEdges: true, total: 100 };
const demo7 = { page: 5, color: "primary", total: 100 };
const demo8 = { page: 5, color: "neutral", variant: "subtle", total: 100 };
const demo9 = { page: 5, activeColor: "neutral", total: 100 };
const demo10 = { page: 5, activeColor: "primary", activeVariant: "subtle", total: 100 };
const demo11 = { page: 5, size: "xl", total: 100 };
const demo12 = { page: 5, total: 100, disabled: true };
</script>
<template>
  <DocsPage slug="pagination">
    <DocsSection title="Usage">
      <DocsDemo theme="pagination" :props="demo1" :model="['page']" v-slot="{ props }">
        <UPagination v-bind="props"></UPagination>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Total">
      <DocsDemo
        theme="pagination"
        :props="demo2"
        :controls="[
          { key: 'page', label: 'page' },
          { key: 'total', label: 'total' },
        ]"
        :model="['page']"
        v-slot="{ props }"
      >
        <UPagination v-bind="props"></UPagination>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items Per Page">
      <DocsDemo
        theme="pagination"
        :props="demo3"
        :controls="[
          { key: 'itemsPerPage', label: 'itemsPerPage' },
          { key: 'total', label: 'total' },
        ]"
        :model="['page']"
        v-slot="{ props }"
      >
        <UPagination v-bind="props"></UPagination>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Sibling Count">
      <DocsDemo
        theme="pagination"
        :props="demo4"
        :controls="[{ key: 'siblingCount', label: 'siblingCount' }]"
        :model="['page']"
        v-slot="{ props }"
      >
        <UPagination v-bind="props"></UPagination>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Show Edges">
      <DocsDemo
        theme="pagination"
        :props="demo5"
        :controls="[
          { key: 'showEdges', label: 'showEdges' },
          { key: 'siblingCount', label: 'siblingCount' },
        ]"
        :model="['page']"
        v-slot="{ props }"
      >
        <UPagination v-bind="props"></UPagination>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Show Controls">
      <DocsDemo
        theme="pagination"
        :props="demo6"
        :controls="[
          { key: 'showControls', label: 'showControls' },
          { key: 'showEdges', label: 'showEdges' },
        ]"
        :model="['page']"
        v-slot="{ props }"
      >
        <UPagination v-bind="props"></UPagination>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="pagination"
        :props="demo7"
        :controls="[
          {
            key: 'color',
            label: 'color',
            items: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'],
          },
        ]"
        :model="['page']"
        v-slot="{ props }"
      >
        <UPagination v-bind="props"></UPagination>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="pagination"
        :props="demo8"
        :controls="[
          {
            key: 'color',
            label: 'color',
            items: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'],
          },
          {
            key: 'variant',
            label: 'variant',
            items: ['solid', 'outline', 'soft', 'subtle', 'ghost', 'link'],
          },
        ]"
        :model="['page']"
        v-slot="{ props }"
      >
        <UPagination v-bind="props"></UPagination>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Active Color">
      <DocsDemo
        theme="pagination"
        :props="demo9"
        :controls="[
          {
            key: 'activeColor',
            label: 'activeColor',
            items: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'],
          },
        ]"
        :model="['page']"
        v-slot="{ props }"
      >
        <UPagination v-bind="props"></UPagination>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Active Variant">
      <DocsDemo
        theme="pagination"
        :props="demo10"
        :controls="[
          {
            key: 'activeColor',
            label: 'activeColor',
            items: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'],
          },
          {
            key: 'activeVariant',
            label: 'activeVariant',
            items: ['solid', 'outline', 'soft', 'subtle', 'ghost', 'link'],
          },
        ]"
        :model="['page']"
        v-slot="{ props }"
      >
        <UPagination v-bind="props"></UPagination>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Size">
      <DocsDemo
        theme="pagination"
        :props="demo11"
        :controls="[{ key: 'size', label: 'size', items: ['xs', 'sm', 'md', 'lg', 'xl'] }]"
        :model="['page']"
        v-slot="{ props }"
      >
        <UPagination v-bind="props"></UPagination>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Disabled">
      <DocsDemo
        theme="pagination"
        :props="demo12"
        :controls="[{ key: 'disabled', label: 'disabled' }]"
        :model="['page']"
        v-slot="{ props }"
      >
        <UPagination v-bind="props"></UPagination>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With links">
      <DocsDemo v-slot="{ props }">
        <PaginationLinksExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
