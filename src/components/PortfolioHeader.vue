<template>
  <q-header class="portfolio-header">
    <q-toolbar class="portfolio-toolbar">
      <router-link to="/" class="portfolio-brand">
        <img src="/portfolio-logo.svg" alt="" width="44" height="44" />
        <div>
          <div class="portfolio-brand__name">Osiris Soler</div>
          <div class="portfolio-brand__role">{{ t('header.role') }}</div>
        </div>
      </router-link>

      <nav class="portfolio-nav" :aria-label="t('header.navigation')">
        <q-btn flat no-caps to="/" exact class="portfolio-nav__home" :label="t('nav.home')" />
        <q-btn v-for="item in pendingLinks" :key="item" flat no-caps disable :label="t(item)" />
      </nav>

      <div class="portfolio-actions">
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
        />
        <q-btn
          flat
          round
          dense
          :icon="$q.dark.isActive ? 'light_mode' : 'dark_mode'"
          :aria-label="t($q.dark.isActive ? 'header.lightMode' : 'header.darkMode')"
          @click="$q.dark.toggle()"
        />
      </div>
    </q-toolbar>
  </q-header>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar';
import { useI18n } from 'vue-i18n';

const $q = useQuasar();
const { t, locale } = useI18n({ useScope: 'global' });

const pendingLinks = ['nav.projects', 'nav.skills', 'nav.about', 'nav.contact'];
const languageOptions = [
  { label: 'EN', value: 'en-US' },
  { label: 'ES', value: 'es' },
];
</script>

<style scoped lang="scss">
.portfolio-header {
  background: var(--portfolio-header);
  color: var(--portfolio-text);
  border-bottom: 1px solid var(--portfolio-border);
}

.portfolio-toolbar {
  max-width: 1440px;
  min-height: 76px;
  margin: 0 auto;
  padding: 0 32px;
  gap: 24px;
}

.portfolio-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  color: inherit;
  text-decoration: none;
  flex-shrink: 0;
}

.portfolio-brand__name {
  font-size: 18px;
  font-weight: 700;
  line-height: 1.25;
}

.portfolio-brand__role {
  color: var(--portfolio-muted);
  font-size: 12px;
}

.portfolio-nav {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
}

.portfolio-nav__home {
  color: var(--portfolio-active);
  background: var(--portfolio-active-bg);
  border-radius: 10px;
}

.portfolio-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: auto;
}

.portfolio-language {
  border: 1px solid var(--portfolio-border);
  border-radius: 10px;
  overflow: hidden;
}

@media (max-width: 850px) {
  .portfolio-nav {
    display: none;
  }

  .portfolio-toolbar {
    padding: 0 16px;
    gap: 12px;
  }
}

@media (max-width: 380px) {
  .portfolio-toolbar {
    padding: 0 10px;
    gap: 8px;
  }

  .portfolio-brand {
    gap: 6px;
  }

  .portfolio-brand img {
    width: 34px;
    height: 34px;
  }

  .portfolio-brand__name {
    font-size: 15px;
  }

  .portfolio-brand__role {
    font-size: 10px;
  }

  .portfolio-actions {
    gap: 4px;
  }
}
</style>
