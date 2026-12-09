<template>
  <section id="contact" class="portfolio-content-section" aria-labelledby="contact-title">
    <div class="portfolio-panel contact-panel row items-center q-col-gutter-lg">
      <div class="col-12 col-md-7" data-reveal>
        <h2 id="contact-title" class="section-heading"><q-icon name="alternate_email" /> {{ t('contact.heading') }}</h2>
        <p class="section-subtitle">{{ t('contact.description') }}</p>
        <div class="row q-col-gutter-sm">
          <div class="col-12 col-sm-4">
            <a class="contact-link column items-center justify-center" href="https://github.com/osirissoler" target="_blank" rel="noopener noreferrer">
              <PortfolioVisualIcon name="github" /><strong>GitHub</strong>
              <span class="contact-link__hint">@osirissoler</span>
            </a>
          </div>
          <div class="col-12 col-sm-4">
            <div class="contact-link column items-center justify-center" aria-disabled="true">
              <PortfolioVisualIcon name="email" /><strong>{{ t('contact.email') }}</strong>
              <span class="contact-link__hint">{{ t('contact.soon') }}</span>
            </div>
          </div>
          <div class="col-12 col-sm-4">
            <div class="contact-link column items-center justify-center" aria-disabled="true">
              <PortfolioVisualIcon name="cv" /><strong>{{ t('contact.cv') }}</strong>
              <span class="contact-link__hint">{{ t('contact.soon') }}</span>
            </div>
          </div>
        </div>
        <p class="section-subtitle q-mt-md">{{ t('contact.pending') }}</p>
      </div>
      <div class="col-12 col-md-5" data-reveal>
        <div class="contact-orbit flex flex-center" aria-hidden="true">
          <div class="orbit-ring orbit-ring--outer" />
          <div class="orbit-ring orbit-ring--inner" />
          <q-icon name="forum" size="64px" />
        </div>
      </div>
    </div>
    <footer class="row items-center justify-between q-py-lg q-gutter-sm footer">
      <span>© {{ year }} Osiris Soler</span>
      <q-btn flat no-caps icon="keyboard_arrow_up" :label="t('contact.top')" :to="{ name: 'home', hash: '#home' }" />
    </footer>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import PortfolioVisualIcon from '@/components/PortfolioVisualIcon.vue';
const { t } = useI18n({ useScope: 'global' });
const year = new Date().getFullYear();
</script>

<style scoped lang="scss">
.contact-panel { margin: 0; padding: clamp(16px, 3vw, 32px); background: linear-gradient(120deg, color-mix(in srgb, #7c3aed 18%, var(--portfolio-glass)), var(--portfolio-glass)); }
.contact-orbit { position: relative; min-height: 190px; color: var(--portfolio-active); }
.orbit-ring { position: absolute; width: 150px; height: 150px; border-radius: 50%; border: 1px solid var(--portfolio-section-line); }
.orbit-ring--outer { width: 180px; height: 180px; border-top-color: var(--portfolio-active); animation: orbit 12s linear infinite; }
.orbit-ring--inner { border-right-color: #60a5fa; animation: orbit 8s linear infinite reverse; }
@keyframes orbit { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .orbit-ring { animation: none; } }
.footer { color: var(--portfolio-muted); font-size: 0.85rem; }

.contact-link { min-height: 132px; height: 100%; gap: 8px; padding: 14px 8px; text-align: center; border-radius: 14px; color: var(--portfolio-text); background: var(--portfolio-glass); text-decoration: none; transition: transform 120ms ease-out; }
.contact-link__hint { font-size: .75rem; color: var(--portfolio-muted); }
@media (hover: hover) and (pointer: fine) { a.contact-link:hover { transform: translateY(-4px) scale(1.03); } }
@media (prefers-reduced-motion: reduce) { .contact-link { transition: none; } a.contact-link:hover { transform: none; } }
</style>
