<script setup lang="ts">
const longText =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

// UDrawer hands no `close` to its slots, unlike UModal and USlideover.
const open = reactive({
  default: false,
  swipeHandle: false,
  top: false,
  left: false,
  right: false,
  scrollable: false,
  snapPoints: false,
  nested: false,
  nestedChild: false,
});
</script>

<template>
  <ComponentPage slug="drawer">
    <Example name="Default">
      <UDrawer
        v-model:open="open.default"
        :handle="false"
        title="Move Goal"
        description="Set your daily activity goal."
      >
        <UButton color="neutral" variant="outline" label="Open Drawer" />
        <template #body><div class="h-80 rounded-2xl bg-muted" /></template>
        <template #footer
          ><UButton label="Save" />
          <UButton color="neutral" variant="outline" label="Close" @click="open.default = false"
        /></template> </UDrawer
    ></Example>
    <Example name="Swipe Handle">
      <UDrawer
        v-model:open="open.swipeHandle"
        title="Move Goal"
        description="Drawer with a swipe handle."
      >
        <UButton color="neutral" variant="outline" label="Open Drawer" />
        <template #body><div class="h-80 rounded-2xl bg-muted" /></template>
        <template #footer
          ><UButton label="Save" />
          <UButton
            color="neutral"
            variant="outline"
            label="Close"
            @click="open.swipeHandle = false"
        /></template> </UDrawer
    ></Example>
    <Example name="Top">
      <UDrawer
        v-model:open="open.top"
        direction="top"
        title="Move Goal"
        description="Set your daily activity goal."
      >
        <UButton color="neutral" variant="outline" label="Open Drawer" />
        <template #body><div class="h-80 rounded-2xl bg-muted" /></template>
        <template #footer
          ><UButton label="Save" />
          <UButton color="neutral" variant="outline" label="Close" @click="open.top = false"
        /></template> </UDrawer
    ></Example>
    <Example name="Left">
      <UDrawer
        v-model:open="open.left"
        direction="left"
        title="Move Goal"
        description="Set your daily activity goal."
      >
        <UButton color="neutral" variant="outline" label="Open Drawer" />
        <template #body><div class="size-full rounded-2xl bg-muted" /></template>
        <template #footer
          ><UButton label="Save" />
          <UButton color="neutral" variant="outline" label="Close" @click="open.left = false"
        /></template> </UDrawer
    ></Example>
    <Example name="Right">
      <UDrawer
        v-model:open="open.right"
        direction="right"
        title="Move Goal"
        description="Set your daily activity goal."
      >
        <UButton color="neutral" variant="outline" label="Open Drawer" />
        <template #body><div class="size-full rounded-2xl bg-muted" /></template>
        <template #footer
          ><UButton label="Save" />
          <UButton color="neutral" variant="outline" label="Close" @click="open.right = false"
        /></template> </UDrawer
    ></Example>
    <Example name="Scrollable Content">
      <UDrawer
        v-model:open="open.scrollable"
        direction="right"
        :handle="false"
        title="Move Goal"
        description="The footer stays visible while the content scrolls."
      >
        <UButton color="neutral" variant="outline" label="Open Drawer" />
        <template #body
          ><p v-for="index in 10" :key="index" class="mb-2 leading-relaxed">
            {{ longText }}
          </p></template
        >
        <template #footer
          ><UButton label="Save" />
          <UButton color="neutral" variant="outline" label="Close" @click="open.scrollable = false"
        /></template> </UDrawer
    ></Example>
    <Example name="Snap Points">
      <UDrawer
        v-model:open="open.snapPoints"
        :snap-points="['496px', 1]"
        title="Move Goal"
        description="Drag the drawer to snap between a compact peek and a near full-height view."
      >
        <UButton color="neutral" variant="outline" label="Open Drawer" />
        <template #body><div class="h-80 rounded-2xl bg-muted" /></template>
        <template #footer
          ><UButton label="Save" />
          <UButton color="neutral" variant="outline" label="Close" @click="open.snapPoints = false"
        /></template> </UDrawer
    ></Example>
    <Example name="Nested">
      <UDrawer
        v-model:open="open.nested"
        :handle="false"
        title="Drawer"
        description="Open another drawer from the same direction."
      >
        <UButton color="neutral" variant="outline" label="Open Drawer" />
        <template #body><div class="h-80 rounded-2xl bg-muted" /></template>
        <template #footer
          ><UDrawer
            v-model:open="open.nestedChild"
            nested
            :handle="false"
            title="Nested Drawer"
            description="The parent drawer stays mounted behind this one."
            ><UButton color="neutral" variant="outline" label="Open Nested Drawer" /><template
              #footer
              ><UButton label="Close" @click="open.nestedChild = false" /></template
          ></UDrawer>
          <UButton color="neutral" variant="outline" label="Close" @click="open.nested = false"
        /></template> </UDrawer
    ></Example>
  </ComponentPage>
</template>
