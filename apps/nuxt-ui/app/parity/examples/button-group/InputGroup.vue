<script setup lang="ts">
const voiceEnabled = ref(false);
</script>

<template>
  <UFieldGroup class="[--radius:9999rem]">
    <UFieldGroup>
      <UButton color="neutral" variant="outline" icon="i-lucide-plus" />
    </UFieldGroup>
    <UFieldGroup>
      <UInput
        :placeholder="voiceEnabled ? 'Record and send audio...' : 'Send a message...'"
        :disabled="voiceEnabled"
      >
        <template #trailing>
          <UTooltip text="Voice Mode">
            <UButton
              size="xs"
              color="neutral"
              variant="ghost"
              icon="i-lucide-audio-lines"
              class="data-[active=true]:bg-orange-100 data-[active=true]:text-orange-700 dark:data-[active=true]:bg-orange-800 dark:data-[active=true]:text-orange-100"
              :data-active="voiceEnabled"
              :aria-pressed="voiceEnabled"
              @click="voiceEnabled = !voiceEnabled"
            />
          </UTooltip>
        </template>
      </UInput>
    </UFieldGroup>
  </UFieldGroup>
</template>
