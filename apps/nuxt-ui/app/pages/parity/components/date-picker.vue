<script setup lang="ts">
import { CalendarDate, type DateValue } from "@internationalized/date";
import { parseDate } from "chrono-node";
import { format } from "date-fns";

import MonthYearSelects from "~/parity/examples/calendar/MonthYearSelects.vue";

/** The docs open on today. A fixed day keeps both apps and every measurement alike. */
const today = new CalendarDate(2025, 6, 12);

/** shadcn/ui's plain caption: the name of the month between two buttons. */
const plain = { yearControls: false, viewControl: false, weekdayFormat: "short" } as const;

const toNative = (day: DateValue) => new Date(day.year, day.month - 1, day.day);
const fromNative = (date: Date) =>
  new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate());
const formatLong = (day: DateValue) =>
  toNative(day).toLocaleDateString("en-US", { day: "2-digit", month: "long", year: "numeric" });

const demo = shallowRef<CalendarDate>();
const basic = shallowRef<CalendarDate>();

const january = new CalendarDate(2025, 1, 20);
const range = shallowRef({ start: january, end: january.add({ days: 20 }) });
const rangeLabel = computed(() => {
  const { start, end } = range.value ?? {};
  if (!start) return "Pick a date";
  return [start, end]
    .filter((day) => day !== undefined)
    .map((day) => format(toNative(day), "LLL dd, y"))
    .join(" - ");
});

const birth = shallowRef<CalendarDate>();
const birthOpen = ref(false);

const subscription = shallowRef(new CalendarDate(2025, 6, 1));
const subscriptionText = ref(formatLong(subscription.value));
const subscriptionOpen = ref(false);
function typeSubscription(text: string) {
  const typed = new Date(text);
  if (!Number.isNaN(typed.getTime())) subscription.value = fromNative(typed);
}
function pickSubscription() {
  subscriptionText.value = formatLong(subscription.value);
  subscriptionOpen.value = false;
}

const timeDate = shallowRef<CalendarDate>();
const timeOpen = ref(false);

const readSchedule = (text: string) => {
  const parsed = parseDate(text, toNative(today));
  return parsed && fromNative(parsed);
};
const scheduleText = ref("In 2 days");
const schedule = shallowRef(readSchedule(scheduleText.value) ?? today);
const scheduleOpen = ref(false);
function typeSchedule(text: string) {
  schedule.value = readSchedule(text) ?? schedule.value;
}
function pickSchedule() {
  scheduleText.value = formatLong(schedule.value);
  scheduleOpen.value = false;
}
</script>

