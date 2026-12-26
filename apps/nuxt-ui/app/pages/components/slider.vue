<template>
  <ComponentPage slug="slider">
    <Example name="Default">
      <div class="w-full max-w-xs">
        <USlider :default-value="[75]" />
      </div>
    </Example>
    <Example name="Range">
      <div class="w-full max-w-xs">
        <USlider :default-value="[25, 50]" />
      </div>
    </Example>
    <Example name="Multiple">
      <div class="w-full max-w-xs">
        <USlider :default-value="[10, 20, 70]" />
      </div>
    </Example>
    <Example name="Minimum and Maximum">
      <div class="flex w-full max-w-xs flex-col gap-6">
        <USlider :default-value="[0]" />
        <USlider :default-value="[100]" />
      </div>
    </Example>
    <Example name="Vertical">
      <div class="flex h-40 w-full max-w-xs justify-center gap-6">
        <USlider :default-value="[50]" orientation="vertical" />
        <USlider :default-value="[25, 75]" orientation="vertical" />
      </div>
    </Example>
    <Example name="Disabled">
      <div class="w-full max-w-xs">
        <USlider :default-value="[50]" disabled />
      </div>
    </Example>
  </ComponentPage>
</template>
