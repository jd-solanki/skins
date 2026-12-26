<script setup lang="ts">
import CodeBlock from "~/examples/trace/CodeBlock.vue";
import TraceCommit from "~/examples/trace/TraceCommit.vue";
import TraceDemo from "~/examples/trace/TraceDemo.vue";
import TraceLink from "~/examples/trace/TraceLink.vue";
import TraceOpen from "~/examples/trace/TraceOpen.vue";
import TraceSources from "~/examples/trace/TraceSources.vue";
import TraceThinking from "~/examples/trace/TraceThinking.vue";
import TraceToolCalls from "~/examples/trace/TraceToolCalls.vue";

const nodeOutput = "$ node --version\nv24.18.0";

const results = [
  { title: "Caching build outputs", href: "https://nextjs.org/docs/app/guides/caching" },
  {
    title: "Image optimization reference",
    href: "https://nextjs.org/docs/app/api-reference/components/image",
  },
  { title: "Deploy hooks and cache keys", href: "https://vercel.com/docs/deploy-hooks" },
];

const sources = [
  {
    title: "Install Astro | docs.astro.build",
    href: "https://docs.astro.build/en/install-and-setup/",
  },
  { title: "create-astro | npmjs.com", href: "https://www.npmjs.com/package/create-astro" },
  {
    title: "Settings: minimumReleaseAge | pnpm.io",
    href: "https://pnpm.io/settings#minimumreleaseage",
  },
];

const exploredFiles = [
  "apps/v4/lib/docs.ts",
  "apps/v4/lib/components.ts",
  "apps/v4/next.config.mjs",
  "apps/v4/package.json",
];
</script>

