<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";

interface Invoice {
  invoice: string;
  status: string;
  method: string;
  amount: string;
}

const invoices: Invoice[] = [
  { invoice: "INV001", status: "Paid", method: "Credit Card", amount: "$250.00" },
  { invoice: "INV002", status: "Pending", method: "PayPal", amount: "$150.00" },
  { invoice: "INV003", status: "Unpaid", method: "Bank Transfer", amount: "$350.00" },
];

const alignRight = { class: { th: "text-right", td: "text-right" } };

const columns: TableColumn<Invoice>[] = [
  {
    accessorKey: "invoice",
    header: "Invoice",
    meta: { class: { th: "w-[100px]", td: "font-medium" } },
  },
  { accessorKey: "status", header: "Status" },
  { accessorKey: "method", header: "Method" },
  { accessorKey: "amount", header: "Amount", meta: alignRight },
];

const footers: Record<string, string> = { Invoice: "Total", Amount: "$750.00" };
const columnsWithFooter = columns.map((column) => ({
  ...column,
  footer: footers[String(column.header)],
}));

const columnsWithActions: TableColumn<Invoice>[] = [
  { accessorKey: "invoice", header: "Invoice", meta: { class: { td: "font-medium" } } },
  { accessorKey: "amount", header: "Amount" },
  { id: "actions", header: "Actions", meta: alignRight },
];

const rowSelection = ref({ 1: true });
</script>

<template>
  <ComponentPage slug="table">
    <Example name="Default">
      <UTable :data="invoices" :columns="columns" />
    </Example>
    <Example name="Caption">
      <UTable :data="invoices" :columns="columns" caption="A list of your recent invoices." />
    </Example>
    <Example name="Footer">
      <UTable :data="invoices" :columns="columnsWithFooter" />
    </Example>
    <Example name="Selected">
      <UTable v-model:row-selection="rowSelection" :data="invoices" :columns="columns" />
    </Example>
    <Example name="Actions">
      <UTable :data="invoices" :columns="columnsWithActions">
        <template #actions-cell>
          <UButton
            color="neutral"
            variant="ghost"
            icon="i-lucide-more-horizontal"
            aria-label="Open menu"
          />
        </template>
      </UTable>
    </Example>
    <Example name="Empty">
      <UTable :data="[]" :columns="columns" empty="No results." />
    </Example>
    <Example name="Scrollable">
      <div class="max-w-60">
        <UTable :data="invoices" :columns="columns" />
      </div>
    </Example>
    <Example
      name="Footer Spanning Columns"
      no-counterpart="Nuxt UI's Table sets a column span on body cells only."
    />
    <Example name="Sticky Header" no-counterpart="shadcn/ui's Table has no sticky header.">
      <UTable sticky class="max-h-24" :data="invoices" :columns="columns" />
    </Example>
    <Example name="Loading" no-counterpart="shadcn/ui's Table has no loading state.">
      <UTable loading :data="invoices" :columns="columns" />
    </Example>
  </ComponentPage>
</template>
