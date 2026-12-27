<script setup lang="ts">
const sides = ["top", "right", "bottom", "left"] as const;
const longText =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";
</script>

<template>
  <ParityPage slug="sheet">
    <ParityExample name="Demo" docs="sheet-demo">
      <USlideover
        title="Edit profile"
        description="Make changes to your profile here. Click save when you're done."
        :ui="{ body: 'px-4 sm:px-4' }"
      >
        <UButton color="neutral" variant="outline" label="Open" />
        <template #body
          ><div class="grid auto-rows-min gap-6">
            <div class="grid gap-3">
              <label for="sheet-demo-name" class="text-sm leading-none font-medium select-none"
                >Name</label
              ><UInput id="sheet-demo-name" default-value="Pedro Duarte" autofocus />
            </div>
            <div class="grid gap-3">
              <label for="sheet-demo-username" class="text-sm leading-none font-medium select-none"
                >Username</label
              ><UInput id="sheet-demo-username" default-value="@peduarte" />
            </div></div
        ></template>
        <template #footer="{ close }"
          ><UButton label="Save changes" type="submit" />
          <UButton color="neutral" variant="outline" label="Close" @click="close"
        /></template>
      </USlideover>
    </ParityExample>
    <ParityExample name="Side" docs="sheet-side">
      <div class="flex flex-wrap gap-2">
        <USlideover
          v-for="side in sides"
          :key="side"
          :side="side"
          title="Edit profile"
          description="Make changes to your profile here. Click save when you're done."
          :ui="{
            content: 'data-[side=bottom]:max-h-[50vh] data-[side=top]:max-h-[50vh]',
            body: 'no-scrollbar px-4 sm:px-4',
          }"
        >
          <UButton color="neutral" variant="outline" class="capitalize" :label="side" />
          <template #body
            ><p v-for="index in 10" :key="index" class="mb-2 leading-relaxed">
              {{ longText }}
            </p></template
          >
          <template #footer="{ close }"
            ><UButton label="Save changes" type="submit" />
            <UButton color="neutral" variant="outline" label="Cancel" @click="close"
          /></template>
        </USlideover>
      </div>
    </ParityExample>
    <ParityExample name="No Close Button" docs="sheet-no-close-button">
      <USlideover
        title="No Close Button"
        description="This sheet doesn't have a close button in the top-right corner. Click outside to close."
        :close="false"
      >
        <UButton color="neutral" variant="outline" label="Open Sheet" />
      </USlideover>
    </ParityExample>
    <ParityExample name="Short Content">
      <USlideover
        side="bottom"
        title="Edit profile"
        description="Make changes to your profile here. Click save when you're done."
      >
        <UButton color="neutral" variant="outline" label="Bottom" />
        <template #body
          ><p>Your name and username are visible to everyone in the workspace.</p></template
        >
        <template #footer="{ close }"
          ><UButton label="Save changes" />
          <UButton color="neutral" variant="outline" label="Cancel" @click="close"
        /></template>
      </USlideover>
    </ParityExample>
  </ParityPage>
</template>
