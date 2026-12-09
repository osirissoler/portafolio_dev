<template>
  <div class="row items-center no-wrap portfolio-preferences">
    <q-btn-toggle
      v-model="locale"
      unelevated
      no-caps
      color="transparent"
      :text-color="$q.dark.isActive ? 'white' : 'dark'"
      toggle-color="primary"
      toggle-text-color="white"
      :aria-label="t('header.language')"
      :options="languageOptions"
      class="portfolio-language"
      :class="{ 'gt-xs': compact }"
    />
    <q-btn
      flat
      round
      dense
      class="portfolio-theme-button"
      :icon="$q.dark.isActive ? 'light_mode' : 'dark_mode'"
      :aria-label="t($q.dark.isActive ? 'header.lightMode' : 'header.darkMode')"
      @click="$q.dark.toggle()"
    />
  </div>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar';
import { useI18n } from 'vue-i18n';

defineProps<{ compact?: boolean }>();

const $q = useQuasar();
const { t, locale } = useI18n({ useScope: 'global' });
const languageOptions = [
  { label: 'EN', value: 'en-US' },
  { label: 'ES', value: 'es' },
];
</script>

<style scoped lang="scss">
.portfolio-preferences {
  gap: 8px;
}

.portfolio-language {
  border: 1px solid var(--portfolio-border);
  border-radius: 10px;
  overflow: hidden;
}

.portfolio-theme-button {
  min-width: 44px;
  min-height: 44px;
}
</style>
