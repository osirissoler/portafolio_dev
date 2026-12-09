<template>
  <q-header class="portfolio-header">
    <q-toolbar class="portfolio-toolbar row items-center no-wrap">
      <div class="col col-md-3 portfolio-brand-column">
        <router-link :to="{ name: 'home', hash: '#home' }" class="portfolio-brand row items-center no-wrap">
          <img src="/portfolio-logo.svg" alt="" width="44" height="44" />
          <div class="portfolio-brand__copy">
            <div class="portfolio-brand__name">Osiris Soler</div>
            <div class="portfolio-brand__role">{{ t('header.role') }}</div>
          </div>
        </router-link>
      </div>

      <nav
        class="col-md-6 gt-sm row items-center justify-center no-wrap portfolio-nav"
        :aria-label="t('header.navigation')"
      >
        <q-btn
          v-for="item in navigationLinks"
          :key="item.id"
          flat
          no-caps
          :to="{ name: 'home', hash: '#' + item.id }"
          :class="{ 'portfolio-nav__active': activeSection === item.id }"
          :aria-current="activeSection === item.id ? 'location' : undefined"
          :label="t(item.key)"
        />
      </nav>

      <div class="col-auto col-md-3 row items-center justify-end no-wrap portfolio-actions">
        <PortfolioPreferences compact />
        <q-btn
          flat
          round
          dense
          class="lt-md portfolio-menu-button"
          :icon="menuOpen ? 'close' : 'menu'"
          :aria-label="t(menuOpen ? 'header.closeMenu' : 'header.openMenu')"
          :aria-expanded="menuOpen"
          aria-controls="portfolio-mobile-navigation"
          @click="emit('toggle-menu')"
        />
      </div>
    </q-toolbar>
  </q-header>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import PortfolioPreferences from '@/components/PortfolioPreferences.vue';
import { navigationLinks } from '@/constants/navigation';

defineProps<{ menuOpen: boolean }>();
const emit = defineEmits<{ 'toggle-menu': [] }>();
const { t } = useI18n({ useScope: 'global' });
const route = useRoute();
const activeSection = computed(() => route.hash.slice(1) || 'home');
</script>

<style scoped lang="scss">
.portfolio-header {
  background: var(--portfolio-header-glass);
  color: var(--portfolio-text);
}

.portfolio-toolbar {
  max-width: 1440px;
  min-height: 76px;
  margin: 0 auto;
  padding: 0 32px;
}

.portfolio-brand-column,
.portfolio-brand__copy {
  min-width: 0;
}

.portfolio-brand {
  width: fit-content;
  max-width: 100%;
  gap: 12px;
  color: inherit;
  text-decoration: none;
}

.portfolio-brand img {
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

.portfolio-brand__name,
.portfolio-brand__role {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.portfolio-nav {
  gap: 2px;
}

.portfolio-nav__active {
  color: var(--portfolio-active);
  background: var(--portfolio-active-bg);
  border-radius: 10px;
}

.portfolio-actions {
  gap: 10px;
}

.portfolio-menu-button {
  min-width: 44px;
  min-height: 44px;
}

@media (max-width: $breakpoint-sm-max) {
  .portfolio-toolbar {
    min-height: 68px;
    padding: 0 20px;
  }
}

@media (max-width: $breakpoint-xs-max) {
  .portfolio-toolbar {
    min-height: 64px;
    padding: 0 12px;
  }

  .portfolio-brand {
    gap: 8px;
  }

  .portfolio-brand img {
    width: 36px;
    height: 36px;
  }

  .portfolio-brand__name {
    font-size: 16px;
  }

  .portfolio-brand__role {
    font-size: 11px;
  }

  .portfolio-actions {
    gap: 4px;
  }
}
</style>
