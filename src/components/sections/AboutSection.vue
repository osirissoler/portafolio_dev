<template>
  <section id="about" class="portfolio-content-section" aria-labelledby="about-title">
    <h2 id="about-title" class="section-heading" data-reveal><q-icon name="person_outline" /> {{ t('nav.about') }}</h2>
    <div class="row q-col-gutter-lg items-stretch">
      <div class="col-12 col-md-7">
        <div class="portfolio-panel about-panel full-height" data-reveal>
          <div class="letter-kicker">{{ t('about.letterLabel') }}</div>
          <h3>{{ t('about.heading') }}</h3>
          <p class="letter-salutation">{{ t('about.salutation') }}</p>
          <p>{{ t('about.bio') }}</p>
          <p>{{ t('about.experience') }}</p>
          <p>{{ t('about.lifecycle') }}</p>
          <p>{{ t('about.approach') }}</p>
          <p>{{ t('about.development') }}</p>
          <p>{{ t('about.closing') }}</p>
          <div class="letter-signature q-mb-lg">Osiris Soler<span>{{ t('header.role') }}</span></div>
          <div class="row items-center q-gutter-sm q-mb-lg">
            <q-chip icon="place" class="about-chip">{{ t('about.location') }}</q-chip>
            <q-chip icon="layers" class="about-chip">{{ t('about.projectCount') }}</q-chip>
          </div>
          <q-btn no-caps unelevated color="primary" icon="mail_outline" :label="t('hero.contact')" :to="'/contact'" />
        </div>
      </div>
      <div class="col-12 col-md-5">
        <div class="about-side column">
          <div v-for="(item, index) in values" :key="item.key" class="portfolio-panel value-panel row items-center no-wrap" data-reveal :style="{ '--reveal-delay': index * 70 + 'ms' }">
            <q-icon :name="item.icon" size="30px" />
            <div><strong>{{ t('about.' + item.key) }}</strong><div class="section-subtitle q-ma-none">{{ t('about.' + item.key + 'Text') }}</div></div>
          </div>
          <figure class="profile-panel" data-reveal>
            <img v-if="!profileUnavailable" :src="profileSrc" alt="Osiris Soler" class="profile-photo" @error="profileUnavailable = true" />
            <div v-else class="profile-placeholder column flex-center">
              <q-icon name="person_outline" size="72px" />
              <strong>Osiris Soler</strong>
              <span>{{ t('header.role') }}</span>
            </div>
          </figure>
        </div>
      </div>
    </div>
    <div class="portfolio-panel lifecycle-panel q-mt-md" data-reveal>
      <h3>{{ t('about.lifecycleTitle') }}</h3>
      <div class="row q-col-gutter-sm">
        <div v-for="(step, index) in stages" :key="step.key" class="col-6 col-sm-4 col-md-2">
          <div class="lifecycle-stage column items-center text-center">
            <span class="stage-number">{{ String(index + 1).padStart(2, '0') }}</span>
            <q-icon :name="step.icon" size="28px" />
            <strong>{{ t('about.stages.' + step.key) }}</strong>
          </div>
        </div>
      </div>
    </div>
    <div class="portfolio-panel domains-panel q-mt-md" data-reveal>
      <h3>{{ t('about.domainsTitle') }}</h3>
      <div class="row q-col-gutter-sm">
        <div v-for="domain in domains" :key="domain.key" class="col-6 col-sm-4 col-md">
          <div class="domain-tile column items-center text-center">
            <PortfolioVisualIcon :name="domain.key" />
            <span>{{ t('about.domains.' + domain.key) }}</span>
          </div>
        </div>
      </div>
      <p class="section-subtitle q-mt-md q-mb-none">{{ t('about.confidentiality') }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import PortfolioVisualIcon from '@/components/PortfolioVisualIcon.vue';
const { t } = useI18n({ useScope: 'global' });
const profileSrc = import.meta.env.BASE_URL + 'images/profile/photo.png';
const profileUnavailable = ref(false);
const domains = [
  { key: 'pharmacy' }, { key: 'finance' }, { key: 'water' },
  { key: 'delivery' }, { key: 'services' },
];
const stages = [
  { key: 'requirements', icon: 'fact_check' },
  { key: 'planning', icon: 'schema' },
  { key: 'design', icon: 'architecture' },
  { key: 'implementation', icon: 'code' },
  { key: 'validation', icon: 'verified' },
  { key: 'evolution', icon: 'autorenew' },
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
.about-side { gap: 8px; height: 100%; }
.profile-panel { position: relative; flex: 1 0 260px; min-height: 260px; margin: 0; background: transparent; }
.profile-photo { position: absolute; top: 0; left: 0; display: block; width: auto; height: auto; max-width: 100%; max-height: 100%; border-radius: 18px; }
.profile-placeholder { position: absolute; inset: 0; border-radius: 18px; gap: 10px; color: var(--portfolio-muted); background: linear-gradient(145deg, color-mix(in srgb, #8b5cf6 12%, var(--portfolio-glass)), var(--portfolio-glass)); }
.profile-placeholder .q-icon { color: var(--portfolio-active); }
.profile-placeholder strong { color: var(--portfolio-text); font-size: 1.15rem; }
@media (max-width: $breakpoint-sm-max) { .profile-panel { flex: none; aspect-ratio: 4 / 3; max-height: 420px; } }
.value-panel { padding: 18px; gap: 16px; }
.value-panel .q-icon { color: var(--portfolio-active); flex-shrink: 0; }
.about-chip { background: var(--portfolio-glass); color: var(--portfolio-text); }
.domains-panel { padding: clamp(16px, 3vw, 28px); }
.domains-panel h3 { margin: 0 0 16px; font-size: 1.15rem; font-weight: 700; line-height: 1.3; }
.domain-tile { gap: 10px; padding: 16px 8px; min-height: 95px; border-radius: 12px; background: var(--portfolio-glass); font-weight: 600; }
.domain-tile .q-icon { color: var(--portfolio-active); }

.letter-kicker { text-transform: uppercase; letter-spacing: .16em; font-size: .72rem; font-weight: 700; color: var(--portfolio-active); margin-bottom: 12px; }
.about-panel { background: linear-gradient(145deg, color-mix(in srgb, #8b5cf6 9%, var(--portfolio-glass)), var(--portfolio-glass)); }
.letter-salutation { font-weight: 600; }
.letter-signature { font-size: 1.4rem; font-weight: 800; color: var(--portfolio-active); }
.letter-signature span { display: block; font-size: .85rem; font-weight: 500; color: var(--portfolio-muted); }
.lifecycle-panel { padding: clamp(16px, 3vw, 28px); }
.lifecycle-panel h3 { margin: 0 0 16px; font-size: 1.15rem; line-height: 1.3; font-weight: 700; }
.lifecycle-stage { position: relative; padding: 20px 8px 14px; min-height: 112px; gap: 10px; background: var(--portfolio-glass); border-radius: 12px; }
.lifecycle-stage .q-icon { color: var(--portfolio-active); }
.stage-number { font-size: .7rem; font-weight: 700; color: var(--portfolio-muted); }
.domain-tile { min-height: 120px; transition: transform 120ms ease-out; }
@media (hover: hover) and (pointer: fine) { .domain-tile:hover { transform: translateY(-3px) scale(1.025); } }
@media (prefers-reduced-motion: reduce) { .domain-tile { transition: none; } .domain-tile:hover { transform: none; } }
</style>
