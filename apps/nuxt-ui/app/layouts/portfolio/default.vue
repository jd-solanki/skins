<script setup lang="ts">
// @ts-nocheck
import { navLinks } from '~/templates/portfolio/utils/links'
</script>

<template>
  <div>
    <UContainer class="sm:border-x border-default pt-10">
      <PortfolioAppHeader :links="navLinks" />
      <slot />
      <PortfolioAppFooter />
    </UContainer>
  </div>
</template>
