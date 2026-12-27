<script setup lang="ts">
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

const isCopied = ref(false);
async function copy(value: string) {
  await navigator.clipboard.writeText(value);
  isCopied.value = true;
  setTimeout(() => (isCopied.value = false), 2000);
}

const isFavorite = ref(false);

const fileActions = [{ label: "Settings" }, { label: "Copy path" }, { label: "Open location" }];
const searchScopes = [{ label: "Documentation" }, { label: "Blog Posts" }, { label: "Changelog" }];
</script>

<template>
  <ParityPage slug="input-group">
    <ParityExample name="Demo" docs="input-group-demo">
      <UInput class="max-w-xs" icon="i-lucide-search" placeholder="Search...">
        <template #trailing>12 results</template>
      </UInput>
    </ParityExample>
    <ParityExample name="inline-start" docs="input-group-inline-start">
      <UFormField class="max-w-sm" label="Input" help="Icon positioned at the start.">
        <UInput icon="i-lucide-search" placeholder="Search..." />
      </UFormField>
    </ParityExample>
    <ParityExample name="inline-end" docs="input-group-inline-end">
      <UFormField class="max-w-sm" label="Input" help="Icon positioned at the end.">
        <UInput type="password" trailing-icon="i-lucide-eye-off" placeholder="Enter password" />
      </UFormField>
    </ParityExample>
    <ParityExample name="block-start" docs="input-group-block-start">
      <div class="flex w-full max-w-sm flex-col gap-6">
        <UFormField label="Input" help="Header positioned above the input.">
          <UInput class="h-auto" placeholder="Enter your name">
            <template #leading>Full Name</template>
          </UInput>
        </UFormField>
        <UFormField label="Textarea" help="Header positioned above the textarea.">
          <UTextarea
            placeholder="console.log('Hello, world!');"
            :ui="{ base: 'font-mono text-sm' }"
          >
            <template #leading>
              <UIcon name="i-lucide-file-code" />
              <span class="font-mono">script.js</span>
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
        </UFormField>
      </div>
    </ParityExample>
    <ParityExample name="block-end" docs="input-group-block-end">
      <div class="flex w-full max-w-sm flex-col gap-6">
        <UFormField label="Input" help="Footer positioned below the input.">
          <UInput class="h-auto" placeholder="Enter amount">
            <template #trailing>USD</template>
          </UInput>
        </UFormField>
        <UFormField label="Textarea" help="Footer positioned below the textarea.">
          <UTextarea placeholder="Write a comment...">
            <template #trailing>
              0/280
              <UButton class="ml-auto" label="Post" />
            </template>
          </UTextarea>
        </UFormField>
      </div>
    </ParityExample>
    <ParityExample name="Icon" docs="input-group-icon">
      <div class="grid w-full max-w-sm gap-6">
        <UInput icon="i-lucide-search" placeholder="Search..." />
        <UInput type="email" icon="i-lucide-mail" placeholder="Enter your email" />
        <UInput
          icon="i-lucide-credit-card"
          trailing-icon="i-lucide-check"
          placeholder="Card number"
        />
        <UInput placeholder="Card number">
          <template #trailing>
            <UIcon name="i-lucide-star" />
            <UIcon name="i-lucide-info" />
          </template>
        </UInput>
      </div>
    </ParityExample>
    <ParityExample name="Text" docs="input-group-text">
      <div class="grid w-full max-w-sm gap-6">
        <UInput placeholder="0.00">
          <template #leading>$</template>
          <template #trailing>USD</template>
        </UInput>
        <UInput placeholder="example.com" :ui="{ base: 'pl-0.5!' }">
          <template #leading>https://</template>
          <template #trailing>.com</template>
        </UInput>
        <UInput placeholder="Enter your username">
          <template #trailing>@company.com</template>
        </UInput>
        <UTextarea placeholder="Enter your message">
          <template #trailing><span class="text-xs">120 characters left</span></template>
        </UTextarea>
      </div>
    </ParityExample>
    <ParityExample name="Button" docs="input-group-button">
      <div class="grid w-full max-w-sm gap-6">
        <UInput placeholder="https://x.com/shadcn" readonly>
          <template #trailing>
            <UButton
              size="xs"
              color="neutral"
              variant="ghost"
              :icon="isCopied ? 'i-tabler-check' : 'i-tabler-copy'"
              aria-label="Copy"
              title="Copy"
              @click="copy('https://x.com/shadcn')"
            />
          </template>
        </UInput>
        <UInput class="[--radius:9999px]" :ui="{ leading: 'gap-1.5' }" aria-label="Website">
          <template #leading>
            <UPopover
              :content="{ align: 'start' }"
              :ui="{ content: 'flex flex-col gap-1 rounded-xl text-sm' }"
            >
              <UButton
                size="xs"
                color="neutral"
                variant="soft"
                icon="i-tabler-info-circle"
                aria-label="Connection"
              />
              <template #content>
                <p class="font-medium">Your connection is not secure.</p>
                <p>You should not enter any sensitive information on this site.</p>
              </template>
            </UPopover>
            https://
          </template>
          <template #trailing>
            <UButton
              size="xs"
              color="neutral"
              variant="ghost"
              :icon="isFavorite ? 'i-tabler-star-filled' : 'i-tabler-star'"
              :ui="{ leadingIcon: isFavorite ? 'text-blue-600' : '' }"
              aria-label="Favorite"
              @click="isFavorite = !isFavorite"
            />
          </template>
        </UInput>
        <UInput placeholder="Type to search...">
          <template #trailing>
            <UButton size="xs" color="neutral" variant="soft" label="Search" />
          </template>
        </UInput>
      </div>
    </ParityExample>
    <ParityExample name="Kbd" docs="input-group-kbd">
      <UInput class="max-w-sm" icon="i-lucide-search" placeholder="Search...">
        <template #trailing>
          <UKbd>⌘K</UKbd>
        </template>
      </UInput>
    </ParityExample>
    <ParityExample name="Dropdown" docs="input-group-dropdown">
      <div class="grid w-full max-w-sm gap-4">
        <UInput placeholder="Enter file name">
          <template #trailing>
            <UDropdownMenu
              :items="fileActions"
              :content="{ align: 'end', sideOffset: 12, alignOffset: -4 }"
            >
              <UButton
                size="xs"
                color="neutral"
                variant="ghost"
                icon="i-lucide-ellipsis"
                aria-label="More"
              />
            </UDropdownMenu>
          </template>
        </UInput>
        <UInput placeholder="Enter search query">
          <template #trailing>
            <UDropdownMenu
              :items="searchScopes"
              :content="{ align: 'end', sideOffset: 12, alignOffset: -4 }"
            >
              <UButton size="xs" color="neutral" variant="ghost" class="pr-1.5! text-xs!">
                Search In... <UIcon name="i-lucide-chevron-down" class="size-3" />
              </UButton>
            </UDropdownMenu>
          </template>
        </UInput>
      </div>
    </ParityExample>
    <ParityExample name="Spinner" docs="input-group-spinner">
      <div class="grid w-full max-w-sm gap-4">
        <UInput loading trailing placeholder="Searching..." />
        <UInput loading placeholder="Processing..." />
        <UInput placeholder="Saving changes...">
          <template #trailing>
            Saving...
            <UIcon name="i-lucide-loader-circle" class="animate-spin" />
          </template>
        </UInput>
        <UInput loading loading-icon="i-lucide-loader" placeholder="Refreshing data...">
          <template #trailing>Please wait...</template>
        </UInput>
      </div>
    </ParityExample>
    <ParityExample name="Textarea" docs="input-group-textarea">
      <div class="grid w-full max-w-md gap-4">
        <UTextarea
          placeholder="console.log('Hello, world!');"
          :ui="{ base: 'min-h-[200px]', leading: 'border-b', trailing: 'border-t' }"
        >
          <template #leading>
            <UIcon name="i-tabler-brand-javascript" />
            <span class="font-mono font-medium">script.js</span>
            <UButton
              class="ml-auto"
              size="xs"
              color="neutral"
              variant="ghost"
              icon="i-tabler-refresh"
              aria-label="Refresh"
            />
            <UButton
              size="xs"
              color="neutral"
              variant="ghost"
              icon="i-tabler-copy"
              aria-label="Copy"
            />
          </template>
          <template #trailing>
            Line 1, Column 1
            <UButton class="ml-auto" label="Run" trailing-icon="i-tabler-corner-down-left" />
          </template>
        </UTextarea>
      </div>
    </ParityExample>
    <ParityExample name="Custom Input" docs="input-group-custom">
      <div class="grid w-full max-w-sm gap-6">
        <UTextarea
          autoresize
          placeholder="Autoresize textarea..."
          :ui="{ base: 'rounded-md px-3 py-2.5' }"
        >
          <template #trailing>
            <UButton class="ml-auto" label="Submit" />
          </template>
        </UTextarea>
      </div>
    </ParityExample>
    <ParityExample name="Disabled">
      <UInput class="max-w-sm" icon="i-lucide-search" placeholder="Search..." disabled>
        <template #trailing>12 results</template>
      </UInput>
    </ParityExample>
    <ParityExample name="Invalid">
      <UInput
        class="max-w-sm"
        icon="i-lucide-mail"
        default-value="m@example"
        aria-label="Email"
        color="error"
        highlight
      />
    </ParityExample>
    <ParityExample name="Textarea With Icon">
      <UTextarea class="max-w-sm" icon="i-lucide-search" placeholder="Ask anything" />
    </ParityExample>
    <ParityExample name="Size" no-counterpart="shadcn/ui's Input Group has one size, Nuxt UI's md.">
      <div class="flex w-full max-w-sm flex-col gap-2">
        <UInput
          v-for="size in sizes"
          :key="size"
          :size="size"
          icon="i-lucide-search"
          :placeholder="size"
        />
      </div>
    </ParityExample>
  </ParityPage>
</template>
