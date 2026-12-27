<script setup lang="ts">
import FileTreeItem, { type FileTreeNode } from "~/parity/examples/collapsible/FileTreeItem.vue";

const detailsOpen = ref(false);
const settingsOpen = ref(false);

const fileTree: FileTreeNode[] = [
  {
    name: "components",
    items: [
      {
        name: "ui",
        items: [
          { name: "button.tsx" },
          { name: "card.tsx" },
          { name: "dialog.tsx" },
          { name: "input.tsx" },
          { name: "select.tsx" },
          { name: "table.tsx" },
        ],
      },
      { name: "login-form.tsx" },
      { name: "register-form.tsx" },
    ],
  },
  {
    name: "lib",
    items: [{ name: "utils.ts" }, { name: "cn.ts" }, { name: "api.ts" }],
  },
  {
    name: "hooks",
    items: [
      { name: "use-media-query.ts" },
      { name: "use-debounce.ts" },
      { name: "use-local-storage.ts" },
    ],
  },
  {
    name: "types",
    items: [{ name: "index.d.ts" }, { name: "api.d.ts" }],
  },
  {
    name: "public",
    items: [{ name: "favicon.ico" }, { name: "logo.svg" }, { name: "images" }],
  },
  { name: "app.tsx" },
  { name: "layout.tsx" },
  { name: "globals.css" },
  { name: "package.json" },
  { name: "tsconfig.json" },
  { name: "README.md" },
  { name: ".gitignore" },
];
</script>

<template>
  <ParityPage slug="collapsible">
    <ParityExample name="Demo" docs="collapsible-demo">
      <!-- The default slot is the trigger as a whole, so a button inside a header needs v-model. -->
      <div class="flex w-[350px] flex-col gap-2">
        <div class="flex items-center justify-between gap-4 px-4">
          <h4 class="text-sm font-semibold">Order #4189</h4>
          <UButton
            class="size-8"
            color="neutral"
            variant="ghost"
            icon="i-lucide-chevrons-up-down"
            aria-label="Toggle details"
            :aria-expanded="detailsOpen"
            @click="detailsOpen = !detailsOpen"
          />
        </div>
        <div class="flex items-center justify-between rounded-md border px-4 py-2 text-sm">
          <span class="text-muted-foreground">Status</span>
          <span class="font-medium">Shipped</span>
        </div>
        <UCollapsible v-model:open="detailsOpen" :ui="{ content: 'flex flex-col gap-2' }">
          <template #content>
            <div class="rounded-md border px-4 py-2 text-sm">
              <p class="font-medium">Shipping address</p>
              <p class="text-muted-foreground">100 Market St, San Francisco</p>
            </div>
            <div class="rounded-md border px-4 py-2 text-sm">
              <p class="font-medium">Items</p>
              <p class="text-muted-foreground">2x Studio Headphones</p>
            </div>
          </template>
        </UCollapsible>
      </div>
    </ParityExample>
    <ParityExample name="Basic" docs="collapsible-basic">
      <UCard class="mx-auto w-full max-w-sm">
        <UCollapsible
          class="rounded-md data-[state=open]:bg-muted"
          :ui="{ content: 'flex flex-col items-start gap-2 p-2.5 pt-0 text-sm' }"
        >
          <UButton color="neutral" variant="ghost" class="group w-full">
            Product details
            <UIcon
              name="i-lucide-chevron-down"
              class="ml-auto group-data-[state=open]:rotate-180"
            />
          </UButton>
          <template #content>
            <div>This panel can be expanded or collapsed to reveal additional content.</div>
            <UButton size="xs" label="Learn More" />
          </template>
        </UCollapsible>
      </UCard>
    </ParityExample>
    <ParityExample name="Settings Panel" docs="collapsible-settings">
      <UCard
        data-size="sm"
        class="mx-auto w-full max-w-xs"
        title="Radius"
        description="Set the corner radius of the element."
      >
        <div class="flex items-start gap-2">
          <div class="grid w-full grid-cols-2 gap-2">
            <UInput aria-label="Radius X" placeholder="0" :default-value="0" />
            <UInput aria-label="Radius Y" placeholder="0" :default-value="0" />
            <!-- `contents` puts the panel itself in the grid, and nothing while it is closed. -->
            <UCollapsible
              v-model:open="settingsOpen"
              class="contents"
              :ui="{ content: 'col-span-full grid grid-cols-subgrid gap-2' }"
            >
              <template #content>
                <UInput aria-label="Radius X" placeholder="0" :default-value="0" />
                <UInput aria-label="Radius Y" placeholder="0" :default-value="0" />
              </template>
            </UCollapsible>
          </div>
          <UButton
            color="neutral"
            variant="outline"
            :icon="settingsOpen ? 'i-lucide-minimize' : 'i-lucide-maximize'"
            aria-label="More corners"
            :aria-expanded="settingsOpen"
            @click="settingsOpen = !settingsOpen"
          />
        </div>
      </UCard>
    </ParityExample>
    <ParityExample name="File Tree" docs="collapsible-file-tree">
      <UCard data-size="sm" class="mx-auto w-full max-w-[16rem] gap-2">
        <template #header>
          <UTabs
            default-value="explorer"
            :items="[
              { label: 'Explorer', value: 'explorer' },
              { label: 'Outline', value: 'settings' },
            ]"
            :content="false"
            :ui="{ list: 'w-full' }"
          />
        </template>
        <div class="flex flex-col gap-1">
          <FileTreeItem v-for="item in fileTree" :key="item.name" :item="item" />
        </div>
      </UCard>
    </ParityExample>
    <ParityExample name="Disabled">
      <UCollapsible class="w-full max-w-sm" disabled>
        <UButton
          class="group w-full"
          color="neutral"
          variant="ghost"
          trailing-icon="i-lucide-chevron-down"
          label="Product details"
          :ui="{ trailingIcon: 'ml-auto group-data-[state=open]:rotate-180' }"
        />
        <template #content>This panel cannot be opened.</template>
      </UCollapsible>
    </ParityExample>
  </ParityPage>
</template>
