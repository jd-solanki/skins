<script setup lang="ts">
const linkToPage = (page: number) => `#page-${page}`;
const rowsPerPage = ["10", "25", "50", "100"];
</script>

<template>
  <ParityPage slug="pagination">
    <ParityExample name="Demo" docs="pagination-demo">
      <UPagination :total="30" :default-page="2" :show-controls="false" :to="() => '#'">
        <template #prev>
          <UButton
            color="neutral"
            variant="ghost"
            icon="i-lucide-chevron-left"
            label="Previous"
            to="#"
          />
        </template>
        <template #next>
          <UButton
            color="neutral"
            variant="ghost"
            trailing-icon="i-lucide-chevron-right"
            label="Next"
            to="#"
          />
        </template>
      </UPagination>
    </ParityExample>
    <ParityExample name="Simple" docs="pagination-simple">
      <UPagination :total="50" :default-page="2" :show-controls="false" :to="() => '#'" />
    </ParityExample>
    <ParityExample name="Icons Only" docs="pagination-icons-only">
      <div class="flex items-center justify-between gap-4">
        <UFormField label="Rows per page" orientation="horizontal" class="w-fit">
          <USelect default-value="25" :items="rowsPerPage" class="w-20" />
        </UFormField>
        <!-- Pagination has no prop that leaves out the page links. -->
        <UPagination
          :total="30"
          :default-page="2"
          :show-controls="false"
          class="mx-0 w-auto"
          :ui="{ item: 'hidden' }"
        >
          <template #prev>
            <UButton
              color="neutral"
              variant="ghost"
              icon="i-lucide-chevron-left"
              label="Previous"
              to="#"
            />
          </template>
          <template #next>
            <UButton
              color="neutral"
              variant="ghost"
              trailing-icon="i-lucide-chevron-right"
              label="Next"
              to="#"
            />
          </template>
        </UPagination>
      </div>
    </ParityExample>
    <ParityExample name="Ellipsis">
      <UPagination
        :total="100"
        :default-page="5"
        :sibling-count="1"
        show-edges
        :show-controls="false"
        :to="linkToPage"
      />
    </ParityExample>
    <ParityExample name="Large Numbers">
      <UPagination :total="2000" :default-page="100" :show-controls="false" :to="linkToPage" />
    </ParityExample>
    <ParityExample
      name="Icon Controls"
      no-counterpart="shadcn/ui's previous and next links always carry a label, and it has no first or last page link."
    >
      <UPagination :total="50" :default-page="2" :to="linkToPage" />
    </ParityExample>
  </ParityPage>
</template>
