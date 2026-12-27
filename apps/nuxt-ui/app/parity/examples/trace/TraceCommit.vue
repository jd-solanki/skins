<script setup lang="ts">
import CodeBlock from "./CodeBlock.vue";
import TraceLink from "./TraceLink.vue";

const files = [
  {
    path: "app/login/page.tsx",
    added: false,
    additions: 2,
    deletions: 2,
    diff: `@@ -14,7 +14,7 @@ export default async function LoginPage({
   searchParams,
 }) {
   const { next } = await searchParams
-  const redirectTo =
-    next && next.startsWith("/") ? next : "/"
+  const redirectTo = safeRedirect(next)
+
   return <LoginForm redirectTo={redirectTo} />
 }`,
  },
  {
    path: "lib/auth/redirect.ts",
    added: true,
    additions: 7,
    deletions: 0,
    diff: `@@ -0,0 +1,7 @@
+export function safeRedirect(next: string | undefined) {
+  if (!next || !next.startsWith("/") || next.startsWith("//")) {
+    return "/"
+  }
+
+  return next
+}`,
  },
];

/** Nuxt UI has no diff, so its lines are the page's own. */
function readLine(line: string) {
  if (line.startsWith("@@")) return { text: line, class: "text-muted" };
  const text = line.slice(1) || "\n";
  if (line.startsWith("+"))
    return { text, class: "bg-foreground/5 after:text-muted after:content-['+']" };
  if (line.startsWith("-")) {
    return { text, class: "bg-error/10 after:text-error after:content-['−']" };
  }
  return { text, class: "" };
}
</script>

<template>
  <div class="flex w-full max-w-sm min-w-0 flex-col gap-2">
    <UChatTool
      default-open
      icon="i-lucide-git-commit-horizontal"
      text="Committed a1b2c3: Fix the login redirect"
    >
      <div class="flex w-full min-w-0 flex-col gap-2">
        <USlideover
          v-for="file in files"
          :key="file.path"
          :title="file.path"
          :description="`${file.additions} additions, ${file.deletions} deletions`"
          :ui="{ title: 'font-mono' }"
        >
          <TraceLink
            :icon="file.added ? 'i-lucide-file-plus' : 'i-lucide-file-pen'"
            :title="`${file.added ? 'Added' : 'Edited'} ${file.path}`"
            :suffix="`+${file.additions} −${file.deletions}`"
          />
          <template #body>
            <CodeBlock>
              <span
                v-for="(line, index) in file.diff.split('\n').map(readLine)"
                :key="index"
                class="relative -mx-4 block min-h-lh px-4 after:absolute after:start-1 after:top-0 after:select-none"
                :class="line.class"
                >{{ line.text }}</span
              >
            </CodeBlock>
          </template>
        </USlideover>
      </div>
    </UChatTool>
  </div>
</template>
