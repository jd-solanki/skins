<script setup lang="ts">
// @ts-nocheck
import { queryCollection } from '~/templates/portfolio/content'
const { data: page } = await useAsyncData('index', () => {
  return queryCollection('index').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

useSeoMeta({
  title: page.value?.seo.title || page.value?.title,
  ogTitle: page.value?.seo.title || page.value?.title,
  description: page.value?.seo.description || page.value?.description,
  ogDescription: page.value?.seo.description || page.value?.description,
})
</script>

<template>
  <UPage v-if="page">
    <PortfolioLandingHero :page />
    <UPageSection
      :ui="{
        container: 'pt-0! lg:grid lg:grid-cols-2 lg:gap-8'
      }"
    >
      <PortfolioLandingAbout :page />
      <PortfolioLandingWorkExperience :page />
    </UPageSection>
    <PortfolioLandingBlog :page />
    <PortfolioLandingTestimonials :page />
    <PortfolioLandingFAQ :page />
  </UPage>
</template>
