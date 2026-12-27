<script setup lang="ts">
const currencies = [
  { label: "US Dollar", value: "$" },
  { label: "Euro", value: "€" },
  { label: "British Pound", value: "£" },
];

const currency = ref("$");
</script>

<template>
  <UFieldGroup>
    <UFieldGroup>
      <USelect
        v-model="currency"
        :items="currencies"
        :content="{ position: 'popper', align: 'start' }"
        class="font-mono"
      >
        {{ currency }}
        <template #item-label="{ item }">
          {{ item.value }} <span class="text-muted-foreground">{{ item.label }}</span>
        </template>
      </USelect>
      <UInput placeholder="10.00" pattern="[0-9]*" />
    </UFieldGroup>
    <UFieldGroup>
      <UButton color="neutral" variant="outline" icon="i-lucide-arrow-right" aria-label="Send" />
    </UFieldGroup>
  </UFieldGroup>
</template>
