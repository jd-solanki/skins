<script setup lang="ts">
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
</script>

<template>
  <ComponentPage slug="input-group">
    <Example name="Icon">
      <div class="flex w-full max-w-sm flex-col gap-6">
        <UInput icon="i-lucide-search" placeholder="Search..." />
        <UInput
          icon="i-lucide-credit-card"
          trailing-icon="i-lucide-check"
          placeholder="Card number"
        />
        <UInput trailing-icon="i-lucide-mail" default-value="m@example.com" aria-label="Email" />
      </div>
    </Example>
    <Example name="Text">
      <div class="flex w-full max-w-sm flex-col gap-6">
        <UInput placeholder="0.00">
          <template #leading>$</template>
          <template #trailing>USD</template>
        </UInput>
        <UInput placeholder="example">
          <template #leading>https://</template>
          <template #trailing>.company.com</template>
        </UInput>
      </div>
    </Example>
    <Example name="Button">
      <div class="flex w-full max-w-sm flex-col gap-6">
        <UInput placeholder="https://x.com/shadcn">
          <template #trailing>
            <UButton
              size="xs"
              color="neutral"
              variant="ghost"
              icon="i-lucide-copy"
              aria-label="Copy"
            />
          </template>
        </UInput>
        <UInput placeholder="Type to search...">
          <template #trailing>
            <UButton size="xs" color="neutral" variant="soft">Search</UButton>
          </template>
        </UInput>
      </div>
    </Example>
    <Example name="Loading">
      <div class="flex w-full max-w-sm flex-col gap-6">
        <UInput loading placeholder="Processing..." />
        <UInput loading trailing placeholder="Searching..." />
      </div>
    </Example>
    <Example name="Disabled">
      <UInput class="max-w-sm" icon="i-lucide-search" placeholder="Search..." disabled>
        <template #trailing>12 results</template>
      </UInput>
    </Example>
    <Example name="Invalid">
      <UInput
        class="max-w-sm"
        icon="i-lucide-mail"
        default-value="m@example"
        aria-label="Email"
        color="error"
        highlight
      />
    </Example>
    <Example name="Textarea">
      <div class="flex w-full max-w-sm flex-col gap-6">
        <UTextarea placeholder="Enter your message">
          <template #trailing>120 characters left</template>
        </UTextarea>
        <UTextarea placeholder="console.log('Hello, world!');">
          <template #leading>
            script.js
            <UButton
              class="ml-auto"
              size="xs"
              color="neutral"
              variant="ghost"
              icon="i-lucide-copy"
              aria-label="Copy"
            />
          </template>
        </UTextarea>
      </div>
    </Example>
    <Example name="Textarea With Icon">
      <UTextarea class="max-w-sm" icon="i-lucide-search" placeholder="Ask anything" />
    </Example>
    <Example
      name="Input With Rows"
      no-counterpart="Nuxt UI's Input places its slots only beside the text, never above or below it."
    />
    <Example name="Size" no-counterpart="shadcn/ui's Input Group has one size, Nuxt UI's md.">
      <div class="flex w-full max-w-sm flex-col gap-2">
        <UInput
          v-for="size in sizes"
          :key="size"
          :size="size"
          icon="i-lucide-search"
          :placeholder="size"
        />
      </div>
    </Example>
  </ComponentPage>
</template>
