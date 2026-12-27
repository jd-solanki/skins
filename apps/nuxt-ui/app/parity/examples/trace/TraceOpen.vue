<script setup lang="ts">
import CodeBlock from "./CodeBlock.vue";

const open = ref(false);
const nodeOutput = "$ node --version\nv24.18.0";
const pnpmOutput = "$ pnpm --version\n10.33.4";
</script>

<template>
  <div class="flex w-full max-w-sm flex-col items-start gap-4">
    <UChatTool class="w-full" default-open icon="i-lucide-terminal" text="Ran node --version">
      <CodeBlock size="sm">{{ nodeOutput }}</CodeBlock>
    </UChatTool>
    <UChatTool
      v-model:open="open"
      class="w-full"
      icon="i-lucide-terminal"
      text="Ran pnpm --version"
    >
      <CodeBlock size="sm">{{ pnpmOutput }}</CodeBlock>
    </UChatTool>
    <UButton
      color="neutral"
      variant="outline"
      size="sm"
      :label="`${open ? 'Hide' : 'Show'} the pnpm output`"
      @click="open = !open"
    />
  </div>
</template>
