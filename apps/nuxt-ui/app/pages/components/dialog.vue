<script setup lang="ts">
const longText =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";
</script>

<template>
  <ComponentPage slug="dialog">
    <Example name="Default">
      <UModal
        title="Edit profile"
        description="Make changes to your profile here. Click save when you're done."
      >
        <UButton color="neutral" variant="outline" label="Open Dialog" />
        <template #body>
          <p>Your name and username are visible to everyone in the workspace.</p>
        </template>
        <template #footer="{ close }">
          <UButton color="neutral" variant="outline" label="Cancel" @click="close" />
          <UButton label="Save changes" />
        </template>
      </UModal>
    </Example>
    <Example name="Small">
      <UModal
        title="Edit profile"
        description="Make changes to your profile here. Click save when you're done."
        :ui="{ content: 'sm:max-w-sm' }"
      >
        <UButton color="neutral" variant="outline" label="Open Small" />
        <template #footer="{ close }">
          <UButton color="neutral" variant="outline" label="Cancel" @click="close" />
          <UButton label="Save changes" />
        </template>
      </UModal>
    </Example>
    <Example name="Custom Close Button">
      <UModal
        title="Share link"
        description="Anyone who has this link will be able to view this."
        :ui="{ footer: 'sm:justify-start' }"
      >
        <UButton color="neutral" variant="outline" label="Share" />
        <template #body>
          <p>https://ui.shadcn.com/docs/installation</p>
        </template>
        <template #footer="{ close }">
          <UButton label="Close" @click="close" />
        </template>
      </UModal>
    </Example>
    <Example name="No Close Button">
      <UModal
        title="No Close Button"
        description="This dialog doesn't have a close button in the top-right corner."
        :close="false"
      >
        <UButton color="neutral" variant="outline" label="No Close Button" />
      </UModal>
    </Example>
    <Example name="Description With Link">
      <UModal title="Terms of service">
        <UButton color="neutral" variant="outline" label="Accept Terms" />
        <template #description>
          Read the <a href="#terms">terms of service</a> before you continue.
        </template>
      </UModal>
    </Example>
    <Example name="Scrollable Content">
      <UModal title="Scrollable Content" description="This is a dialog with scrollable content.">
        <UButton color="neutral" variant="outline" label="Scrollable Content" />
        <template #body>
          <div class="-mx-4 max-h-[50vh] overflow-y-auto px-4">
            <p v-for="index in 10" :key="index" class="mb-4 leading-normal">
              {{ longText }}
            </p>
          </div>
        </template>
      </UModal>
    </Example>
    <Example name="Sticky Footer">
      <UModal
        title="Sticky Footer"
        description="This dialog has a sticky footer that stays visible while the content scrolls."
      >
        <UButton color="neutral" variant="outline" label="Sticky Footer" />
        <template #body>
          <div class="-mx-4 max-h-[50vh] overflow-y-auto px-4">
            <p v-for="index in 10" :key="index" class="mb-4 leading-normal">
              {{ longText }}
            </p>
          </div>
        </template>
        <template #footer="{ close }">
          <UButton color="neutral" variant="outline" label="Close" @click="close" />
        </template>
      </UModal>
    </Example>
  </ComponentPage>
</template>
