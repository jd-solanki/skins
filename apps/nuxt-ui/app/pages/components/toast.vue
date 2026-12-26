<script setup lang="ts">
const toast = useToast();

/** Keeps a toast open, so it can be measured. */
const duration = 0;

const types = [
  { color: "success", icon: "i-lucide-circle-check", description: "Event has been created." },
  { color: "info", icon: "i-lucide-info", description: "Arrive 10 minutes before the event." },
  {
    color: "warning",
    icon: "i-lucide-triangle-alert",
    description: "The event cannot start before 8:00 AM.",
  },
  { color: "error", icon: "i-lucide-octagon-x", description: "The event could not be created." },
] as const;

function showUndo() {
  toast.add({
    duration,
    title: "Event created",
    description: "Sunday, December 3 at 9:00 AM",
    actions: [{ label: "Undo", color: "neutral", variant: "outline", size: "sm" }],
  });
}

function showLongText() {
  toast.add({
    duration,
    color: "info",
    icon: "i-lucide-info",
    title: "The event moved to another building at the request of the organizers",
    description:
      "Everyone who accepted the invitation gets an email with the new address and a map.",
  });
}

function showLoading() {
  toast.promise(new Promise(() => {}), {
    loading: { description: "Creating event…" },
    success: { description: "Event created." },
    error: { description: "Could not create event." },
  });
}

let shown = 0;
/** Toasts of three heights, because a pile gives them all the height of the newest. */
function showNext() {
  const lines = ["Room 1", "Room 2, on the first floor, next to the stairs and the elevator", ""];
  toast.add({ duration, title: `Event ${shown + 1}`, description: lines[shown % 3] });
  shown++;
}
</script>

<template>
  <ComponentPage slug="toast">
    <Example name="Default">
      <UButton color="neutral" variant="outline" label="Show Toast" @click="showUndo" />
    </Example>
    <Example name="Title Only">
      <UButton
        color="neutral"
        variant="outline"
        label="Show Toast"
        @click="toast.add({ duration, title: 'Event has been created.' })"
      />
    </Example>
    <Example name="Description Only">
      <UButton
        color="neutral"
        variant="outline"
        label="Show Toast"
        @click="toast.add({ duration, description: 'Event has been created.' })"
      />
    </Example>
    <Example name="Long Text">
      <UButton color="neutral" variant="outline" label="Show Toast" @click="showLongText" />
    </Example>
    <Example name="Types">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="type in types"
          :key="type.color"
          color="neutral"
          variant="outline"
          :label="type.color"
          @click="toast.add({ duration, ...type })"
        />
        <UButton color="neutral" variant="outline" label="loading" @click="showLoading" />
      </div>
    </Example>
    <Example name="Several">
      <UButton color="neutral" variant="outline" label="Show Toast" @click="showNext" />
    </Example>
  </ComponentPage>
</template>
