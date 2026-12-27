<script lang="ts">
export interface FileTreeNode {
  name: string;
  items?: FileTreeNode[];
}
</script>

<script setup lang="ts">
defineProps<{ item: FileTreeNode }>();
</script>

<template>
  <UCollapsible v-if="item.items" :ui="{ content: 'mt-1 ml-5' }">
    <UButton
      color="neutral"
      variant="ghost"
      size="sm"
      class="group w-full justify-start transition-none hover:bg-accent hover:text-accent-foreground"
    >
      <UIcon
        name="i-lucide-chevron-right"
        class="transition-transform group-data-[state=open]:rotate-90"
      />
      <UIcon name="i-lucide-folder" />
      {{ item.name }}
    </UButton>
    <template #content>
      <div class="flex flex-col gap-1">
        <FileTreeItem v-for="child in item.items" :key="child.name" :item="child" />
      </div>
    </template>
  </UCollapsible>
  <UButton v-else variant="link" size="sm" class="w-full justify-start gap-2 text-foreground">
    <UIcon name="i-lucide-file" />
    <span>{{ item.name }}</span>
  </UButton>
</template>
