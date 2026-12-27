<script setup lang="ts">
defineProps<{ autofocus?: boolean }>();
</script>

<template>
  <form class="grid items-start gap-6">
    <div class="grid gap-3">
      <label for="email" class="text-sm leading-none font-medium select-none">Email</label
      ><UInput id="email" type="email" default-value="shadcn@example.com" :autofocus="autofocus" />
    </div>
    <div class="grid gap-3">
      <label for="username" class="text-sm leading-none font-medium select-none">Username</label
      ><UInput id="username" default-value="@shadcn" />
    </div>
    <UButton label="Save changes" type="submit" />
  </form>
</template>
