<script setup lang="ts">
import type { DropdownMenuItem, TableColumn } from "@nuxt/ui";

interface Invoice {
  invoice: string;
  paymentStatus: string;
  totalAmount: string;
  paymentMethod: string;
}

const invoices: Invoice[] = [
  {
    invoice: "INV001",
    paymentStatus: "Paid",
    totalAmount: "$250.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV002",
    paymentStatus: "Pending",
    totalAmount: "$150.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV003",
    paymentStatus: "Unpaid",
    totalAmount: "$350.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV004",
    paymentStatus: "Paid",
    totalAmount: "$450.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV005",
    paymentStatus: "Paid",
    totalAmount: "$550.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV006",
    paymentStatus: "Pending",
    totalAmount: "$200.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV007",
    paymentStatus: "Unpaid",
    totalAmount: "$300.00",
    paymentMethod: "Credit Card",
  },
];
const firstInvoices = invoices.slice(0, 3);

const alignRight = { class: { th: "text-right", td: "text-right" } };

const columns: TableColumn<Invoice>[] = [
  {
    accessorKey: "invoice",
    header: "Invoice",
    meta: { class: { th: "w-[100px]", td: "font-medium" } },
  },
  { accessorKey: "paymentStatus", header: "Status" },
  { accessorKey: "paymentMethod", header: "Method" },
  { accessorKey: "totalAmount", header: "Amount", meta: alignRight },
];

const footers: Record<string, string> = { Invoice: "Total", Amount: "$2,500.00" };
const columnsWithFooter = columns.map((column) => ({
  ...column,
  footer: footers[String(column.header)],
}));

interface Product {
  product: string;
  price: string;
}

const products: Product[] = [
  { product: "Wireless Mouse", price: "$29.99" },
  { product: "Mechanical Keyboard", price: "$129.99" },
  { product: "USB-C Hub", price: "$49.99" },
];
const productColumns: TableColumn<Product>[] = [
  { accessorKey: "product", header: "Product", meta: { class: { td: "font-medium" } } },
  { accessorKey: "price", header: "Price" },
  { id: "actions", header: "Actions", meta: alignRight },
];
const productActions: DropdownMenuItem[] = [
  { label: "Edit" },
  { label: "Duplicate" },
  { type: "separator" },
  { label: "Delete", color: "error" },
];

const rowSelection = ref({ 1: true });
</script>

<template>
  <ParityPage slug="table">
    <ParityExample name="Demo" docs="table-demo">
      <UTable
        :data="invoices"
        :columns="columnsWithFooter"
        caption="A list of your recent invoices."
      />
    </ParityExample>
    <ParityExample name="Footer" docs="table-footer">
      <UTable
        :data="firstInvoices"
        :columns="columnsWithFooter"
        caption="A list of your recent invoices."
      />
    </ParityExample>
    <ParityExample name="Actions" docs="table-actions">
      <UTable :data="products" :columns="productColumns">
        <template #actions-cell>
          <UDropdownMenu :items="productActions" :content="{ align: 'end' }">
            <UButton
              color="neutral"
              variant="ghost"
              icon="i-lucide-ellipsis"
              aria-label="Open menu"
              class="size-8"
            />
          </UDropdownMenu>
        </template>
      </UTable>
    </ParityExample>
    <ParityExample name="Selected">
      <UTable v-model:row-selection="rowSelection" :data="firstInvoices" :columns="columns" />
    </ParityExample>
    <ParityExample name="Empty">
      <UTable :data="[]" :columns="columns" empty="No results." />
    </ParityExample>
    <ParityExample name="Scrollable">
      <div class="max-w-60">
        <UTable :data="firstInvoices" :columns="columns" />
      </div>
    </ParityExample>
    <ParityExample name="Sticky Header" no-counterpart="shadcn/ui's Table has no sticky header.">
      <UTable sticky class="max-h-24" :data="firstInvoices" :columns="columns" />
    </ParityExample>
    <ParityExample name="Loading" no-counterpart="shadcn/ui's Table has no loading state.">
      <UTable loading :data="firstInvoices" :columns="columns" />
    </ParityExample>
  </ParityPage>
</template>
