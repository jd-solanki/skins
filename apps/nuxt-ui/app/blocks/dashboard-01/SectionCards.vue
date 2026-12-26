<script setup lang="ts">
const cards = [
  {
    description: "Total Revenue",
    value: "$1,250.00",
    change: "+12.5%",
    icon: "i-lucide-trending-up",
    trend: "Trending up this month",
    note: "Visitors for the last 6 months",
  },
  {
    description: "New Customers",
    value: "1,234",
    change: "-20%",
    icon: "i-lucide-trending-down",
    trend: "Down 20% this period",
    note: "Acquisition needs attention",
  },
  {
    description: "Active Accounts",
    value: "45,678",
    change: "+12.5%",
    icon: "i-lucide-trending-up",
    trend: "Strong user retention",
    note: "Engagement exceed targets",
  },
  {
    description: "Growth Rate",
    value: "4.5%",
    change: "+4.5%",
    icon: "i-lucide-trending-up",
    trend: "Steady performance increase",
    note: "Meets growth projections",
  },
];
</script>

<template>
  <div
    class="grid grid-cols-1 gap-4 px-4 *:data-[slot=root]:bg-linear-to-t *:data-[slot=root]:from-primary/5 *:data-[slot=root]:to-card *:data-[slot=root]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=root]:bg-card"
  >
    <UCard
      v-for="card in cards"
      :key="card.description"
      class="@container/card"
      :ui="{
        header: 'grid-cols-[1fr_auto]',
        footer: 'flex-col items-start gap-1.5 text-sm',
      }"
    >
      <template #header>
        <div class="text-sm text-muted-foreground">{{ card.description }}</div>
        <div class="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          {{ card.value }}
        </div>
        <div class="col-start-2 row-span-2 row-start-1 self-start justify-self-end">
          <UBadge color="neutral" variant="outline">
            <UIcon :name="card.icon" class="size-3" />
            {{ card.change }}
          </UBadge>
        </div>
      </template>
      <template #footer>
        <div class="line-clamp-1 flex gap-2 font-medium">
          {{ card.trend }} <UIcon :name="card.icon" class="size-4" />
        </div>
        <div class="text-muted-foreground">{{ card.note }}</div>
      </template>
    </UCard>
  </div>
</template>
