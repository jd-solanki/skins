<script setup lang="ts">
import type { DropdownMenuItem, TableColumn, TabsItem } from "@nuxt/ui";

import type { Section } from "./section";
import TableCellViewer from "./TableCellViewer.vue";

const { data } = defineProps<{ data: Section[] }>();

const badge = (label: string): TabsItem["badge"] => ({
  label,
  size: "md",
  color: "neutral",
  variant: "soft",
});
const views = [
  { label: "Outline", value: "outline" },
  { label: "Past Performance", value: "past-performance", badge: badge("3") },
  { label: "Key Personnel", value: "key-personnel", badge: badge("2") },
  { label: "Focus Documents", value: "focus-documents" },
];
const view = ref("outline");

const numberColumn = { class: { th: "text-right" } };
const columns: TableColumn<Section>[] = [
  { id: "drag", meta: { class: { td: "w-8" } } },
  { id: "select" },
  { accessorKey: "header", header: "Header" },
  { accessorKey: "type", header: "Section Type" },
  { accessorKey: "status", header: "Status" },
  { accessorKey: "target", header: "Target", meta: numberColumn },
  { accessorKey: "limit", header: "Limit", meta: numberColumn },
  { accessorKey: "reviewer", header: "Reviewer" },
  { id: "actions" },
];

const columnVisibility = ref<Record<string, boolean>>({});
const columnItems = computed<DropdownMenuItem[]>(() =>
  ["type", "status", "target", "limit", "reviewer"].map((id) => ({
    type: "checkbox",
    label: id,
    class: "capitalize",
    checked: columnVisibility.value[id] !== false,
    onUpdateChecked: (checked: boolean) => {
      columnVisibility.value = { ...columnVisibility.value, [id]: checked };
    },
  })),
);

const rowActions: DropdownMenuItem[] = [
  { label: "Edit" },
  { label: "Make a copy" },
  { label: "Favorite" },
  { type: "separator" },
  { label: "Delete", color: "error" },
];

const rowSelection = ref<Record<string, boolean>>({});
const selectedCount = computed(() => Object.values(rowSelection.value).filter(Boolean).length);

const pageSizes = [10, 20, 30, 40, 50];
const pageSize = ref(10);
const pageIndex = ref(0);
const pageCount = computed(() => Math.ceil(data.length / pageSize.value));
const isFirstPage = computed(() => pageIndex.value === 0);
const isLastPage = computed(() => pageIndex.value >= pageCount.value - 1);
const pageRows = computed(() => {
  const start = pageIndex.value * pageSize.value;
  return data.slice(start, start + pageSize.value);
});
/** Stays on the page that holds the first row shown. */
watch(pageSize, (size, previousSize) => {
  pageIndex.value = Math.floor((pageIndex.value * previousSize) / size);
});

const toast = useToast();
function save({ header }: Section) {
  void toast.promise(new Promise((resolve) => window.setTimeout(resolve, 1000)), {
    loading: { description: `Saving ${header}` },
    success: { color: "success", icon: "i-lucide-circle-check", description: "Done" },
    error: { color: "error", icon: "i-lucide-octagon-x", description: "Error" },
  });
}

const numberInput =
  "h-8 w-16 border-transparent bg-transparent text-right shadow-none hover:bg-input/30 focus-visible:border focus-visible:bg-background dark:bg-transparent dark:hover:bg-input/30 dark:focus-visible:bg-input/30";
</script>

