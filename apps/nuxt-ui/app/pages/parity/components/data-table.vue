<script setup lang="ts">
import type { DropdownMenuItem, TableColumn } from "@nuxt/ui";

interface Payment {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
}

const payments: Payment[] = [
  { id: "m5gr84i9", amount: 316, status: "success", email: "ken99@example.com" },
  { id: "3u1reuv4", amount: 242, status: "success", email: "Abe45@example.com" },
  { id: "derv1ws0", amount: 837, status: "processing", email: "Monserrat44@example.com" },
  { id: "5kma53ae", amount: 874, status: "success", email: "Silas22@example.com" },
  { id: "bhqecj4p", amount: 721, status: "failed", email: "carmella@example.com" },
];

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const dataColumns: TableColumn<Payment>[] = [
  { accessorKey: "status", header: "Status", meta: { class: { td: "capitalize" } } },
  {
    accessorKey: "email",
    header: "Email",
    // Nuxt UI's automatic choice would sort capitals first.
    sortingFn: "alphanumeric",
    meta: { class: { td: "lowercase" } },
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => h("div", { class: "font-medium" }, dollars.format(row.original.amount)),
    meta: { class: { th: "text-right", td: "text-right" } },
  },
];
const columns: TableColumn<Payment>[] = [
  { id: "select", enableSorting: false, enableHiding: false },
  ...dataColumns,
  { id: "actions", enableHiding: false },
];

const sorting = ref([]);
const columnFilters = ref([]);
const columnVisibility = ref<Record<string, boolean>>({});
const rowSelection = ref({});
const columnPinning = ref({ left: ["status"] });

const table = useTemplateRef("table");
const emailColumn = computed(() => table.value?.tableApi.getColumn("email"));

const columnItems = computed<DropdownMenuItem[]>(() =>
  ["status", "email", "amount"].map((id) => ({
    type: "checkbox",
    label: id,
    class: "capitalize",
    checked: columnVisibility.value[id] !== false,
    onUpdateChecked: (checked: boolean) => {
      columnVisibility.value = { ...columnVisibility.value, [id]: checked };
    },
  })),
);

function rowActions(payment: Payment): DropdownMenuItem[] {
  return [
    { type: "label", label: "Actions" },
    { label: "Copy payment ID", onSelect: () => navigator.clipboard.writeText(payment.id) },
    { type: "separator" },
    { label: "View customer" },
    { label: "View payment details" },
  ];
}
</script>

<template>
  <ParityPage slug="data-table">
    <ParityExample name="Demo" docs="data-table-demo">
      <div class="w-full">
        <div class="flex items-center py-4">
          <UInput
            placeholder="Filter emails..."
            class="max-w-sm"
            :model-value="(emailColumn?.getFilterValue() as string) ?? ''"
            @update:model-value="(value) => emailColumn?.setFilterValue(value)"
          />
          <UDropdownMenu :items="columnItems" :content="{ align: 'end' }" :ui="{ content: 'w-44' }">
            <UButton color="neutral" variant="outline" class="ml-auto">
              Columns <UIcon name="i-lucide-chevron-down" class="size-4" />
            </UButton>
          </UDropdownMenu>
        </div>
        <div class="overflow-hidden rounded-md border">
          <UTable
            ref="table"
            v-model:sorting="sorting"
            v-model:column-filters="columnFilters"
            v-model:column-visibility="columnVisibility"
            v-model:row-selection="rowSelection"
            :data="payments"
            :columns="columns"
            empty="No results."
          >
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
            <template #email-header="{ column }">
              <UButton
                color="neutral"
                variant="ghost"
                @click="column.toggleSorting(column.getIsSorted() === 'asc')"
              >
                Email
                <UIcon name="i-lucide-arrow-up-down" class="size-4" />
              </UButton>
            </template>
            <template #actions-cell="{ row }">
              <UDropdownMenu
                :items="rowActions(row.original)"
                :content="{ align: 'end' }"
                :ui="{ content: 'w-44' }"
              >
                <UButton
                  color="neutral"
                  variant="ghost"
                  size="xs"
                  icon="i-lucide-ellipsis"
                  aria-label="Open menu"
                />
              </UDropdownMenu>
            </template>
          </UTable>
        </div>
        <div class="flex items-center justify-end space-x-2 py-4">
          <div class="flex-1 text-sm text-muted-foreground">
            {{ table?.tableApi.getFilteredSelectedRowModel().rows.length ?? 0 }} of
            {{ table?.tableApi.getFilteredRowModel().rows.length ?? 0 }} row(s) selected.
          </div>
          <div class="space-x-2">
            <UButton
              color="neutral"
              variant="outline"
              size="sm"
              label="Previous"
              :disabled="!table?.tableApi.getCanPreviousPage()"
              @click="table?.tableApi.previousPage()"
            />
            <UButton
              color="neutral"
              variant="outline"
              size="sm"
              label="Next"
              :disabled="!table?.tableApi.getCanNextPage()"
              @click="table?.tableApi.nextPage()"
            />
          </div>
        </div>
      </div>
    </ParityExample>
    <ParityExample
      name="Pinned Column"
      no-counterpart="shadcn/ui's Table has no look for a pinned column."
    >
      <div class="max-w-60 overflow-hidden rounded-md border">
        <UTable v-model:column-pinning="columnPinning" :data="payments" :columns="dataColumns" />
      </div>
    </ParityExample>
  </ParityPage>
</template>