<template>
  <ComponentPage slug="trace">
    <Example name="Demo" docs="trace-demo"><TraceDemo /></Example>
    <Example name="Trace Line" docs="trace-static">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2">
        <UChatTool icon="i-lucide-git-branch" text="Created branch fix/frozen-lockfile" />
      </div>
    </Example>
    <Example name="Status" docs="trace-status">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2">
        <UChatTool icon="i-lucide-circle-check" text="Ran pnpm install" />
        <UChatTool error error-icon="i-lucide-circle-alert" text="Failed to run pnpm lint" />
        <UChatTool loading streaming text="Running pnpm build" />
        <UChatTool icon="i-lucide-circle" text="Run pnpm test" />
      </div>
    </Example>
    <Example name="Description" docs="trace-description">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2">
        <UChatTool
          icon="i-lucide-file-pen"
          text="Edited components/settings/notification-preferences-form.tsx"
          suffix="+48 −12"
          :ui="{ suffix: 'font-mono' }"
        />
        <UChatTool icon="i-lucide-terminal" text="Ran pnpm test" suffix="14s" />
        <UChatTool icon="i-lucide-search" text="Searched for useChat" suffix="8 results" />
      </div>
    </Example>
    <Example name="Collapsible" docs="trace-collapsible">
      <div class="w-full max-w-sm">
        <UChatTool icon="i-lucide-terminal" text="Ran node --version">
          <CodeBlock size="sm">{{ nodeOutput }}</CodeBlock>
        </UChatTool>
      </div>
    </Example>
    <Example name="Open State" docs="trace-open"><TraceOpen /></Example>
    <Example name="Link" docs="trace-link">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2">
        <TraceLink href="#link" icon="i-lucide-file-text" title="Read apps/v4/lib/docs.ts" />
        <TraceSources :sources="sources.slice(0, 1)" />
      </div>
    </Example>
    <Example name="Dialog" docs="trace-dialog">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2">
        <UModal
          title="Searched the web for cache keys"
          description="Three results were used in the response."
        >
          <TraceLink icon="i-lucide-globe" title="Searched the web for cache keys" />
          <template #body><TraceSources :sources="results" /></template>
        </UModal>
      </div>
    </Example>
    <Example name="Sheet" docs="trace-sheet">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2">
        <USlideover title="Explored 4 files" description="Files read while preparing the response.">
          <TraceLink icon="i-lucide-folder-search" title="Explored 4 files" />
          <template #body>
            <ul class="flex flex-col gap-2 font-mono text-xs">
              <li v-for="file in exploredFiles" :key="file">{{ file }}</li>
            </ul>
          </template>
        </USlideover>
      </div>
    </Example>
    <Example name="Group" docs="trace-group">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2">
        <UChatTool icon="i-lucide-search" text="Searched for minimumReleaseAge" />
        <UChatTool icon="i-lucide-file-text" text="Read pnpm-workspace.yaml" />
        <UChatTool icon="i-lucide-terminal" text="Ran pnpm install" />
      </div>
    </Example>
    <Example name="Sources" docs="trace-sources">
      <div class="w-full max-w-sm">
        <UChatTool default-open icon="i-lucide-globe" :text="`Used ${sources.length} sources`">
          <TraceSources :sources="sources" />
        </UChatTool>
      </div>
    </Example>
    <Example name="Chain of Thought" docs="trace-steps">
      <div class="w-full max-w-sm">
        <UChatTool default-open streaming text="Looking into the slow deploy">
          <div class="flex w-full min-w-0 flex-col gap-2">
            <UChatTool
              icon="i-lucide-search"
              text="Searched for the checkout build log"
              :ui="{ body: 'flex flex-wrap gap-1.5' }"
            >
              <UBadge color="neutral" variant="soft" label="vercel.com" />
              <UBadge color="neutral" variant="soft" label="github.com" />
            </UChatTool>
            <TraceLink
              href="#steps"
              icon="i-lucide-file-text"
              title="Read the last twelve deploys"
            />
            <UChatTool streaming icon="i-lucide-search" text="Searching for the cache key">
              <CodeBlock size="sm">cache key image optimization</CodeBlock>
            </UChatTool>
          </div>
        </UChatTool>
      </div>
    </Example>
    <Example name="Commit" docs="trace-commit"><TraceCommit /></Example>
    <Example name="Whole Turn" docs="trace-turn">
      <div class="w-full max-w-sm">
        <UChatTool
          default-open
          error
          text="Worked for 2m 4s, 1 command failed"
          :ui="{ body: 'flex flex-col gap-2' }"
        >
          <div class="flex w-full min-w-0 flex-col gap-2">
            <UChatTool icon="i-lucide-brain" text="Thought" suffix="12s">
              I should check which package managers are installed before I scaffold anything.
            </UChatTool>
            <UChatTool
              default-open
              error
              error-icon="i-lucide-terminal"
              text="Ran 2 commands, 1 failed"
            >
              <div class="flex w-full min-w-0 flex-col gap-2">
                <UChatTool icon="i-lucide-terminal" text="Ran node --version" />
                <UChatTool error error-icon="i-lucide-terminal" text="Failed to run pnpm --version">
                  <CodeBlock size="sm" failed>command not found: pnpm</CodeBlock>
                </UChatTool>
              </div>
            </UChatTool>
          </div>
          <p>Node is installed and pnpm is not. Reading the docs config.</p>
          <div class="flex w-full min-w-0 flex-col gap-2">
            <TraceLink href="#turn" icon="i-lucide-file-text" title="Read apps/v4/lib/docs.ts" />
          </div>
        </UChatTool>
      </div>
    </Example>
    <Example name="Reasoning" docs="trace-thinking"><TraceThinking /></Example>
    <Example name="Tool" docs="trace-tool-calls"><TraceToolCalls /></Example>
    <Example name="Thinking">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2">
        <UChatReasoning
          streaming
          icon="i-lucide-brain"
          text="The build log shows install and compile finish in under a minute."
        />
      </div>
    </Example>
    <Example name="Card" no-counterpart="shadcn/ui's Trace has no variant with a frame.">
      <UChatTool variant="card" default-open icon="i-lucide-terminal" text="Ran node --version">
        <p>v24.18.0</p>
      </UChatTool>
    </Example>
  </ComponentPage>
</template>
