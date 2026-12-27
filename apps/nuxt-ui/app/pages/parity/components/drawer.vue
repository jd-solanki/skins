<script setup lang="ts">
import DrawerDemo from "~/parity/examples/drawer/DrawerDemo.vue";
import NestedDrawer from "~/parity/examples/drawer/NestedDrawer.vue";
import ResponsiveDrawer from "~/parity/examples/drawer/ResponsiveDrawer.vue";

const longText =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

// UDrawer hands no `close` to its slots, unlike UModal and USlideover.
const open = reactive({
  position: false,
  swipeHandle: false,
  nonModal: false,
  snapPoints: false,
  top: false,
  left: false,
  right: false,
  scrollable: false,
});
</script>

<template>
  <ParityPage slug="drawer">
    <ParityExample name="Demo" docs="drawer-demo">
      <DrawerDemo />
    </ParityExample>
    <ParityExample name="Position" docs="drawer-sides">
      <UDrawer
        v-model:open="open.position"
        direction="left"
        :handle="false"
        title="Move Goal"
        description="Set your daily activity goal."
      >
        <UButton color="neutral" variant="soft" label="Open Left Drawer" />
        <template #body><div class="size-full rounded-2xl bg-muted" /></template>
        <template #footer><UButton label="Close" @click="open.position = false" /></template>
      </UDrawer>
    </ParityExample>
    <ParityExample name="Swipe Handle" docs="drawer-swipe-handle">
      <UDrawer
        v-model:open="open.swipeHandle"
        title="Drawer"
        description="Drawer with a swipe handle."
      >
        <UButton color="neutral" variant="soft" label="Open Drawer" />
        <template #body><div class="h-80 w-full rounded-2xl bg-muted" /></template>
        <template #footer><UButton label="Close" @click="open.swipeHandle = false" /></template>
      </UDrawer>
    </ParityExample>
    <ParityExample name="Nested" docs="drawer-nested">
      <NestedDrawer />
    </ParityExample>
    <ParityExample name="Non Modal" docs="drawer-non-modal">
      <UDrawer
        v-model:open="open.nonModal"
        direction="right"
        :modal="false"
        :overlay="false"
        :handle="false"
        title="Non Modal Drawer"
      >
        <UButton color="neutral" variant="outline" label="Non Modal" />
        <template #body><div class="size-full rounded-2xl bg-muted" /></template>
        <template #footer><UButton label="Close" @click="open.nonModal = false" /></template>
      </UDrawer>
    </ParityExample>
    <ParityExample name="Snap Points" docs="drawer-snap-points">
      <UDrawer
        v-model:open="open.snapPoints"
        :snap-points="['496px', 1]"
        title="Snap points"
        description="Drag the drawer to snap between a compact peek and a near full-height view."
      >
        <UButton color="neutral" variant="outline" label="Open Snap Drawer" />
        <template #body><div class="h-80 w-full rounded-2xl bg-muted" /></template>
        <template #footer><UButton label="Close" @click="open.snapPoints = false" /></template>
      </UDrawer>
    </ParityExample>
    <ParityExample name="Responsive" docs="drawer-dialog">
      <ResponsiveDrawer />
    </ParityExample>
    <ParityExample name="Top">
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
        /></template>
      </UDrawer>
    </ParityExample>
    <ParityExample name="Left">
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
        /></template>
      </UDrawer>
    </ParityExample>
    <ParityExample name="Right">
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
        /></template>
      </UDrawer>
    </ParityExample>
    <ParityExample name="Scrollable Content">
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
        /></template>
      </UDrawer>
    </ParityExample>
  </ParityPage>
</template>
