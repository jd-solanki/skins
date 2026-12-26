<script setup lang="ts">
const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#8ecae6"/><circle cx="40" cy="40" r="20" fill="#023047"/></svg>',
)}`;

const sizes = [
  { size: "md", name: "default.pdf" },
  { size: "sm", name: "small.pdf" },
  { size: "xs", name: "extra-small.pdf" },
] as const;
const image = {
  name: "workspace.png",
  type: "image/png",
  url: picture,
  description: "PNG · 820 KB",
};
</script>

<template>
  <ComponentPage slug="attachment">
    <Example name="Default">
      <UChatAttachment
        icon="i-lucide-file-text"
        name="briefing-notes.pdf"
        description="PDF · 1.4 MB"
      />
    </Example>
    <Example name="Size">
      <div class="flex w-full max-w-sm flex-col gap-3">
        <UChatAttachment
          v-for="{ size, name } in sizes"
          :key="size"
          :size="size"
          class="w-full"
          icon="i-lucide-file-text"
          :name="name"
          description="PDF · 2.4 MB"
          removable
        />
      </div>
    </Example>
    <Example name="Title Only">
      <UChatAttachment
        size="xs"
        class="w-full max-w-sm"
        icon="i-lucide-file-text"
        name="a-file-name-that-is-far-too-long-to-fit-on-the-single-line-of-its-card.pdf"
        description=""
        removable
      />
    </Example>
    <Example name="Uploading">
      <UChatAttachment
        status="uploading"
        class="w-full max-w-sm"
        name="design-system.zip"
        description="Uploading · 64%"
        removable
      />
    </Example>
    <Example name="Error">
      <UChatAttachment
        status="error"
        class="w-full max-w-sm"
        error-icon="i-lucide-file-warning"
        name="financial-model.xlsx"
        description="Upload failed. Try again."
        removable
      />
    </Example>
    <Example name="Image">
      <div class="flex flex-wrap items-start gap-3">
        <UChatAttachment v-bind="image" />
        <UChatAttachment v-bind="image" orientation="vertical" removable />
      </div>
    </Example>
    <Example name="Vertical Icon">
      <UChatAttachment
        orientation="vertical"
        icon="i-lucide-file-text"
        name="briefing-notes.pdf"
        description="PDF · 1.4 MB"
      />
    </Example>
    <Example name="Link">
      <UChatAttachment
        as="a"
        href="#file"
        class="w-full max-w-sm"
        icon="i-lucide-file-text"
        name="research-summary.pdf"
        description="Open the file"
      />
    </Example>
    <Example
      name="Waiting"
      no-counterpart="Nuxt UI's ChatAttachment has no look for a file that waits to be uploaded. Its idle status is shadcn/ui's done."
    />
    <Example
      name="Processing"
      no-counterpart="Nuxt UI's ChatAttachment has no processing status."
    />
    <Example
      name="More Actions"
      no-counterpart="Nuxt UI's ChatAttachment has one button, which removes the file, and no slot for more."
    />
    <Example name="Group" no-counterpart="Nuxt UI has no component for a row of attachments." />
    <Example
      name="Thumbnail"
      no-counterpart="shadcn/ui's Attachment has no variant that shows the preview alone."
    >
      <UChatAttachment v-bind="image" variant="thumbnail" removable />
    </Example>
  </ComponentPage>
</template>
