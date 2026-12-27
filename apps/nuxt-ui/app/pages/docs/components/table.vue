<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import TableColumnFiltersExample from "~/docs/examples/table/TableColumnFiltersExample.vue";
import TableColumnFooterExample from "~/docs/examples/table/TableColumnFooterExample.vue";
import TableColumnPinningExample from "~/docs/examples/table/TableColumnPinningExample.vue";
import TableColumnSortingExample from "~/docs/examples/table/TableColumnSortingExample.vue";
import TableColumnSortingReusableExample from "~/docs/examples/table/TableColumnSortingReusableExample.vue";
import TableColumnSpanExample from "~/docs/examples/table/TableColumnSpanExample.vue";
import TableColumnVisibilityExample from "~/docs/examples/table/TableColumnVisibilityExample.vue";
import TableColumnsExample from "~/docs/examples/table/TableColumnsExample.vue";
import TableDragAndDropExample from "~/docs/examples/table/TableDragAndDropExample.vue";
import TableExample from "~/docs/examples/table/TableExample.vue";
import TableExternalScrollExample from "~/docs/examples/table/TableExternalScrollExample.vue";
import TableFetchExample from "~/docs/examples/table/TableFetchExample.vue";
import TableGlobalFilterExample from "~/docs/examples/table/TableGlobalFilterExample.vue";
import TableGroupedRowsExample from "~/docs/examples/table/TableGroupedRowsExample.vue";
import TableInfiniteScrollExample from "~/docs/examples/table/TableInfiniteScrollExample.vue";
import TableMetaExample from "~/docs/examples/table/TableMetaExample.vue";
import TablePaginationExample from "~/docs/examples/table/TablePaginationExample.vue";
import TableRowActionsExample from "~/docs/examples/table/TableRowActionsExample.vue";
import TableRowContextMenuEventExample from "~/docs/examples/table/TableRowContextMenuEventExample.vue";
import TableRowExpandableExample from "~/docs/examples/table/TableRowExpandableExample.vue";
import TableRowHoverEventExample from "~/docs/examples/table/TableRowHoverEventExample.vue";
import TableRowPinningExample from "~/docs/examples/table/TableRowPinningExample.vue";
import TableRowSelectEventExample from "~/docs/examples/table/TableRowSelectEventExample.vue";
import TableRowSelectionExample from "~/docs/examples/table/TableRowSelectionExample.vue";
import TableSlotsExample from "~/docs/examples/table/TableSlotsExample.vue";
import TableTreeDataExample from "~/docs/examples/table/TableTreeDataExample.vue";
import TableVirtualizeExample from "~/docs/examples/table/TableVirtualizeExample.vue";
const demo1 = {
  data: [
    {
      id: "4600",
      date: "2024-03-11T15:30:00",
      status: "paid",
      email: "james.anderson@example.com",
      amount: 594,
    },
    {
      id: "4599",
      date: "2024-03-11T10:10:00",
      status: "failed",
      email: "mia.white@example.com",
      amount: 276,
    },
    {
      id: "4598",
      date: "2024-03-11T08:50:00",
      status: "refunded",
      email: "william.brown@example.com",
      amount: 315,
    },
    {
      id: "4597",
      date: "2024-03-10T19:45:00",
      status: "paid",
      email: "emma.davis@example.com",
      amount: 529,
    },
    {
      id: "4596",
      date: "2024-03-10T15:55:00",
      status: "paid",
      email: "ethan.harris@example.com",
      amount: 639,
    },
  ],
  class: "flex-1",
};
const demo2 = {
  loading: true,
  loadingColor: "primary",
  loadingAnimation: "carousel",
  data: [
    {
      id: "4600",
      date: "2024-03-11T15:30:00",
      status: "paid",
      email: "james.anderson@example.com",
      amount: 594,
    },
    {
      id: "4599",
      date: "2024-03-11T10:10:00",
      status: "failed",
      email: "mia.white@example.com",
      amount: 276,
    },
    {
      id: "4598",
      date: "2024-03-11T08:50:00",
      status: "refunded",
      email: "william.brown@example.com",
      amount: 315,
    },
    {
      id: "4597",
      date: "2024-03-10T19:45:00",
      status: "paid",
      email: "emma.davis@example.com",
      amount: 529,
    },
    {
      id: "4596",
      date: "2024-03-10T15:55:00",
      status: "paid",
      email: "ethan.harris@example.com",
      amount: 639,
    },
  ],
  class: "flex-1",
};
const demo3 = {
  sticky: true,
  data: [
    {
      id: "4600",
      date: "2024-03-11T15:30:00",
      status: "paid",
      email: "james.anderson@example.com",
      amount: 594,
    },
    {
      id: "4599",
      date: "2024-03-11T10:10:00",
      status: "failed",
      email: "mia.white@example.com",
      amount: 276,
    },
    {
      id: "4598",
      date: "2024-03-11T08:50:00",
      status: "refunded",
      email: "william.brown@example.com",
      amount: 315,
    },
    {
      id: "4597",
      date: "2024-03-10T19:45:00",
      status: "paid",
      email: "emma.davis@example.com",
      amount: 529,
    },
    {
      id: "4596",
      date: "2024-03-10T15:55:00",
      status: "paid",
      email: "ethan.harris@example.com",
      amount: 639,
    },
    {
      id: "4595",
      date: "2024-03-10T15:55:00",
      status: "paid",
      email: "ethan.harris@example.com",
      amount: 639,
    },
    {
      id: "4594",
      date: "2024-03-10T15:55:00",
      status: "paid",
      email: "ethan.harris@example.com",
      amount: 639,
    },
  ],
  class: "flex-1 max-h-[312px]",
};
</script>
<template>
  <DocsPage slug="table">
    <DocsSection title="Usage">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Data">
      <DocsDemo theme="table" :props="demo1" frame-class="!p-0" v-slot="{ props }">
        <UTable v-bind="props"></UTable>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Columns">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableColumnsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Meta">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableMetaExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Loading">
      <DocsDemo
        theme="table"
        :props="demo2"
        :controls="[
          { key: 'loading', label: 'loading' },
          { key: 'loadingColor', label: 'loadingColor' },
          { key: 'loadingAnimation', label: 'loadingAnimation' },
        ]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UTable v-bind="props"></UTable>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Sticky">
      <DocsDemo
        theme="table"
        :props="demo3"
        :controls="[{ key: 'sticky', label: 'sticky', items: [true, false] }]"
        frame-class="!p-0"
        v-slot="{ props }"
      >
        <UTable v-bind="props"></UTable>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With row actions">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableRowActionsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With expandable rows">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableRowExpandableExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Important parts">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableGroupedRowsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With row pinning">
      <DocsDemo frame-class="!p-0" overflow-hidden v-slot="{ props }">
        <TableRowPinningExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With row selection">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableRowSelectionExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With row select event">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableRowSelectEventExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With row context menu event">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableRowContextMenuEventExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With row hover event">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableRowHoverEventExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With column footer">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableColumnFooterExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With column span">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableColumnSpanExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With column sorting">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableColumnSortingExample v-bind="props" />
      </DocsDemo>
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableColumnSortingReusableExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With column pinning">
      <DocsDemo frame-class="!p-0 overflow-clip" overflow-hidden v-slot="{ props }">
        <TableColumnPinningExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With column visibility">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableColumnVisibilityExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With column filters">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableColumnFiltersExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With global filter">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableGlobalFilterExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With pagination">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TablePaginationExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With fetched data">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableFetchExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With infinite scroll">
      <DocsDemo frame-class="!p-0" overflow-hidden v-slot="{ props }">
        <TableInfiniteScrollExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With drag and drop">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableDragAndDropExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With virtualization">
      <DocsDemo frame-class="!p-0" overflow-hidden v-slot="{ props }">
        <TableVirtualizeExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With external scroll element">
      <DocsDemo frame-class="!p-0" overflow-hidden v-slot="{ props }">
        <TableExternalScrollExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With tree data">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableTreeDataExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With slots">
      <DocsDemo frame-class="!p-0" v-slot="{ props }">
        <TableSlotsExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
