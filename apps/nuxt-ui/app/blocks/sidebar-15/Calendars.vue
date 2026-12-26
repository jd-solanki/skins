<script setup lang="ts">
defineProps<{ calendars: { name: string; items: string[] }[] }>();
</script>

<template>
  <template v-for="(calendar, index) in calendars" :key="calendar.name">
    <UCollapsible :default-open="index === 0" class="group/collapsible">
      <UButton
        block
        color="neutral"
        variant="ghost"
        trailing-icon="i-lucide-chevron-right"
        :label="calendar.name"
        :ui="{
          trailingIcon: 'transition-transform group-data-[state=open]/collapsible:rotate-90',
        }"
      />
      <template #content>
        <UNavigationMenu orientation="vertical" :items="calendar.items.map((label) => ({ label }))">
          <template #item-leading="{ index: itemIndex }">
            <div
              :data-active="itemIndex! < 2"
              class="group/calendar-item flex aspect-square size-4 shrink-0 items-center justify-center rounded-xs border border-sidebar-border text-sidebar-primary-foreground data-[active=true]:border-sidebar-primary data-[active=true]:bg-sidebar-primary"
            >
              <UIcon
                name="i-lucide-check"
                class="hidden size-3 group-data-[active=true]/calendar-item:block"
              />
            </div>
          </template>
        </UNavigationMenu>
      </template>
    </UCollapsible>
    <USeparator class="-mx-2" />
  </template>
</template>