<template>
  <div class="flex w-full flex-col justify-start gap-6">
    <div class="flex items-center justify-between px-4 lg:px-6">
      <label for="view-selector" class="sr-only">View</label>
      <USelect
        id="view-selector"
        v-model="view"
        size="sm"
        :items="views.map(({ label, value }) => ({ label, value }))"
        class="flex w-fit @4xl/main:hidden"
      />
      <UTabs
        v-model="view"
        :items="views"
        :content="false"
        class="hidden @4xl/main:flex"
        :ui="{ trailingBadge: 'size-5 rounded-full bg-muted-foreground/30 px-1' }"
      />
      <div class="flex items-center gap-2">
        <UDropdownMenu :items="columnItems" :content="{ align: 'end' }" :ui="{ content: 'w-32' }">
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            icon="i-lucide-columns-3"
            trailing-icon="i-lucide-chevron-down"
            label="Columns"
          />
        </UDropdownMenu>
        <UButton color="neutral" variant="outline" size="sm" aria-label="Add Section">
          <UIcon name="i-lucide-plus" />
          <span class="hidden lg:inline">Add Section</span>
        </UButton>
      </div>
    </div>

    <div
      v-if="view === 'outline'"
      class="relative flex flex-1 flex-col gap-4 overflow-auto px-4 text-sm lg:px-6"
    >
      <div class="overflow-hidden rounded-lg border">
        <UTable
          v-model:column-visibility="columnVisibility"
          v-model:row-selection="rowSelection"
          :data="pageRows"
          :columns="columns"
          :get-row-id="(row) => String(row.id)"
          empty="No results."
          :meta="{ class: { tr: 'relative z-0' } }"
          :ui="{ thead: 'sticky top-0 z-10 bg-muted' }"
        >
          <!-- Nuxt UI's Table cannot reorder rows, so the handle has nothing to move yet. -->
          <template #drag-cell>
            <UButton
              color="neutral"
              variant="ghost"
              icon="i-lucide-grip-vertical"
              aria-label="Drag to reorder"
              class="size-7 text-muted-foreground hover:bg-transparent"
              :ui="{ leadingIcon: 'size-3 text-muted-foreground' }"
            />
          </template>
          <template #select-header="{ table }">
            <div class="flex items-center justify-center">
              <UCheckbox
                aria-label="Select all"
                :model-value="
                  table.getIsSomePageRowsSelected()
                    ? 'indeterminate'
                    : table.getIsAllPageRowsSelected()
                "
                @update:model-value="(value) => table.toggleAllPageRowsSelected(!!value)"
              />
            </div>
          </template>
          <template #select-cell="{ row }">
            <div class="flex items-center justify-center">
              <UCheckbox
                aria-label="Select row"
                :model-value="row.getIsSelected()"
                @update:model-value="(value) => row.toggleSelected(!!value)"
              />
            </div>
          </template>
          <template #header-cell="{ row }">
            <TableCellViewer :item="row.original" />
          </template>
          <template #type-cell="{ row }">
            <div class="w-32">
              <UBadge
                color="neutral"
                variant="outline"
                :label="row.original.type"
                class="px-1.5 text-muted-foreground"
              />
            </div>
          </template>
          <template #status-cell="{ row }">
            <UBadge
              color="neutral"
              variant="outline"
              :label="row.original.status"
              class="px-1.5 text-muted-foreground"
            >
              <template #leading>
                <!-- As SVG, because an icon drawn with a mask has only one colour. -->
                <UIcon
                  v-if="row.original.status === 'Done'"
                  name="i-lucide-circle-check"
                  mode="svg"
                  class="size-3 *:fill-green-500 dark:*:fill-green-400"
                />
                <UIcon v-else name="i-lucide-loader" class="size-3" />
              </template>
            </UBadge>
          </template>
          <template #target-cell="{ row }">
            <form @submit.prevent="save(row.original)">
              <label :for="`${row.original.id}-target`" class="sr-only">Target</label>
              <UInput
                :id="`${row.original.id}-target`"
                :default-value="row.original.target"
                :ui="{ base: numberInput }"
              />
            </form>
          </template>
          <template #limit-cell="{ row }">
            <form @submit.prevent="save(row.original)">
              <label :for="`${row.original.id}-limit`" class="sr-only">Limit</label>
              <UInput
                :id="`${row.original.id}-limit`"
                :default-value="row.original.limit"
                :ui="{ base: numberInput }"
              />
            </form>
          </template>
          <template #reviewer-cell="{ row }">
            <template v-if="row.original.reviewer !== 'Assign reviewer'">
              {{ row.original.reviewer }}
            </template>
            <template v-else>
              <label :for="`${row.original.id}-reviewer`" class="sr-only">Reviewer</label>
              <USelect
                :id="`${row.original.id}-reviewer`"
                size="sm"
                :items="['Eddie Lake', 'Jamik Tashpulatov']"
                placeholder="Assign reviewer"
                :content="{ align: 'end' }"
                class="w-38"
                :ui="{ value: 'block truncate', placeholder: 'block truncate' }"
              />
            </template>
          </template>
          <template #actions-cell>
            <UDropdownMenu
              :items="rowActions"
              :content="{ align: 'end' }"
              :ui="{ content: 'w-32' }"
            >
              <UButton
                color="neutral"
                variant="ghost"
                icon="i-lucide-ellipsis-vertical"
                aria-label="Open menu"
                class="flex size-8 text-muted-foreground data-[state=open]:bg-muted"
              />
            </UDropdownMenu>
          </template>
        </UTable>
      </div>
      <div class="flex items-center justify-between px-4">
        <div class="hidden flex-1 text-sm text-muted-foreground lg:flex">
          {{ selectedCount }} of {{ data.length }} row(s) selected.
        </div>
        <div class="flex w-full items-center gap-8 lg:w-fit">
          <div class="hidden items-center gap-2 lg:flex">
            <label for="rows-per-page" class="text-sm leading-none font-medium select-none"
              >Rows per page</label
            >
            <USelect
              id="rows-per-page"
              v-model="pageSize"
              size="sm"
              :items="pageSizes"
              :content="{ side: 'top' }"
              class="w-20"
            />
          </div>
          <div class="flex w-fit items-center justify-center text-sm font-medium">
            Page {{ pageIndex + 1 }} of {{ pageCount }}
          </div>
          <div class="ml-auto flex items-center gap-2 lg:ml-0">
            <UButton
              color="neutral"
              variant="outline"
              icon="i-lucide-chevrons-left"
              aria-label="Go to first page"
              class="hidden h-8 w-8 p-0 lg:flex"
              :disabled="isFirstPage"
              @click="pageIndex = 0"
            />
            <UButton
              color="neutral"
              variant="outline"
              icon="i-lucide-chevron-left"
              aria-label="Go to previous page"
              class="size-8"
              :disabled="isFirstPage"
              @click="pageIndex -= 1"
            />
            <UButton
              color="neutral"
              variant="outline"
              icon="i-lucide-chevron-right"
              aria-label="Go to next page"
              class="size-8"
              :disabled="isLastPage"
              @click="pageIndex += 1"
            />
            <UButton
              color="neutral"
              variant="outline"
              icon="i-lucide-chevrons-right"
              aria-label="Go to last page"
              class="hidden size-8 lg:flex"
              :disabled="isLastPage"
              @click="pageIndex = pageCount - 1"
            />
          </div>
        </div>
      </div>
    </div>
    <div v-else class="flex flex-1 flex-col px-4 text-sm lg:px-6">
      <div class="aspect-video w-full flex-1 rounded-lg border border-dashed" />
    </div>
  </div>
</template>
