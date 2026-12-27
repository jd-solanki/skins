<script setup lang="ts">
import { useMediaQuery } from "./useMediaQuery";

const deliveryTimes = [
  {
    value: "asap",
    label: "Standard delivery",
    description: "25–35 min · Driver assigned now",
    badge: "Fastest",
  },
  {
    value: "5-00",
    label: "5:00 PM – 5:15 PM",
    description: "Prep starts at 4:45 PM",
  },
  {
    value: "5-30",
    label: "5:30 PM – 5:45 PM",
    description: "Good if you're heading home",
  },
  {
    value: "6-00",
    label: "6:00 PM – 6:15 PM",
    description: "Most popular · High demand",
  },
  {
    value: "6-30",
    label: "6:30 PM – 6:45 PM",
    description: "Last slot before kitchen closes",
  },
];

const open = ref(false);
const deliveryTime = ref("asap");
const isMobile = useMediaQuery("(max-width: 767px)");
const toast = useToast();

function confirm() {
  const selected = deliveryTimes.find((time) => time.value === deliveryTime.value);
  if (!selected) return;
  open.value = false;
  toast.add({ title: "Delivery time confirmed", description: selected.label });
}
</script>

<template>
  <UDrawer
    v-model:open="open"
    :handle="isMobile"
    :direction="isMobile ? 'bottom' : 'right'"
    title="Pick a delivery time"
    description="We'll prepare your order as soon as possible."
  >
    <UButton color="neutral" variant="soft" label="Open Drawer" />
    <template #body>
      <URadioGroup
        v-model="deliveryTime"
        variant="card"
        indicator="end"
        :items="deliveryTimes"
        :ui="{ fieldset: 'gap-2' }"
      >
        <template #label="{ item }"
          ><span class="flex items-center gap-2"
            >{{ item.label }}
            <UBadge v-if="item.badge" color="neutral" variant="soft" :label="item.badge" /></span
        ></template>
      </URadioGroup>
    </template>
    <template #footer
      ><UButton label="Confirm Delivery Time" class="h-[34px]" @click="confirm" />
      <UButton color="neutral" variant="outline" label="Cancel" @click="open = false"
    /></template>
  </UDrawer>
</template>
