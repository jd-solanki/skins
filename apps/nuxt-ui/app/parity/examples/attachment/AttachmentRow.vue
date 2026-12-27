<!-- Nuxt UI has no component for a row of attachments, so its scroll area holds them. -->
<template>
  <UScrollArea
    orientation="horizontal"
    :shadow="{ size: 40 }"
    class="snap-x snap-mandatory scroll-px-1 overscroll-x-contain [scrollbar-width:none]"
    :ui="{ viewport: 'gap-3 py-1' }"
  >
    <slot />
  </UScrollArea>
</template>
