<template>
  <q-drawer
    v-model="open"
    side="right"
    behavior="mobile"
    overlay
    bordered
    :width="Math.min(320, $q.screen.width || 320)"
  >
    <div class="portfolio-drawer-panel column" @keydown.esc="open = false">
      <div class="row items-center justify-between q-pa-md">
        <div class="text-subtitle1 text-weight-bold">{{ t('header.menu') }}</div>
        <q-btn
          flat
          round
          icon="close"
          :aria-label="t('header.closeMenu')"
          @click="open = false"
        />
      </div>

      <q-separator />

      <nav id="portfolio-mobile-navigation" :aria-label="t('header.navigation')">
        <q-list padding class="q-px-md">
          <q-item
            v-for="item in navigationLinks"
            :key="item.id"
            clickable
            :to="item.id === 'home' ? '/' : '/' + item.id"
            :active="activeSection === item.id"
            active-class="portfolio-drawer-link--active"
            :aria-current="activeSection === item.id ? 'location' : undefined"
            class="portfolio-drawer-link"
            @click="open = false"
          >
            <q-item-section avatar><q-icon :name="item.icon" /></q-item-section>
            <q-item-section>{{ t(item.key) }}</q-item-section>
          </q-item>
        </q-list>
      </nav>

      <q-space />
      <q-separator />

      <div class="row items-center justify-between q-pa-md q-gutter-sm">
        <span class="text-caption">{{ t('header.preferences') }}</span>
        <PortfolioPreferences />
      </div>
    </div>
  </q-drawer>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useQuasar } from 'quasar';
import { useI18n } from 'vue-i18n';
import PortfolioPreferences from '@/components/PortfolioPreferences.vue';
import { navigationLinks } from '@/constants/navigation';

const open = defineModel<boolean>({ required: true });
const $q = useQuasar();
const { t } = useI18n({ useScope: 'global' });
const route = useRoute();
const activeSection = computed(() => route.path.replace(/^\/+|\/+$/g, '') || 'home');
</script>

<style scoped lang="scss">
.portfolio-drawer-panel {
  min-height: 100%;
  background-color: var(--portfolio-header);
  color: var(--portfolio-text);
}

.portfolio-drawer-link {
  margin: 4px 0;
  border-radius: 10px;
  min-height: 48px;
}

.portfolio-drawer-link--active {
  background-color: var(--portfolio-active-bg);
  color: var(--portfolio-active);
}
</style>
