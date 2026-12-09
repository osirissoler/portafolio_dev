<template>
  <q-page class="portfolio-home">
    <div ref="pageRoot">
      <HomeSection />
      <div class="portfolio-container">
        <div data-reveal><ExperienceHighlights /></div>
        <FeaturedProjects />
        <FeaturedProjects mobile />
        <TechnologySection />
        <AboutSection />
        <ContactSection />
      </div>
    </div>
    <ScrollProgress />
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import HomeSection from '@/components/sections/HomeSection.vue';
import ExperienceHighlights from '@/components/sections/ExperienceHighlights.vue';
import FeaturedProjects from '@/components/sections/FeaturedProjects.vue';
import TechnologySection from '@/components/sections/TechnologySection.vue';
import AboutSection from '@/components/sections/AboutSection.vue';
import ContactSection from '@/components/sections/ContactSection.vue';
import ScrollProgress from '@/components/ScrollProgress.vue';
import { useScrollReveal } from '@/composables/useScrollReveal';

const pageRoot = ref<HTMLElement | null>(null);
useScrollReveal(pageRoot);
</script>
