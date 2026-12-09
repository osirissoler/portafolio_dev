<template>
  <section id="about" class="portfolio-content-section" aria-labelledby="about-title">
    <h2 id="about-title" class="section-heading" data-reveal><q-icon name="person_outline" /> {{ t('nav.about') }}</h2>
    <div class="row q-col-gutter-lg items-stretch">
      <div class="col-12 col-md-7">
        <div class="portfolio-panel about-panel full-height" data-reveal>
          <h3>{{ t('about.heading') }}</h3>
          <p>{{ t('about.bio') }}</p>
          <p>{{ t('about.experience') }}</p>
          <p>{{ t('about.approach') }}</p>
          <p>{{ t('about.development') }}</p>
          <div class="row items-center q-gutter-sm q-mb-lg">
            <q-chip icon="place" class="about-chip">{{ t('about.location') }}</q-chip>
            <q-chip icon="layers" class="about-chip">{{ t('about.projectCount') }}</q-chip>
          </div>
          <q-btn no-caps unelevated color="primary" icon="mail_outline" :label="t('hero.contact')" :to="{ name: 'home', hash: '#contact' }" />
        </div>
      </div>
      <div class="col-12 col-md-5">
        <div class="column q-gutter-sm">
          <div v-for="(item, index) in values" :key="item.key" class="portfolio-panel value-panel row items-center no-wrap" data-reveal :style="{ '--reveal-delay': index * 70 + 'ms' }">
            <q-icon :name="item.icon" size="30px" />
            <div><strong>{{ t('about.' + item.key) }}</strong><div class="section-subtitle q-ma-none">{{ t('about.' + item.key + 'Text') }}</div></div>
          </div>
        </div>
      </div>
    </div>
    <div class="portfolio-panel domains-panel q-mt-md" data-reveal>
      <h3>{{ t('about.domainsTitle') }}</h3>
      <div class="row q-col-gutter-sm">
        <div v-for="domain in domains" :key="domain.key" class="col-6 col-sm-4 col-md">
          <div class="domain-tile column items-center text-center">
            <q-icon :name="domain.icon" size="30px" />
            <span>{{ t('about.domains.' + domain.key) }}</span>
          </div>
        </div>
      </div>
      <p class="section-subtitle q-mt-md q-mb-none">{{ t('about.confidentiality') }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
const { t } = useI18n({ useScope: 'global' });
const domains = [
  { key: 'pharmacy', icon: 'local_pharmacy' },
  { key: 'finance', icon: 'payments' },
  { key: 'water', icon: 'water_drop' },
  { key: 'delivery', icon: 'local_shipping' },
  { key: 'services', icon: 'handyman' },
];
const values = [
  { key: 'business', icon: 'business_center' },
  { key: 'quality', icon: 'architecture' },
  { key: 'growth', icon: 'trending_up' },
  { key: 'collaboration', icon: 'groups' },
];
</script>

<style scoped lang="scss">
.about-panel { padding: clamp(20px, 3vw, 36px); }
.about-panel h3 { margin: 0 0 14px; font-size: clamp(1.3rem, 2vw, 1.8rem); line-height: 1.25; font-weight: 700; }
.about-panel p { font-size: 1rem; line-height: 1.7; color: var(--portfolio-text); }
.value-panel { padding: 18px; gap: 16px; }
.value-panel .q-icon { color: var(--portfolio-active); flex-shrink: 0; }
.about-chip { background: var(--portfolio-glass); color: var(--portfolio-text); }
.domains-panel { padding: clamp(16px, 3vw, 28px); }
.domains-panel h3 { margin: 0 0 16px; font-size: 1.15rem; font-weight: 700; line-height: 1.3; }
.domain-tile { gap: 10px; padding: 16px 8px; min-height: 95px; border-radius: 12px; background: var(--portfolio-glass); font-weight: 600; }
.domain-tile .q-icon { color: var(--portfolio-active); }
</style>