<template>
  <ParityPage slug="date-picker">
    <ParityExample name="Demo" docs="date-picker-demo">
      <UPopover :content="{ align: 'start' }" :ui="{ content: 'w-auto p-0' }">
        <UButton
          color="neutral"
          variant="outline"
          trailing-icon="i-lucide-chevron-down"
          :label="demo ? format(toNative(demo), 'PPP') : 'Pick a date'"
          :data-empty="!demo"
          class="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
        />
        <template #content>
          <UCalendar v-model="demo" v-bind="plain" :placeholder="today">
            <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
          </UCalendar>
        </template>
      </UPopover>
    </ParityExample>
    <ParityExample name="Basic" docs="date-picker-basic">
      <UFormField label="Date" class="mx-auto w-44">
        <UPopover :content="{ align: 'start' }" :ui="{ content: 'w-auto p-0' }">
          <UButton
            block
            color="neutral"
            variant="outline"
            :label="basic ? format(toNative(basic), 'PPP') : 'Pick a date'"
            class="justify-start font-normal"
          />
          <template #content>
            <UCalendar v-model="basic" v-bind="plain" :placeholder="today">
              <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
            </UCalendar>
          </template>
        </UPopover>
      </UFormField>
    </ParityExample>
    <ParityExample name="Range Picker" docs="date-picker-range">
      <UFormField label="Date Picker Range" class="mx-auto w-60">
        <UPopover :content="{ align: 'start' }" :ui="{ content: 'w-auto p-0' }">
          <UButton
            block
            color="neutral"
            variant="outline"
            icon="i-lucide-calendar"
            :label="rangeLabel"
            class="justify-start px-2.5 font-normal"
          />
          <template #content>
            <UCalendar v-model="range" v-bind="plain" range :number-of-months="2">
              <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
            </UCalendar>
          </template>
        </UPopover>
      </UFormField>
    </ParityExample>
    <ParityExample name="Date of Birth" docs="date-picker-dob">
      <UFormField label="Date of birth" class="mx-auto w-44">
        <UPopover
          v-model:open="birthOpen"
          :content="{ align: 'start' }"
          :ui="{ content: 'w-auto overflow-hidden p-0' }"
        >
          <UButton
            block
            color="neutral"
            variant="outline"
            :label="birth ? toNative(birth).toLocaleDateString() : 'Select date'"
            class="justify-start font-normal"
          />
          <template #content>
            <UCalendar
              v-model="birth"
              v-bind="plain"
              :placeholder="today"
              @update:model-value="birthOpen = false"
            >
              <template #heading="{ date, setPlaceholder }">
                <MonthYearSelects :model-value="date" @update:model-value="setPlaceholder" />
              </template>
              <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
            </UCalendar>
          </template>
        </UPopover>
      </UFormField>
    </ParityExample>
    <ParityExample name="Input" docs="date-picker-input">
      <UFormField label="Subscription Date" class="mx-auto w-48">
        <UInput
          v-model="subscriptionText"
          placeholder="June 01, 2025"
          @update:model-value="typeSubscription"
          @keydown.down.prevent="subscriptionOpen = true"
        >
          <template #trailing>
            <UPopover
              v-model:open="subscriptionOpen"
              :content="{ align: 'end', alignOffset: -8, sideOffset: 14 }"
              :ui="{ content: 'w-auto overflow-hidden p-0' }"
            >
              <UButton
                size="xs"
                color="neutral"
                variant="ghost"
                icon="i-lucide-calendar"
                aria-label="Select date"
              />
              <template #content>
                <UCalendar
                  v-model="subscription"
                  v-bind="plain"
                  @update:model-value="pickSubscription"
                >
                  <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
                </UCalendar>
              </template>
            </UPopover>
          </template>
        </UInput>
      </UFormField>
    </ParityExample>
    <ParityExample name="Time Picker" docs="date-picker-time">
      <div class="mx-auto flex w-full max-w-xs flex-row gap-6">
        <UFormField label="Date">
          <UPopover
            v-model:open="timeOpen"
            :content="{ align: 'start' }"
            :ui="{ content: 'w-auto overflow-hidden p-0' }"
          >
            <UButton
              block
              color="neutral"
              variant="outline"
              trailing-icon="i-lucide-chevron-down"
              :label="timeDate ? format(toNative(timeDate), 'PPP') : 'Select date'"
              class="justify-between font-normal"
            />
            <template #content>
              <UCalendar
                v-model="timeDate"
                v-bind="plain"
                :placeholder="today"
                @update:model-value="timeOpen = false"
              >
                <template #heading="{ date, setPlaceholder }">
                  <MonthYearSelects :model-value="date" @update:model-value="setPlaceholder" />
                </template>
                <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
              </UCalendar>
            </template>
          </UPopover>
        </UFormField>
        <UFormField label="Time" class="w-32">
          <UInput
            type="time"
            step="1"
            default-value="10:30:00"
            :ui="{
              base: 'appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none',
            }"
          />
        </UFormField>
      </div>
    </ParityExample>
    <ParityExample name="Natural Language Picker" docs="date-picker-natural-language">
      <div class="mx-auto flex w-full max-w-xs flex-col gap-3">
        <UFormField label="Schedule Date">
          <UInput
            v-model="scheduleText"
            placeholder="Tomorrow or next week"
            @update:model-value="typeSchedule"
            @keydown.down.prevent="scheduleOpen = true"
          >
            <template #trailing>
              <UPopover
                v-model:open="scheduleOpen"
                :content="{ align: 'end', sideOffset: 12 }"
                :ui="{ content: 'w-auto overflow-hidden p-0' }"
              >
                <UButton
                  size="xs"
                  color="neutral"
                  variant="ghost"
                  icon="i-lucide-calendar"
                  aria-label="Select date"
                />
                <template #content>
                  <UCalendar v-model="schedule" v-bind="plain" @update:model-value="pickSchedule">
                    <template #heading="{ date, setPlaceholder }">
                      <MonthYearSelects :model-value="date" @update:model-value="setPlaceholder" />
                    </template>
                    <template #week-day="{ day }">{{ day.slice(0, 2) }}</template>
                  </UCalendar>
                </template>
              </UPopover>
            </template>
          </UInput>
        </UFormField>
        <div class="px-1 text-sm text-muted">
          Your post will be published on
          <span class="font-medium">{{ formatLong(schedule) }}</span
          >.
        </div>
      </div>
    </ParityExample>
    <ParityExample name="Disabled">
      <UButton
        color="neutral"
        variant="outline"
        icon="i-lucide-calendar"
        :label="format(toNative(today), 'PPP')"
        disabled
        class="w-44 justify-start font-normal"
      />
    </ParityExample>
  </ParityPage>
</template>
