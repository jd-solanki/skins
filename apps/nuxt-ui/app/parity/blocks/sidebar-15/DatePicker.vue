<script setup lang="ts">
import { type DateValue, getLocalTimeZone, today } from "@internationalized/date";

import MonthYearSelects from "~/parity/examples/calendar/MonthYearSelects.vue";

const date = shallowRef<DateValue>(today(getLocalTimeZone()).set({ day: 12 }));
</script>

<!-- The negative margin is the `px-0` that shadcn/ui gives the group around its calendar. The server
     may be in another day than the browser, so only the browser draws the calendar. -->
<template>
  <ClientOnly>
    <div class="-mx-2 text-sm">
      <UCalendar
        v-model="date"
        :year-controls="false"
        :view-control="false"
        weekday-format="short"
        class="bg-transparent [--cell-size:2.1rem]"
      >
        <template #heading="{ date: shown, setPlaceholder }">
          <MonthYearSelects :model-value="shown" @update:model-value="setPlaceholder" />
        </template>
        <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
      </UCalendar>
    </div>
  </ClientOnly>
</template>
