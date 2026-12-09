<template>
  <q-page class="portfolio-home">
    <div class="portfolio-container">
      <HomeSection />
      <PortfolioSection section-id="projects" :title="t('nav.projects')" />
      <PortfolioSection section-id="skills" :title="t('nav.skills')" />
      <PortfolioSection section-id="about" :title="t('nav.about')" />
      <PortfolioSection section-id="contact" :title="t('nav.contact')" />
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import HomeSection from '@/components/sections/HomeSection.vue';
import PortfolioSection from '@/components/sections/PortfolioSection.vue';

const { t } = useI18n({ useScope: 'global' });
</script>
