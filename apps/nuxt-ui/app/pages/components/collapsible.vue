<script setup lang="ts">
const detailsOpen = ref(false);
</script>

<template>
  <ComponentPage slug="collapsible">
    <Example name="Default">
      <UCollapsible
        class="w-full max-w-sm"
        :ui="{ content: 'flex flex-col items-start gap-2 p-2.5 text-sm' }"
      >
        <UButton
          class="group w-full"
          color="neutral"
          variant="ghost"
          trailing-icon="i-lucide-chevron-down"
          label="Product details"
          :ui="{ trailingIcon: 'ml-auto group-data-[state=open]:rotate-180' }"
        />
        <template #content>
          <p>This panel can be expanded or collapsed to reveal additional content.</p>
          <UButton size="xs" label="Learn More" />
        </template>
      </UCollapsible>
    </Example>
    <Example name="Open By Default">
      <UCollapsible
        class="w-full max-w-sm"
        default-open
        :ui="{ content: 'flex flex-col items-start gap-2 p-2.5 text-sm' }"
      >
        <UButton
          class="group w-full"
          color="neutral"
          variant="ghost"
          trailing-icon="i-lucide-chevron-down"
          label="Product details"
          :ui="{ trailingIcon: 'ml-auto group-data-[state=open]:rotate-180' }"
        />
        <template #content>
          <p>This panel can be expanded or collapsed to reveal additional content.</p>
          <UButton size="xs" label="Learn More" />
        </template>
      </UCollapsible>
    </Example>
    <Example name="Disabled">
      <UCollapsible
        class="w-full max-w-sm"
        disabled
        :ui="{ content: 'flex flex-col items-start gap-2 p-2.5 text-sm' }"
      >
        <UButton
          class="group w-full"
          color="neutral"
          variant="ghost"
          trailing-icon="i-lucide-chevron-down"
          label="Product details"
          :ui="{ trailingIcon: 'ml-auto group-data-[state=open]:rotate-180' }"
        />
        <template #content>
          <p>This panel can be expanded or collapsed to reveal additional content.</p>
          <UButton size="xs" label="Learn More" />
        </template>
      </UCollapsible>
    </Example>
    <Example name="Trigger In A Header">
      <!-- The default slot is the trigger as a whole, so a button inside a header needs v-model. -->
      <div class="flex w-full max-w-sm flex-col gap-2">
        <div class="flex items-center justify-between gap-4 px-4">
          <h4 class="text-sm font-semibold">Order #4189</h4>
          <UButton
            color="neutral"
            variant="ghost"
            icon="i-lucide-chevrons-up-down"
            aria-label="Details"
            :aria-expanded="detailsOpen"
            @click="detailsOpen = !detailsOpen"
          />
        </div>
        <div
          class="flex items-center justify-between rounded-md border border-default px-4 py-2 text-sm"
        >
          <span class="text-muted">Status</span>
          <span class="font-medium">Shipped</span>
        </div>
        <UCollapsible v-model:open="detailsOpen">
          <template #content>
            <div class="flex flex-col gap-2">
              <div class="rounded-md border border-default px-4 py-2 text-sm">
                <p class="font-medium">Shipping address</p>
                <p class="text-muted">100 Market St, San Francisco</p>
              </div>
              <div class="rounded-md border border-default px-4 py-2 text-sm">
                <p class="font-medium">Items</p>
                <p class="text-muted">2x Studio Headphones</p>
              </div>
            </div>
          </template>
        </UCollapsible>
      </div>
    </Example>
    <Example name="Nested">
      <UCollapsible class="w-full max-w-64" default-open :ui="{ content: 'mt-1 ml-5' }">
        <UButton
          class="group w-full justify-start"
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-lucide-chevron-right"
          label="components"
          :ui="{ leadingIcon: 'group-data-[state=open]:rotate-90' }"
        />
        <template #content>
          <UCollapsible :ui="{ content: 'mt-1 ml-5 text-sm' }">
            <UButton
              class="group w-full justify-start"
              color="neutral"
              variant="ghost"
              size="sm"
              icon="i-lucide-chevron-right"
              label="ui"
              :ui="{ leadingIcon: 'group-data-[state=open]:rotate-90' }"
            />
            <template #content>button.tsx</template>
          </UCollapsible>
        </template>
      </UCollapsible>
    </Example>
  </ComponentPage>
</template>
