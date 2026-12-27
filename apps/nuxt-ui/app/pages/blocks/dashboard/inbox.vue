<script setup lang="ts">
// @ts-nocheck
import { computed, ref, watch } from 'vue'
import { breakpointsTailwind } from '@vueuse/core'
import type { Mail } from '~/templates/dashboard/types'

const tabItems = [{
  label: 'All',
  value: 'all'
}, {
  label: 'Unread',
  value: 'unread'
}]
const selectedTab = ref('all')

const { data: mails } = await useFetch<Mail[]>('/api/templates/dashboard/mails', { default: () => [] })

// Filter mails based on the selected tab
const filteredMails = computed(() => {
  if (selectedTab.value === 'unread') {
    return mails.value.filter(mail => !!mail.unread)
  }

  return mails.value
})

const selectedMail = ref<Mail | null>()

const isMailPanelOpen = computed({
  get() {
    return !!selectedMail.value
  },
  set(value: boolean) {
    if (!value) {
      selectedMail.value = null
    }
  }
})

// Reset selected mail if it's not in the filtered mails
watch(filteredMails, () => {
  if (!filteredMails.value.find(mail => mail.id === selectedMail.value?.id)) {
    selectedMail.value = null
  }
})

const breakpoints = useBreakpoints(breakpointsTailwind)
const isMobile = breakpoints.smaller('lg')
</script>

<template>
  <div class="flex flex-1 min-w-0">
    <div class="flex flex-col w-full lg:w-100 shrink-0 lg:border-e lg:border-default">
      <DashboardAppNavbar title="Inbox">
        <template #trailing>
          <UBadge :label="filteredMails.length" variant="subtle" />
        </template>

        <template #right>
          <UTabs
            v-model="selectedTab"
            :items="tabItems"
            :content="false"
            size="xs"
          />
        </template>
      </DashboardAppNavbar>
      <DashboardInboxList v-model="selectedMail" :mails="filteredMails" />
    </div>

    <DashboardInboxMail v-if="selectedMail" :mail="selectedMail" @close="selectedMail = null" />
    <div v-else class="hidden lg:flex flex-1 items-center justify-center">
      <UIcon name="i-lucide-inbox" class="size-32 text-dimmed" />
    </div>

    <ClientOnly>
      <USlideover v-if="isMobile" v-model:open="isMailPanelOpen">
        <template #content>
          <DashboardInboxMail v-if="selectedMail" :mail="selectedMail" @close="selectedMail = null" />
        </template>
      </USlideover>
    </ClientOnly>
  </div>
</template>
