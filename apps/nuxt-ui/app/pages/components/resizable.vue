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
  <ComponentPage slug="resizable">
    <Example name="Default">
      <div class="h-50 max-w-sm">
        <USplitter id="default" :items="halves" class="rounded-lg border border-default">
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
    </Example>
    <Example name="With Handle">
      <div class="h-50 max-w-sm">
        <USplitter id="with-handle" :items="quarters" class="rounded-lg border border-default">
          <template #first>
            <div class="flex size-full items-center justify-center p-6">
              <span class="font-semibold">Sidebar</span>
            </div>
          </template>
          <template #second>
            <div class="flex size-full items-center justify-center p-6">
              <span class="font-semibold">Content</span>
            </div>
          </template>
          <template #resize-handle><span /></template>
        </USplitter>
      </div>
    </Example>
    <Example name="Vertical">
      <div class="h-50 max-w-sm">
        <USplitter
          id="vertical"
          orientation="vertical"
          :items="quarters"
          class="rounded-lg border border-default"
        >
          <template #first>
            <div class="flex size-full items-center justify-center p-6">
              <span class="font-semibold">Header</span>
            </div>
          </template>
          <template #second>
            <div class="flex size-full items-center justify-center p-6">
              <span class="font-semibold">Content</span>
            </div>
          </template>
          <template #resize-handle><span /></template>
        </USplitter>
      </div>
    </Example>
    <Example name="Nested">
      <div class="h-50 max-w-sm">
        <USplitter id="nested" :items="halves" class="rounded-lg border border-default">
          <template #first>
            <div class="flex size-full items-center justify-center p-6">
              <span class="font-semibold">One</span>
            </div>
          </template>
          <template #second>
            <USplitter id="nested-inner" orientation="vertical" :items="quarters">
              <template #first>
                <div class="flex size-full items-center justify-center p-6">
                  <span class="font-semibold">Two</span>
                </div>
              </template>
              <template #second>
                <div class="flex size-full items-center justify-center p-6">
                  <span class="font-semibold">Three</span>
                </div>
              </template>
              <template #resize-handle><span /></template>
            </USplitter>
          </template>
          <template #resize-handle><span /></template>
        </USplitter>
      </div>
    </Example>
    <Example name="Disabled">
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
    </Example>
  </ComponentPage>
</template>
