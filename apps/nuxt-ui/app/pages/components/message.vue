<script setup lang="ts">
import type { UIMessage } from "ai";

function message(text: string, role: UIMessage["role"] = "assistant") {
  return { id: text, role, parts: [{ type: "text" as const, text }] };
}

const feedback = [
  { icon: "i-lucide-copy", label: "Copy", size: "md" as const },
  { icon: "i-lucide-thumbs-up", label: "Like", size: "md" as const },
  { icon: "i-lucide-thumbs-down", label: "Dislike", size: "md" as const },
];
const copy = feedback.slice(0, 1);
const retry = [{ icon: "i-lucide-refresh-ccw", label: "Retry", size: "xs" as const }];
</script>

<template>
  <ComponentPage slug="message">
    <Example name="Avatar">
      <div class="flex w-full max-w-sm flex-col gap-6">
        <UChatMessage
          v-bind="
            message('The build failed during dependency installation, so nothing was deployed.')
          "
          variant="soft"
          :avatar="{ text: 'R' }"
        />
        <UChatMessage
          v-bind="message('Can you share the exact error?', 'user')"
          color="primary"
          variant="solid"
          side="right"
          :avatar="{ text: 'ME' }"
        />
      </div>
    </Example>
    <Example name="Group">
      <div class="flex w-full max-w-sm flex-col gap-2">
        <UChatMessage v-bind="message('I checked the registry addresses.')" variant="soft">
          <!-- Keeps the place of the avatar. -->
          <template #leading />
        </UChatMessage>
        <UChatMessage
          v-bind="message('The component and example JSON now live under the UI registry.')"
          variant="soft"
          :avatar="{ text: 'CN' }"
        />
      </div>
    </Example>
    <Example name="Header and Footer">
      <div class="flex w-full max-w-sm flex-col gap-8">
        <UChatMessage v-bind="message('I already checked the logs.')" variant="soft">
          <template #header>Olivia</template>
        </UChatMessage>
        <UChatMessage
          v-bind="message('Send the report to the team.', 'user')"
          color="primary"
          variant="solid"
          side="right"
        >
          <template #header>You</template>
          <template #actions>Read yesterday</template>
        </UChatMessage>
      </div>
    </Example>
    <Example name="Header and Footer with Avatar">
      <div class="flex w-full max-w-sm flex-col gap-8">
        <UChatMessage
          v-bind="message('I already checked the logs.')"
          variant="soft"
          :avatar="{ text: 'O' }"
        >
          <template #header>Olivia</template>
        </UChatMessage>
        <UChatMessage
          v-bind="message('Send the report to the team.', 'user')"
          color="primary"
          variant="solid"
          side="right"
          :avatar="{ text: 'ME' }"
        >
          <template #header>You</template>
          <template #actions>Delivered</template>
        </UChatMessage>
      </div>
    </Example>
    <Example name="Actions">
      <div class="flex w-full max-w-sm flex-col gap-8">
        <UChatMessage
          v-bind="message('The install failure is coming from the workspace package.')"
          variant="soft"
          :actions="feedback"
        />
        <UChatMessage
          v-bind="message('Okay drop me a link. Taking a look...', 'user')"
          color="primary"
          variant="solid"
          side="right"
          :actions="retry"
        />
      </div>
    </Example>
    <Example name="Unframed">
      <div class="w-full max-w-sm">
        <UChatMessage
          v-bind="
            message(
              'Image optimization is the bottleneck. Key its cache on the lockfile and the image directory instead of the commit hash.',
            )
          "
          :actions="copy"
        >
          <template #header>Assistant</template>
        </UChatMessage>
      </div>
    </Example>
  </ComponentPage>
</template>
