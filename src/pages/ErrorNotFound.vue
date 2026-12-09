<template>
  <main class="fullscreen flex flex-center text-center q-pa-md">
    <div>
      <h1 class="text-h2 q-mb-md">404</h1>
      <p>{{ t('notFound.message') }}</p>
      <q-btn color="primary" unelevated no-caps to="/" :label="t('notFound.home')" />
    </div>
  </main>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const { t } = useI18n({ useScope: 'global' });
</script>
