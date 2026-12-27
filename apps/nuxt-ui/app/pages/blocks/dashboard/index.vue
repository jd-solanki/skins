<script setup lang="ts">
// @ts-nocheck
import { useDashboard } from '~/templates/dashboard/composables/useDashboard'
import { sub } from 'date-fns'
import type { DropdownMenuItem } from '@nuxt/ui'
import type { Period, Range } from '~/templates/dashboard/types'

const { isNotificationsSlideoverOpen } = useDashboard()

const items = [[{
  label: 'New mail',
  icon: 'i-lucide-send',
  to: '/blocks/dashboard/inbox'
}, {
  label: 'New customer',
  icon: 'i-lucide-user-plus',
  to: '/blocks/dashboard/customers'
}]] satisfies DropdownMenuItem[][]

const range = shallowRef<Range>({
  start: sub(new Date(), { days: 14 }),
  end: new Date()
})
const period = ref<Period>('daily')
</script>

<template>
  <div class="flex flex-col flex-1 min-w-0">
    <DashboardAppNavbar title="Home" :ui="{ right: 'gap-3' }">
      <template #right>
        <UTooltip text="Notifications" :kbds="['n']">
          <UButton
            color="neutral"
            variant="ghost"
            square
            @click="isNotificationsSlideoverOpen = true"
          >
            <UChip color="error" inset>
              <UIcon name="i-lucide-bell" class="size-5 shrink-0" />
            </UChip>
          </UButton>
        </UTooltip>

        <UDropdownMenu :items="items">
          <UButton icon="i-lucide-plus" size="md" class="rounded-full" />
        </UDropdownMenu>
      </template>
    </DashboardAppNavbar>

    <div class="shrink-0 flex items-center gap-1.5 overflow-x-auto min-h-12.25 px-4 sm:px-6 border-b border-default">
      <!-- NOTE: The `-ms-1` class is used to align with the sidebar toggle button here. -->
      <DashboardHomeDateRangePicker v-model="range" class="-ms-1" />

      <DashboardHomePeriodSelect v-model="period" :range="range" />
    </div>

    <div class="flex flex-col gap-4 sm:gap-6 flex-1 overflow-y-auto overscroll-none p-4 sm:p-6">
      <DashboardHomeStats :period="period" :range="range" />
      <DashboardHomeChart :period="period" :range="range" />
      <DashboardHomeSales :period="period" :range="range" />
    </div>
  </div>
</template>
