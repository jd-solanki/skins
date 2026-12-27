<script setup lang="ts">
import CodeBlock from "./CodeBlock.vue";
import TraceTurn from "./TraceTurn.vue";

const sent = ref(true);
</script>

<template>
  <div class="flex min-h-72 w-full max-w-sm flex-col gap-4 py-6 text-sm">
    <TraceTurn
      v-if="sent"
      question="Which package managers are installed?"
      answer="Node 24 and npm 11 are installed. pnpm is not."
    >
      <UChatTool icon="i-lucide-terminal" text="Ran node --version">
        <CodeBlock size="sm">v24.18.0</CodeBlock>
      </UChatTool>
      <UChatTool icon="i-lucide-terminal" text="Ran npm --version">
        <CodeBlock size="sm">11.6.2</CodeBlock>
      </UChatTool>
      <UChatTool error error-icon="i-lucide-terminal" text="Failed to run pnpm --version">
        <CodeBlock size="sm">command not found: pnpm</CodeBlock>
      </UChatTool>
    </TraceTurn>
    <UButton
      color="neutral"
      variant="outline"
      size="sm"
      class="mt-auto self-start"
      :label="sent ? 'Reset' : 'Send message'"
      @click="sent = !sent"
    />
  </div>
</template>
