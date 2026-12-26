<script setup lang="ts">
import { CalendarDate, DateFormatter, type DateValue } from "@internationalized/date";

const june = (day: number) => new CalendarDate(2025, 6, day);

const empty = shallowRef<CalendarDate>();
const date = shallowRef(june(12));
const range = shallowRef({ start: june(10), end: june(20) });

const formatter = new DateFormatter("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const formatDay = (day: DateValue) => formatter.format(day.toDate("UTC"));
</script>

<template>
  <ComponentPage slug="date-picker">
    <Example name="Default">
      <UPopover :content="{ align: 'start' }" :ui="{ content: 'w-auto p-0' }">
        <UButton
          color="neutral"
          variant="outline"
          trailing-icon="i-lucide-chevron-down"
          :label="empty ? formatDay(empty) : 'Pick a date'"
          :data-empty="!empty"
          class="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted"
        />
        <template #content>
          <UCalendar
            v-model="empty"
            :placeholder="june(1)"
            :year-controls="false"
            :view-control="false"
            weekday-format="short"
          >
            <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
          </UCalendar>
        </template>
      </UPopover>
    </Example>
    <Example name="With Value">
      <UPopover :content="{ align: 'start' }" :ui="{ content: 'w-auto p-0' }">
        <UButton
          color="neutral"
          variant="outline"
          :label="date ? formatDay(date) : 'Pick a date'"
          class="w-44 justify-start font-normal"
        />
        <template #content>
          <UCalendar
            v-model="date"
            :year-controls="false"
            :view-control="false"
            weekday-format="short"
          >
            <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
          </UCalendar>
        </template>
      </UPopover>
    </Example>
    <Example name="Range">
      <UPopover :content="{ align: 'start' }" :ui="{ content: 'w-auto p-0' }">
        <UButton
          color="neutral"
          variant="outline"
          icon="i-lucide-calendar"
          :label="
            range.start && range.end
              ? `${formatDay(range.start)} - ${formatDay(range.end)}`
              : 'Pick a range'
          "
          class="w-60 justify-start font-normal"
        />
        <template #content>
          <UCalendar
            v-model="range"
            range
            :year-controls="false"
            :view-control="false"
            weekday-format="short"
          >
            <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
          </UCalendar>
        </template>
      </UPopover>
    </Example>
    <Example name="Disabled">
      <UButton
        color="neutral"
        variant="outline"
        icon="i-lucide-calendar"
        :label="formatDay(june(12))"
        disabled
        class="w-44 justify-start font-normal"
      />
    </Example>
  </ComponentPage>
</template>
