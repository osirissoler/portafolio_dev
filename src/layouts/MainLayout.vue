<template>
  <q-layout view="hHh lpR fFf" class="portfolio-layout">
    <BackgroundParticles />
    <PortfolioHeader :menu-open="menuOpen" @toggle-menu="menuOpen = !menuOpen" />
    <PortfolioMobileMenu v-model="menuOpen" />

    <q-page-container>
      <router-view />
    </q-page-container>
    <ProjectInvite :suppressed="menuOpen" />
    <WhatsAppButton />
  </q-layout>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar';
import { ref, watch } from 'vue';
import BackgroundParticles from '@/components/BackgroundParticles.vue';
import ProjectInvite from '@/components/ProjectInvite.vue';
import WhatsAppButton from '@/components/WhatsAppButton.vue';
import PortfolioHeader from '@/components/PortfolioHeader.vue';
import PortfolioMobileMenu from '@/components/PortfolioMobileMenu.vue';

const $q = useQuasar();
const menuOpen = ref(false);

watch(
  () => $q.screen.lt.md,
  (mobile) => {
    if (!mobile) menuOpen.value = false;
  },
);
</script>
