<template>
  <q-page class="portfolio-home">
    <HomeSection />
    <div class="portfolio-container">
      <ExperienceHighlights />
      <FeaturedProjects />
      <PortfolioSection section-id="skills" :title="t('nav.skills')" />
      <PortfolioSection section-id="about" :title="t('nav.about')" />
      <PortfolioSection section-id="contact" :title="t('nav.contact')" />
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import ExperienceHighlights from '@/components/sections/ExperienceHighlights.vue';
import FeaturedProjects from '@/components/sections/FeaturedProjects.vue';
import HomeSection from '@/components/sections/HomeSection.vue';
import PortfolioSection from '@/components/sections/PortfolioSection.vue';

const { t } = useI18n({ useScope: 'global' });
</script>
