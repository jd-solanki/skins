<script setup lang="ts">
import type { NavigationMenuItem, TreeItem } from "@nuxt/ui";

const open = defineModel<boolean>("open");

const changes: NavigationMenuItem[] = [
  { label: "Changes", type: "label" },
  { label: "README.md", icon: "i-lucide-file", badge: "M" },
  { label: "api/hello/route.ts", icon: "i-lucide-file", badge: "U" },
  { label: "app/layout.tsx", icon: "i-lucide-file", badge: "M" },
];

const activeFile = file("button.tsx");

const tree: TreeItem[] = [
  folder("app", [
    folder("api", [
      folder("hello", [file("route.ts")]),
      file("page.tsx"),
      file("layout.tsx"),
      folder("blog", [file("page.tsx")]),
    ]),
  ]),
  folder(
    "components",
    [
      folder("ui", [activeFile, file("card.tsx")], { defaultExpanded: true }),
      file("header.tsx"),
      file("footer.tsx"),
    ],
    { defaultExpanded: true },
  ),
  folder("lib", [file("util.ts")]),
  folder("public", [file("favicon.ico"), file("vercel.svg")]),
  file(".eslintrc.json"),
  file(".gitignore"),
  file("next.config.js"),
  file("tailwind.config.js"),
  file("package.json"),
  file("README.md"),
];

function file(label: string): TreeItem {
  return { label, icon: "i-lucide-file" };
}

function folder(label: string, children: TreeItem[], options: TreeItem = {}): TreeItem {
  return {
    label,
    icon: "i-lucide-folder",
    children,
    // A click on a folder opens it, and leaves the file on show selected.
    onSelect: (event) => event.preventDefault(),
    ...options,
  };
}
</script>

<template>
  <USidebar v-model:open="open" rail>
    <UNavigationMenu orientation="vertical" :items="changes" />
    <div class="flex flex-col text-sm">
      <div
        id="files"
        class="flex h-8 shrink-0 items-center rounded-xl px-3 text-xs font-medium text-sidebar-foreground/70"
      >
        Files
      </div>
      <UTree
        :items="tree"
        :default-value="activeFile"
        aria-labelledby="files"
        :ui="{ linkTrailing: 'hidden' }"
      >
        <template #item-leading="{ item }">
          <UIcon
            v-if="item.children"
            name="i-lucide-chevron-right"
            class="size-4 shrink-0 transition-transform group-data-expanded:rotate-90"
          />
          <UIcon :name="item.icon!" class="size-4 shrink-0" />
        </template>
      </UTree>
    </div>
  </USidebar>
</template>
