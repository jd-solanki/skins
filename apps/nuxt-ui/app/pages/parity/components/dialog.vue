<script setup lang="ts">
const longText =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";
</script>

<template>
  <ParityPage slug="dialog">
    <ParityExample name="Demo" docs="dialog-demo">
      <UModal
        title="Edit profile"
        description="Make changes to your profile here. Click save when you're done."
        :ui="{ content: 'sm:max-w-sm' }"
      >
        <UButton color="neutral" variant="outline" label="Open Dialog" />
        <template #body
          ><div class="flex w-full flex-col gap-6">
            <div class="flex w-full flex-col gap-3">
              <label for="name-1" class="text-sm leading-none font-medium select-none">Name</label
              ><UInput id="name-1" name="name" default-value="Pedro Duarte" autofocus />
            </div>
            <div class="flex w-full flex-col gap-3">
              <label for="username-1" class="text-sm leading-none font-medium select-none"
                >Username</label
              ><UInput id="username-1" name="username" default-value="@peduarte" />
            </div></div
        ></template>
        <template #footer="{ close }"
          ><UButton color="neutral" variant="outline" label="Cancel" @click="close" />
          <UButton label="Save changes" type="submit"
        /></template>
      </UModal>
    </ParityExample>
    <ParityExample name="Custom Close Button" docs="dialog-close-button">
      <UModal
        title="Share link"
        description="Anyone who has this link will be able to view this."
        :ui="{ content: 'sm:max-w-md', footer: 'sm:justify-start' }"
      >
        <UButton color="neutral" variant="outline" label="Share" />
        <template #body
          ><div class="flex items-center gap-2">
            <div class="grid flex-1 gap-2">
              <label for="link" class="sr-only">Link</label>
              <UInput
                id="link"
                default-value="https://ui.shadcn.com/docs/installation"
                readonly
                autofocus
              />
            </div></div
        ></template>
        <template #footer="{ close }"><UButton label="Close" @click="close" /></template>
      </UModal>
    </ParityExample>
    <ParityExample name="No Close Button" docs="dialog-no-close-button">
      <UModal
        title="No Close Button"
        description="This dialog doesn't have a close button in the top-right corner."
        :close="false"
      >
        <UButton color="neutral" variant="outline" label="No Close Button" />
      </UModal>
    </ParityExample>
    <ParityExample name="Sticky Footer" docs="dialog-sticky-footer">
      <UModal
        title="Sticky Footer"
        description="This dialog has a sticky footer that stays visible while the content scrolls."
      >
        <UButton color="neutral" variant="outline" label="Sticky Footer" />
        <template #body
          ><div class="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
            <p v-for="index in 10" :key="index" class="mb-4 leading-normal">{{ longText }}</p>
          </div></template
        >
        <template #footer="{ close }"
          ><UButton color="neutral" variant="outline" label="Close" @click="close"
        /></template>
      </UModal>
    </ParityExample>
    <ParityExample name="Scrollable Content" docs="dialog-scrollable-content">
      <UModal title="Scrollable Content" description="This is a dialog with scrollable content.">
        <UButton color="neutral" variant="outline" label="Scrollable Content" />
        <template #body
          ><div class="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
            <p v-for="index in 10" :key="index" class="mb-4 leading-normal">{{ longText }}</p>
          </div></template
        >
      </UModal>
    </ParityExample>
    <ParityExample name="Description With Link">
      <UModal title="Terms of service">
        <UButton color="neutral" variant="outline" label="Accept Terms" />
        <template #description
          >Read the <a href="#terms">terms of service</a> before you continue.</template
        >
      </UModal>
    </ParityExample>
  </ParityPage>
</template>
