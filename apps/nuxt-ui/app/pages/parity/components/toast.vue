<script setup lang="ts">
const toast = useToast();

const types = [
  { label: "Default", toast: { description: "Event has been created." } },
  {
    label: "Success",
    toast: {
      color: "success",
      icon: "i-lucide-circle-check",
      description: "Event has been created.",
    },
  },
  {
    label: "Info",
    toast: {
      color: "info",
      icon: "i-lucide-info",
      description: "Arrive 10 minutes before the event.",
    },
  },
  {
    label: "Warning",
    toast: {
      color: "warning",
      icon: "i-lucide-triangle-alert",
      description: "The event cannot start before 8:00 AM.",
    },
  },
  {
    label: "Error",
    toast: {
      color: "error",
      icon: "i-lucide-octagon-x",
      description: "The event could not be created.",
    },
  },
] as const;

function showUndo() {
  toast.add({
    title: "Event created",
    description: "Sunday, December 3 at 9:00 AM",
    actions: [{ label: "Undo", color: "neutral", variant: "outline", size: "sm" }],
  });
}

function showPromise() {
  void toast.promise(
    new Promise<{ name: string }>((resolve) => {
      window.setTimeout(() => resolve({ name: "Event" }), 2000);
    }),
    {
      loading: { description: "Creating event…" },
      success: (data) => ({
        color: "success",
        icon: "i-lucide-circle-check",
        description: `${data.name} created.`,
      }),
      error: { color: "error", icon: "i-lucide-octagon-x", description: "Could not create event." },
    },
  );
}

/** Keeps a toast open, so it can be measured. */
const duration = 0;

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

let shown = 0;
/** Toasts of three heights, because a pile gives them all the height of the newest. */
function showNext() {
  const lines = ["Room 1", "Room 2, on the first floor, next to the stairs and the elevator", ""];
  toast.add({ duration, title: `Event ${shown + 1}`, description: lines[shown % 3] });
  shown++;
}
</script>

<template>
  <ParityPage slug="toast">
    <ParityExample name="Demo" docs="toast-demo">
      <UButton color="neutral" variant="outline" label="Show Toast" @click="showUndo" />
    </ParityExample>
    <ParityExample name="Types" docs="toast-types">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="type in types"
          :key="type.label"
          color="neutral"
          variant="outline"
          :label="type.label"
          @click="toast.add(type.toast)"
        />
      </div>
    </ParityExample>
    <ParityExample name="Promise" docs="toast-promise">
      <UButton color="neutral" variant="outline" label="Create Event" @click="showPromise" />
    </ParityExample>
    <ParityExample name="Title Only">
      <UButton
        color="neutral"
        variant="outline"
        label="Show Toast"
        @click="toast.add({ duration, title: 'Event has been created.' })"
      />
    </ParityExample>
    <ParityExample name="Long Text">
      <UButton color="neutral" variant="outline" label="Show Toast" @click="showLongText" />
    </ParityExample>
    <ParityExample name="Several">
      <UButton color="neutral" variant="outline" label="Show Toast" @click="showNext" />
    </ParityExample>
  </ParityPage>
</template>
