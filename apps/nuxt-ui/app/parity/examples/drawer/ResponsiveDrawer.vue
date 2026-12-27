<script setup lang="ts">
import ProfileForm from "./ProfileForm.vue";
import { useMediaQuery } from "./useMediaQuery";

const description = "Make changes to your profile here. Click save when you're done.";
const open = ref(false);
const isDesktop = useMediaQuery("(min-width: 768px)");
</script>

<template>
  <UModal
    v-if="isDesktop"
    v-model:open="open"
    title="Edit profile"
    :description="description"
    :ui="{ content: 'sm:max-w-[425px]' }"
  >
    <UButton color="neutral" variant="outline" label="Edit Profile" />
    <template #body><ProfileForm autofocus /></template>
  </UModal>
  <UDrawer
    v-else
    v-model:open="open"
    :handle="false"
    title="Edit profile"
    :description="description"
    :ui="{ header: 'text-left' }"
  >
    <UButton color="neutral" variant="outline" label="Edit Profile" />
    <template #body><ProfileForm /></template>
  </UDrawer>
</template>
