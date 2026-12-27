<script setup lang="ts">
import type { ModalProps } from "@nuxt/ui";

// The role tells assistive technology, and the skin, that the modal waits for an answer.
const content: ModalProps["content"] & { role: string } = { role: "alertdialog" };
</script>

<template>
  <ParityPage slug="alert-dialog">
    <ParityExample name="Demo" docs="alert-dialog-demo">
      <UModal
        title="Are you absolutely sure?"
        description="This action cannot be undone. This will permanently delete your account from our servers."
        :content="content"
        :dismissible="false"
        :close="false"
      >
        <UButton color="neutral" variant="outline" label="Show Dialog" />

        <template #footer="{ close }"
          ><UButton color="neutral" variant="outline" label="Cancel" @click="close" />
          <UButton label="Continue"
        /></template>
      </UModal>
    </ParityExample>
    <ParityExample name="Basic" docs="alert-dialog-basic">
      <UModal
        title="Are you absolutely sure?"
        description="This action cannot be undone. This will permanently delete your account and remove your data from our servers."
        :content="content"
        :dismissible="false"
        :close="false"
      >
        <UButton color="neutral" variant="outline" label="Show Dialog" />

        <template #footer="{ close }"
          ><UButton color="neutral" variant="outline" label="Cancel" @click="close" />
          <UButton label="Continue"
        /></template>
      </UModal>
    </ParityExample>
    <ParityExample name="Small" docs="alert-dialog-small">
      <UModal
        title="Allow accessory to connect?"
        description="Do you want to allow the USB accessory to connect to this device?"
        :content="content"
        :dismissible="false"
        :close="false"
        :ui="{ content: 'sm:max-w-xs' }"
      >
        <UButton color="neutral" variant="outline" label="Show Dialog" />

        <template #footer="{ close }"
          ><UButton color="neutral" variant="outline" label="Don't allow" @click="close" />
          <UButton label="Allow"
        /></template>
      </UModal>
    </ParityExample>
    <ParityExample name="Media" docs="alert-dialog-media">
      <UModal
        title="Share this project?"
        description="Anyone with the link will be able to view and edit this project."
        :content="content"
        :dismissible="false"
        :close="false"
      >
        <UButton color="neutral" variant="outline" label="Share Project" />

        <template #actions><UAvatar icon="i-lucide-circle-fading-plus" /></template>
        <template #footer="{ close }"
          ><UButton color="neutral" variant="outline" label="Cancel" @click="close" />
          <UButton label="Share"
        /></template>
      </UModal>
    </ParityExample>
    <ParityExample name="Small with Media" docs="alert-dialog-small-media">
      <UModal
        title="Allow accessory to connect?"
        description="Do you want to allow the USB accessory to connect to this device?"
        :content="content"
        :dismissible="false"
        :close="false"
        :ui="{ content: 'sm:max-w-xs' }"
      >
        <UButton color="neutral" variant="outline" label="Show Dialog" />

        <template #actions><UAvatar icon="i-lucide-bluetooth" /></template>
        <template #footer="{ close }"
          ><UButton color="neutral" variant="outline" label="Don't allow" @click="close" />
          <UButton label="Allow"
        /></template>
      </UModal>
    </ParityExample>
    <ParityExample name="Destructive" docs="alert-dialog-destructive">
      <UModal
        title="Delete chat?"
        :content="content"
        :dismissible="false"
        :close="false"
        :ui="{ content: 'sm:max-w-xs' }"
      >
        <UButton color="error" variant="soft" label="Delete Chat" />
        <template #description
          >This will permanently delete this chat conversation. View <a href="#">Settings</a> delete
          any memories saved during this chat.</template
        >
        <template #actions><UAvatar icon="i-lucide-trash-2" color="error" /></template>
        <template #footer="{ close }"
          ><UButton color="neutral" variant="outline" label="Cancel" @click="close" />
          <UButton color="error" variant="soft" label="Delete"
        /></template>
      </UModal>
    </ParityExample>
  </ParityPage>
</template>
