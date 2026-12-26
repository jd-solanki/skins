<script setup lang="ts">
const linkToPage = (page: number) => `#page-${page}`;
</script>

<template>
  <ComponentPage slug="pagination">
    <Example name="Default">
      <UPagination
        :total="30"
        :default-page="2"
        :sibling-count="1"
        :show-controls="false"
        :to="linkToPage"
      >
        <template #prev>
          <UButton
            color="neutral"
            variant="ghost"
            icon="i-lucide-chevron-left"
            label="Previous"
            :to="linkToPage(1)"
          />
        </template>
        <template #next>
          <UButton
            color="neutral"
            variant="ghost"
            trailing-icon="i-lucide-chevron-right"
            label="Next"
            :to="linkToPage(3)"
          />
        </template>
      </UPagination>
    </Example>
    <Example name="Simple">
      <UPagination :total="50" :default-page="2" :show-controls="false" :to="linkToPage" />
    </Example>
    <Example name="Ellipsis">
      <UPagination
        :total="100"
        :default-page="5"
        :sibling-count="1"
        show-edges
        :show-controls="false"
        :to="linkToPage"
      />
    </Example>
    <Example name="Large Numbers">
      <UPagination :total="2000" :default-page="100" :show-controls="false" :to="linkToPage" />
    </Example>
    <Example
      name="Icon Controls"
      no-counterpart="shadcn/ui's previous and next links always carry a label, and it has no first or last page link."
    >
      <UPagination :total="50" :default-page="2" :to="linkToPage" />
    </Example>
  </ComponentPage>
</template>
