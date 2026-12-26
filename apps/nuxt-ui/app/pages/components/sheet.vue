<script setup lang="ts">
const longText =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";
</script>

<template>
  <ComponentPage slug="sheet">
    <Example name="Right">
      <USlideover
        title="Edit profile"
        description="Make changes to your profile here. Click save when you're done."
      >
        <UButton color="neutral" variant="outline" label="Right" />
        <template #body
          ><p>Your name and username are visible to everyone in the workspace.</p></template
        >
        <template #footer="{ close }"
          ><UButton label="Save changes" /><UButton
            color="neutral"
            variant="outline"
            label="Cancel"
            @click="close"
        /></template> </USlideover
    ></Example>
    <Example name="Left">
      <USlideover
        side="left"
        title="Edit profile"
        description="Make changes to your profile here. Click save when you're done."
      >
        <UButton color="neutral" variant="outline" label="Left" />
        <template #body
          ><p>Your name and username are visible to everyone in the workspace.</p></template
        >
        <template #footer="{ close }"
          ><UButton label="Save changes" /><UButton
            color="neutral"
            variant="outline"
            label="Cancel"
            @click="close"
        /></template> </USlideover
    ></Example>
    <Example name="Top">
      <USlideover
        side="top"
        title="Edit profile"
        description="Make changes to your profile here. Click save when you're done."
      >
        <UButton color="neutral" variant="outline" label="Top" />
        <template #body
          ><p>Your name and username are visible to everyone in the workspace.</p></template
        >
        <template #footer="{ close }"
          ><UButton label="Save changes" /><UButton
            color="neutral"
            variant="outline"
            label="Cancel"
            @click="close"
        /></template> </USlideover
    ></Example>
    <Example name="Bottom">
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
          ><UButton label="Save changes" /><UButton
            color="neutral"
            variant="outline"
            label="Cancel"
            @click="close"
        /></template> </USlideover
    ></Example>
    <Example name="Form">
      <USlideover
        title="Edit profile"
        description="Make changes to your profile here. Click save when you're done."
      >
        <UButton color="neutral" variant="outline" label="Open Form" />
        <template #body
          ><div class="grid gap-3">
            <UInput aria-label="Name" default-value="Pedro Duarte" /><UInput
              aria-label="Username"
              default-value="@peduarte"
            /></div
        ></template>
        <template #footer><UButton label="Save changes" /></template> </USlideover
    ></Example>
    <Example name="No Close Button">
      <USlideover
        title="No Close Button"
        description="This sheet doesn't have a close button in the top-right corner. Click outside to close."
        :close="false"
      >
        <UButton color="neutral" variant="outline" label="No Close Button" /> </USlideover
    ></Example>
    <Example name="Scrollable Content">
      <USlideover
        side="bottom"
        title="Scrollable Content"
        description="The footer stays visible while the content scrolls."
        :ui="{ content: 'max-h-[50vh]' }"
      >
        <UButton color="neutral" variant="outline" label="Scrollable Content" />
        <template #body
          ><p v-for="index in 10" :key="index" class="mb-2 leading-relaxed">
            {{ longText }}
          </p></template
        >
        <template #footer="{ close }"
          ><UButton color="neutral" variant="outline" label="Close" @click="close"
        /></template> </USlideover
    ></Example>
  </ComponentPage>
</template>
