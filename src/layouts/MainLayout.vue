<template>
  <q-layout view="hHh lpR fFf" class="portfolio-layout">
    <PortfolioHeader />

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import PortfolioHeader from '@/components/PortfolioHeader.vue';
</script>
