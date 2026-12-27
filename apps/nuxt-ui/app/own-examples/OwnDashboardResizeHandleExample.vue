<template>
  <UDashboardGroup>
    <UDashboardPanel id="own-resizable" resizable :default-size="40">
      <template #resize-handle="{ onMouseDown, onTouchStart, onDoubleClick }">
        <UDashboardResizeHandle
          class="after:absolute after:inset-y-0 after:right-0 after:w-px hover:after:bg-(--ui-border-accented) after:transition"
          @mousedown="onMouseDown"
          @touchstart="onTouchStart"
          @dblclick="onDoubleClick"
        />
      </template>
      <template #body>Drag the edge of this panel.</template>
    </UDashboardPanel>
    <UDashboardPanel>
      <template #body><Placeholder class="h-full" /></template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
