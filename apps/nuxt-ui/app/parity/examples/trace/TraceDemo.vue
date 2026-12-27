<script setup lang="ts">
import CodeBlock from "./CodeBlock.vue";
import TraceSources from "./TraceSources.vue";
import TraceTurn from "./TraceTurn.vue";

const replays = ref(0);

const reasoning =
  "CI installs with a frozen lockfile, so the install stops when package.json and pnpm-lock.yaml disagree. I should check what the last commit changed, then reproduce the install.";
const diffStat = " package.json | 2 +-\n 1 file changed, 1 insertion(+), 1 deletion(-)";
const installError =
  'ERR_PNPM_OUTDATED_LOCKFILE  Cannot install with "frozen-lockfile" because pnpm-lock.yaml is not up to date with package.json';
const sources = [
  { title: "pnpm install | pnpm.io", href: "https://pnpm.io/cli/install#--frozen-lockfile" },
  {
    title: "Continuous Integration | pnpm.io",
    href: "https://pnpm.io/continuous-integration",
  },
];
</script>

<template>
  <div class="flex min-h-72 w-full max-w-sm flex-col gap-4 py-6 text-sm">
    <TraceTurn
      :key="replays"
      question="Why does pnpm install fail in CI?"
      answer="The last commit bumped a version in package.json without updating pnpm-lock.yaml, so the frozen install fails. Run pnpm install locally and commit the lockfile."
    >
      <UChatTool icon="i-lucide-circle-check" text="Thought for 5s">{{ reasoning }}</UChatTool>
      <UChatTool icon="i-lucide-circle-check" text="Ran pnpm --version">
        <CodeBlock size="sm">10.18.0</CodeBlock>
      </UChatTool>
      <UChatTool
        default-open
        icon="i-lucide-circle-check"
        text="Ran git diff --stat HEAD~1 -- package.json pnpm-lock.yaml"
      >
        <CodeBlock size="sm">{{ diffStat }}</CodeBlock>
      </UChatTool>
      <UChatTool
        error
        error-icon="i-lucide-circle-alert"
        text="Failed to run pnpm install --frozen-lockfile"
      >
        <CodeBlock size="sm" failed>{{ installError }}</CodeBlock>
      </UChatTool>
      <UChatTool icon="i-lucide-globe" :text="`Used ${sources.length} sources`">
        <TraceSources :sources="sources" />
      </UChatTool>
    </TraceTurn>
    <UButton
      color="neutral"
      variant="outline"
      size="sm"
      class="mt-auto self-start"
      label="Replay"
      @click="replays++"
    />
  </div>
</template>
