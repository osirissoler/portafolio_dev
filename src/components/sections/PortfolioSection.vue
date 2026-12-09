<template>
  <section :id="sectionId" :aria-labelledby="sectionId + '-title'" class="portfolio-section">
    <q-separator class="portfolio-section__line" />
    <h2 :id="sectionId + '-title'" class="portfolio-section__title">{{ title }}</h2>
    <slot />
  </section>
</template>

<script setup lang="ts">
defineProps<{ sectionId: string; title: string }>();
</script>

<style scoped lang="scss">
.portfolio-section {
  min-height: 45vh;
  padding-bottom: 48px;
}

.portfolio-section__line {
  background: var(--portfolio-section-line);
}

.portfolio-section__title {
  margin: 32px 0 24px;
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  font-weight: 700;
  line-height: 1.2;
}
</style>
