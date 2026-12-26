<script setup lang="ts">
// The body keeps white space, so its text cannot be wrapped in the template.
const versions = "Node 24 and npm 11 are installed. The package manager pnpm is not installed yet.";
</script>

<template>
  <ComponentPage slug="trace">
    <Example name="Status">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2 text-sm">
        <UChatTool icon="i-lucide-circle-check" text="Ran pnpm install" />
        <UChatTool error error-icon="i-lucide-circle-alert" text="Failed to run pnpm lint" />
        <UChatTool loading streaming text="Running pnpm build" />
      </div>
    </Example>
    <Example name="Description">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2 text-sm">
        <UChatTool icon="i-lucide-terminal" text="Ran pnpm test" suffix="14s" />
        <UChatTool icon="i-lucide-search" text="Searched for useChat" suffix="8 results" />
      </div>
    </Example>
    <Example name="Long Title">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2 text-sm">
        <UChatTool
          icon="i-lucide-file-pen"
          text="Edited components/settings/notification-preferences-form.tsx"
        />
        <UChatTool
          icon="i-lucide-file-pen"
          text="Edited components/settings/notification-preferences-form.tsx"
          suffix="+48 -12"
        />
      </div>
    </Example>
    <Example name="Collapsible">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2 text-sm">
        <UChatTool icon="i-lucide-terminal" text="Ran node --version"><p>v24.18.0</p></UChatTool>
        <UChatTool error error-icon="i-lucide-circle-alert" text="Failed to run pnpm --version">
          <p>command not found: pnpm</p>
        </UChatTool>
        <UChatTool loading streaming text="Running npm --version"><p>npm --version</p></UChatTool>
      </div>
    </Example>
    <Example name="Open">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2 text-sm">
        <UChatTool default-open icon="i-lucide-terminal" text="Ran 2 commands" suffix="3s">
          <p>{{ versions }}</p>
        </UChatTool>
        <UChatTool icon="i-lucide-file-text" text="Read pnpm-workspace.yaml" />
      </div>
    </Example>
    <Example name="Nested">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2 text-sm">
        <UChatTool default-open text="Looked into the slow deploy">
          <div class="flex w-full min-w-0 flex-col gap-2">
            <UChatTool icon="i-lucide-search" text="Searched for the build log" />
            <UChatTool default-open icon="i-lucide-terminal" text="Ran vercel inspect">
              <p>Image optimization takes almost four minutes.</p>
            </UChatTool>
          </div>
        </UChatTool>
      </div>
    </Example>
    <Example name="Reasoning">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2 text-sm">
        <UChatReasoning
          icon="i-lucide-brain"
          :duration="12"
          text="I should check which package managers are installed before I scaffold anything."
        />
      </div>
    </Example>
    <Example name="Thinking">
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-2 text-sm">
        <UChatReasoning
          streaming
          icon="i-lucide-brain"
          text="The build log shows install and compile finish in under a minute."
        />
      </div>
    </Example>
    <Example
      name="Pending"
      no-counterpart="Nuxt UI's ChatTool has no look for a step that has not started."
    />
    <Example
      name="Link"
      no-counterpart="Nuxt UI's ChatTool only opens its own content. It cannot be a link, or the trigger of a dialog."
    />
    <Example name="Card" no-counterpart="shadcn/ui's Trace has no variant with a frame.">
      <UChatTool variant="card" default-open icon="i-lucide-terminal" text="Ran node --version">
        <p>v24.18.0</p>
      </UChatTool>
    </Example>
  </ComponentPage>
</template>
