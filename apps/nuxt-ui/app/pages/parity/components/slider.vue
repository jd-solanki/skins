<script setup lang="ts">
const temperature = ref([0.3, 0.7]);
</script>

<template>
  <ParityPage slug="slider">
    <ParityExample name="Demo" docs="slider-demo">
      <USlider :default-value="[75]" :max="100" :step="1" class="mx-auto w-full max-w-xs" />
    </ParityExample>
    <ParityExample name="Range" docs="slider-range">
      <USlider :default-value="[25, 50]" :max="100" :step="5" class="mx-auto w-full max-w-xs" />
    </ParityExample>
    <ParityExample name="Multiple Thumbs" docs="slider-multiple">
      <USlider
        :default-value="[10, 20, 70]"
        :max="100"
        :step="10"
        class="mx-auto w-full max-w-xs"
      />
    </ParityExample>
    <ParityExample name="Vertical" docs="slider-vertical">
      <div class="mx-auto flex w-full max-w-xs items-center justify-center gap-6">
        <USlider :default-value="[50]" :max="100" :step="1" orientation="vertical" class="h-40" />
        <USlider :default-value="[25]" :max="100" :step="1" orientation="vertical" class="h-40" />
      </div>
    </ParityExample>
    <ParityExample name="Controlled" docs="slider-controlled">
      <div class="mx-auto w-full max-w-xs">
        <UFormField label="Temperature" :hint="temperature.join(', ')">
          <USlider v-model="temperature" :min="0" :max="1" :step="0.1" />
        </UFormField>
      </div>
    </ParityExample>
    <ParityExample name="Disabled" docs="slider-disabled">
      <USlider
        :default-value="[50]"
        :max="100"
        :step="1"
        disabled
        class="mx-auto w-full max-w-xs"
      />
    </ParityExample>
    <ParityExample name="Minimum and Maximum">
      <div class="flex w-full max-w-xs flex-col gap-6">
        <USlider :default-value="[0]" />
        <USlider :default-value="[100]" />
      </div>
    </ParityExample>
    <ParityExample name="Vertical Range">
      <div class="flex h-40 w-full max-w-xs justify-center">
        <USlider :default-value="[25, 75]" orientation="vertical" />
      </div>
    </ParityExample>
  </ParityPage>
</template>
