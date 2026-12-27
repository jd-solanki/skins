<script setup lang="ts">
import AttachmentRow from "~/parity/examples/attachment/AttachmentRow.vue";

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=900&auto=format&fit=crop&q=80`;

const images = [
  { name: "workspace.png", description: "PNG · 820 KB", url: photo("1497366754035-f200968a6e72") },
  {
    name: "desk-reference.jpg",
    description: "JPG · 1.1 MB",
    url: photo("1497215728101-856f4ea42174"),
  },
  {
    name: "office-reference.jpg",
    description: "JPG · 940 KB",
    url: photo("1497366811353-6870744d04b2"),
  },
].map((image) => ({ ...image, type: "image/*" }));

const items = [
  { name: "briefing-notes.pdf", description: "PDF · 1.4 MB", icon: "i-lucide-file-text" },
  images[0],
  { name: "customers.csv", description: "CSV · 18 KB", icon: "i-lucide-table" },
  { name: "renderer.tsx", description: "TSX · 12 KB", icon: "i-lucide-file-code" },
];
</script>

<template>
  <ParityPage slug="attachment">
    <ParityExample name="Demo" docs="attachment-demo">
      <div class="mx-auto flex w-full max-w-sm flex-col gap-3 py-12">
        <AttachmentRow>
          <UChatAttachment
            v-for="image in images"
            :key="image.name"
            v-bind="image"
            orientation="vertical"
          />
        </AttachmentRow>
        <UChatAttachment
          status="uploading"
          class="w-full"
          name="sales-dashboard.pdf"
          description="Uploading · 64%"
          removable
        />
        <UChatAttachment
          class="w-full"
          icon="i-lucide-file-code"
          name="message-renderer.tsx"
          description="TypeScript · 12 KB"
          removable
        />
      </div>
    </ParityExample>
    <ParityExample name="Image" docs="attachment-image">
      <div class="mx-auto w-full max-w-sm py-12">
        <AttachmentRow class="w-full">
          <!-- The whole card is the link, so the button inside must not follow it. -->
          <UChatAttachment
            v-for="image in images"
            :key="image.name"
            v-bind="image"
            as="a"
            :href="image.url"
            target="_blank"
            rel="noreferrer"
            orientation="vertical"
            removable
            @remove="$event.preventDefault()"
          />
        </AttachmentRow>
      </div>
    </ParityExample>
    <ParityExample name="States" docs="attachment-states">
      <div class="mx-auto flex w-full max-w-sm flex-col gap-2 py-12">
        <UChatAttachment
          class="w-full"
          icon="i-lucide-clock"
          name="selected-file.pdf"
          description="Ready to upload"
          removable
        />
        <UChatAttachment
          status="uploading"
          class="w-full"
          name="design-system.zip"
          description="Uploading · 64%"
          removable
        />
        <!-- Nuxt UI has one status for a file that is being worked on. -->
        <UChatAttachment
          status="uploading"
          class="w-full"
          name="market-research.pdf"
          description="Processing document"
          removable
        />
        <UChatAttachment
          status="error"
          class="w-full"
          error-icon="i-lucide-file-warning"
          name="financial-model.xlsx"
          description="Upload failed. Try again."
          removable
        />
        <UChatAttachment
          class="w-full"
          icon="i-lucide-check"
          name="uploaded-report.pdf"
          description="Uploaded · 1.8 MB"
          removable
        />
      </div>
    </ParityExample>
    <ParityExample name="Sizes" docs="attachment-sizes">
      <div class="mx-auto flex w-full max-w-sm flex-col gap-3 py-12">
        <UChatAttachment
          class="w-full"
          icon="i-lucide-file-text"
          name="Default attachment"
          description="PDF · 2.4 MB"
        />
        <UChatAttachment
          size="sm"
          class="w-full"
          icon="i-lucide-file-text"
          name="Small attachment"
          description="PDF · 2.4 MB"
        />
        <UChatAttachment
          size="xs"
          class="w-full"
          icon="i-lucide-file-text"
          name="Extra small attachment"
        />
      </div>
    </ParityExample>
    <ParityExample name="Group" docs="attachment-group">
      <div class="mx-auto w-full max-w-sm py-12">
        <AttachmentRow class="w-full">
          <UChatAttachment
            v-for="(item, index) in items"
            :key="index"
            v-bind="item"
            class="w-64"
            removable
          />
        </AttachmentRow>
      </div>
    </ParityExample>
    <ParityExample name="Trigger" docs="attachment-trigger">
      <div class="mx-auto w-full max-w-sm py-12">
        <UModal
          title="research-summary.pdf"
          description="The attachment trigger fills the card and opens the dialog, while the actions stay independently clickable above it."
          :ui="{ content: 'sm:max-w-md' }"
        >
          <UChatAttachment
            as="button"
            type="button"
            class="w-full"
            icon="i-lucide-file-search"
            name="research-summary.pdf"
            description="Open preview dialog"
          />
        </UModal>
      </div>
    </ParityExample>
    <ParityExample name="Small With Action">
      <div class="flex w-full max-w-sm flex-col gap-3">
        <UChatAttachment
          v-for="size in ['sm', 'xs'] as const"
          :key="size"
          :size="size"
          class="w-full"
          icon="i-lucide-file-text"
          name="report.pdf"
          description="PDF · 2.4 MB"
          removable
        />
      </div>
    </ParityExample>
    <ParityExample name="Long Title">
      <UChatAttachment
        size="xs"
        class="w-full max-w-sm"
        icon="i-lucide-file-text"
        name="a-file-name-that-is-far-too-long-to-fit-on-the-single-line-of-its-card.pdf"
        description=""
        removable
      />
    </ParityExample>
    <ParityExample name="Vertical Icon">
      <UChatAttachment
        orientation="vertical"
        icon="i-lucide-file-text"
        name="briefing-notes.pdf"
        description="PDF · 1.4 MB"
      />
    </ParityExample>
    <ParityExample
      name="Thumbnail"
      no-counterpart="shadcn/ui's Attachment has no variant that shows the preview alone."
    >
      <UChatAttachment v-bind="images[0]" variant="thumbnail" removable />
    </ParityExample>
  </ParityPage>
</template>
