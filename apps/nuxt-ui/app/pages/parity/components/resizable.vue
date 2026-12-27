<script setup lang="ts">
const halves = [
  { slot: "first" as const, defaultSize: 50 },
  { slot: "second" as const, defaultSize: 50 },
];
const quarters = [
  { slot: "first" as const, defaultSize: 25 },
  { slot: "second" as const, defaultSize: 75 },
];
</script>

<template>
  <ParityPage slug="resizable">
    <ParityExample name="Demo" docs="resizable-demo">
      <USplitter id="demo" :items="halves" class="max-w-sm rounded-lg border">
        <template #first
          ><div class="flex h-[200px] w-full items-center justify-center p-6">
            <span class="font-semibold">One</span>
          </div></template
        >
        <template #second>
          <USplitter id="demo-inner" orientation="vertical" :items="quarters">
            <template #first
              ><div class="flex h-full w-full items-center justify-center p-6">
                <span class="font-semibold">Two</span>
              </div></template
            >
            <template #second
              ><div class="flex h-full w-full items-center justify-center p-6">
                <span class="font-semibold">Three</span>
              </div></template
            >
            <template #resize-handle><span /></template>
          </USplitter>
        </template>
        <template #resize-handle><span /></template>
      </USplitter>
    </ParityExample>
    <ParityExample name="Vertical" docs="resizable-vertical">
      <USplitter
        id="vertical"
        orientation="vertical"
        :items="quarters"
        class="min-h-[200px] max-w-sm rounded-lg border"
      >
        <template #first
          ><div class="flex h-full w-full items-center justify-center p-6">
            <span class="font-semibold">Header</span>
          </div></template
        >
        <template #second
          ><div class="flex h-full w-full items-center justify-center p-6">
            <span class="font-semibold">Content</span>
          </div></template
        >
      </USplitter>
    </ParityExample>
    <ParityExample name="Handle" docs="resizable-handle">
      <USplitter id="handle" :items="quarters" class="min-h-[200px] max-w-sm rounded-lg border">
        <template #first
          ><div class="flex h-full w-full items-center justify-center p-6">
            <span class="font-semibold">Sidebar</span>
          </div></template
        >
        <template #second
          ><div class="flex h-full w-full items-center justify-center p-6">
            <span class="font-semibold">Content</span>
          </div></template
        >
        <template #resize-handle><span /></template>
      </USplitter>
    </ParityExample>
    <ParityExample name="Without Handle">
      <div class="h-50 max-w-sm">
        <USplitter id="without-handle" :items="halves" class="rounded-lg border border-default">
          <template #first>
            <div class="flex size-full items-center justify-center p-6">
              <span class="font-semibold">One</span>
            </div>
          </template>
          <template #second>
            <div class="flex size-full items-center justify-center p-6">
              <span class="font-semibold">Two</span>
            </div>
          </template>
        </USplitter>
      </div>
    </ParityExample>
    <ParityExample name="Disabled">
      <div class="h-50 max-w-sm">
        <USplitter id="disabled" disabled :items="halves" class="rounded-lg border border-default">
          <template #first>
            <div class="flex size-full items-center justify-center p-6">
              <span class="font-semibold">One</span>
            </div>
          </template>
          <template #second>
            <div class="flex size-full items-center justify-center p-6">
              <span class="font-semibold">Two</span>
            </div>
          </template>
          <template #resize-handle><span /></template>
        </USplitter>
      </div>
    </ParityExample>
  </ParityPage>
</template>
