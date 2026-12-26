<script setup lang="ts">
import type { DropdownMenuItem, TableColumn } from "@nuxt/ui";

interface Payment {
  id: string;
  status: string;
  email: string;
  amount: number;
}

const payments: Payment[] = [
  { id: "m5gr84i9", status: "Success", email: "ken99@example.com", amount: 316 },
  { id: "3u1reuv4", status: "Success", email: "abe45@example.com", amount: 242 },
  { id: "derv1ws0", status: "Processing", email: "monserrat44@example.com", amount: 837 },
  { id: "5kma53ae", status: "Failed", email: "silas22@example.com", amount: 874 },
];

const columns: TableColumn<Payment>[] = [
  { accessorKey: "status", header: "Status" },
  { accessorKey: "email", header: "Email" },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => `$${row.original.amount}.00`,
    meta: { class: { th: "text-right", td: "text-right font-medium" } },
  },
];
const selectableColumns: TableColumn<Payment>[] = [{ id: "select" }, ...columns];
const columnsWithActions: TableColumn<Payment>[] = [...columns, { id: "actions" }];

const someSelected = ref({ 1: true });
const allSelected = ref({ 0: true, 1: true, 2: true, 3: true });
const noneSelected = ref<Record<string, boolean>>({});
const sorting = ref([]);
const columnPinning = ref({ left: ["status"] });

const rowActions: DropdownMenuItem[] = [
  { type: "label", label: "Actions" },
  { label: "Copy payment ID" },
  { type: "separator" },
  { label: "View customer" },
  { label: "View payment details" },
];
const columnItems: DropdownMenuItem[] = [
  { type: "checkbox", label: "Status", checked: true },
  { type: "checkbox", label: "Email", checked: true },
];

const selectedCount = computed(() => Object.values(noneSelected.value).filter(Boolean).length);
</script>

<template>
  <ComponentPage slug="data-table">
    <Example name="Default">
      <div class="overflow-hidden rounded-md border">
        <UTable :data="payments" :columns="columns" />
      </div>
    </Example>
    <Example name="Row Selection">
      <div class="overflow-hidden rounded-md border">
        <UTable v-model:row-selection="someSelected" :data="payments" :columns="selectableColumns">
          <template #select-header="{ table }">
            <UCheckbox
              aria-label="Select all"
              :model-value="
                table.getIsSomePageRowsSelected()
                  ? 'indeterminate'
                  : table.getIsAllPageRowsSelected()
              "
              @update:model-value="(value) => table.toggleAllPageRowsSelected(!!value)"
            />
          </template>
          <template #select-cell="{ row }">
            <UCheckbox
              aria-label="Select row"
              :model-value="row.getIsSelected()"
              @update:model-value="(value) => row.toggleSelected(!!value)"
            />
          </template>
        </UTable>
      </div>
    </Example>
    <Example name="All Rows Selected">
      <div class="overflow-hidden rounded-md border">
        <UTable v-model:row-selection="allSelected" :data="payments" :columns="selectableColumns">
          <template #select-header="{ table }">
            <UCheckbox
              aria-label="Select all"
              :model-value="
                table.getIsSomePageRowsSelected()
                  ? 'indeterminate'
                  : table.getIsAllPageRowsSelected()
              "
              @update:model-value="(value) => table.toggleAllPageRowsSelected(!!value)"
            />
          </template>
          <template #select-cell="{ row }">
            <UCheckbox
              aria-label="Select row"
              :model-value="row.getIsSelected()"
              @update:model-value="(value) => row.toggleSelected(!!value)"
            />
          </template>
        </UTable>
      </div>
    </Example>
    <Example name="Sorting">
      <div class="overflow-hidden rounded-md border">
        <UTable v-model:sorting="sorting" :data="payments" :columns="columns">
          <template #email-header="{ column }">
            <UButton
              color="neutral"
              variant="ghost"
              label="Email"
              trailing-icon="i-lucide-arrow-up-down"
              @click="column.toggleSorting(column.getIsSorted() === 'asc')"
            />
          </template>
        </UTable>
      </div>
    </Example>
    <Example name="Row Actions">
      <div class="overflow-hidden rounded-md border">
        <UTable :data="payments" :columns="columnsWithActions">
          <template #actions-cell>
            <UDropdownMenu
              :items="rowActions"
              :content="{ align: 'end' }"
              :ui="{ content: 'w-44' }"
            >
              <UButton
                color="neutral"
                variant="ghost"
                size="xs"
                icon="i-lucide-more-horizontal"
                aria-label="Open menu"
              />
            </UDropdownMenu>
          </template>
        </UTable>
      </div>
    </Example>
    <Example name="Empty">
      <div class="overflow-hidden rounded-md border">
        <UTable :data="[]" :columns="columns" empty="No results." />
      </div>
    </Example>
    <Example name="Toolbar And Pagination">
      <div class="flex items-center py-4">
        <UInput placeholder="Filter emails..." class="w-full max-w-sm" />
        <UDropdownMenu :items="columnItems" :content="{ align: 'end' }" :ui="{ content: 'w-44' }">
          <UButton
            color="neutral"
            variant="outline"
            label="Columns"
            trailing-icon="i-lucide-chevron-down"
            class="ml-auto"
          />
        </UDropdownMenu>
      </div>
      <div class="overflow-hidden rounded-md border">
        <UTable v-model:row-selection="noneSelected" :data="payments" :columns="selectableColumns">
          <template #select-header="{ table }">
            <UCheckbox
              aria-label="Select all"
              :model-value="
                table.getIsSomePageRowsSelected()
                  ? 'indeterminate'
                  : table.getIsAllPageRowsSelected()
              "
              @update:model-value="(value) => table.toggleAllPageRowsSelected(!!value)"
            />
          </template>
          <template #select-cell="{ row }">
            <UCheckbox
              aria-label="Select row"
              :model-value="row.getIsSelected()"
              @update:model-value="(value) => row.toggleSelected(!!value)"
            />
          </template>
        </UTable>
      </div>
      <div class="flex items-center justify-end gap-2 py-4">
        <div class="flex-1 text-sm text-muted-foreground" data-slot="selection-count">
          {{ selectedCount }} of {{ payments.length }} row(s) selected.
        </div>
        <UButton color="neutral" variant="outline" size="sm" disabled label="Previous" />
        <UButton color="neutral" variant="outline" size="sm" label="Next" />
      </div>
    </Example>
    <Example
      name="Pinned Column"
      no-counterpart="shadcn/ui's Table has no look for a pinned column."
    >
      <div class="max-w-60 overflow-hidden rounded-md border">
        <UTable v-model:column-pinning="columnPinning" :data="payments" :columns="columns" />
      </div>
    </Example>
  </ComponentPage>
</template>
