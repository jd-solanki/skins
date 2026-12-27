<script setup lang="ts">
const filter = ref("");
const input = useTemplateRef("input");

const sectionNavigation = useSectionNavigation();
const navigation = computed(() => {
  // A visitor may type the tag, as in `UButton`.
  const term = filter.value
    .trim()
    .replace(/^U(?=[A-Z])/, "")
    .toLowerCase();
  return sectionNavigation.value
    ?.map((group) => ({
      ...group,
      children: group.children?.filter(({ title }) => title.toLowerCase().includes(term)),
    }))
    .filter(({ children }) => children?.length);
});

defineShortcuts({
  "/": { usingInput: false, handler: () => input.value?.inputRef?.focus() },
});
</script>

<template>
  <UMain>
    <UContainer>
      <UPage>
        <template #left>
          <UPageAside>
            <template #top>
              <UInput
                ref="input"
                v-model="filter"
                variant="soft"
                placeholder="Filter..."
                aria-label="Filter"
                class="w-full"
              >
                <template #trailing>
                  <UKbd value="/" variant="subtle" />
                </template>
              </UInput>
            </template>

            <UContentNavigation
              :key="filter"
              :collapsible="false"
              :navigation="navigation"
              highlight
            />
          </UPageAside>
        </template>

        <NuxtPage />
      </UPage>
    </UContainer>
  </UMain>
</template>
