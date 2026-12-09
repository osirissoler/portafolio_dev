<template>
  <section id="home" aria-labelledby="home-title" class="portfolio-hero">
    <div class="row items-center q-col-gutter-xl">
      <div class="col-12 col-md-6">
        <div class="portfolio-hero__intro">
          <p class="portfolio-hero__greeting">{{ t('hero.greeting') }}</p>
          <h1 id="home-title" class="portfolio-hero__name">
            Osiris <span>Soler</span>
          </h1>
          <h2 class="portfolio-hero__role">{{ t('header.role') }}</h2>
          <p class="portfolio-hero__description">{{ t('hero.description') }}</p>

          <div class="row items-center q-col-gutter-sm portfolio-hero__actions">
            <div class="col-12 col-sm-auto">
              <q-btn
                unelevated
                no-caps
                icon="rocket_launch"
                :label="t('hero.explore')"
                :to="{ name: 'home', hash: '#projects' }"
                class="portfolio-hero__primary full-width"
              />
            </div>
            <div class="col-12 col-sm-auto">
              <q-btn
                outline
                no-caps
                icon="mail_outline"
                :label="t('hero.contact')"
                :to="{ name: 'home', hash: '#contact' }"
                class="portfolio-hero__secondary full-width"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-6">
        <!-- Replace this placeholder with the approved personal setup photograph. -->
        <div class="portfolio-hero__visual column flex-center text-center q-pa-lg">
          <q-icon name="image" size="42px" />
          <span class="q-mt-sm">{{ t('hero.imagePlaceholder') }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const { t } = useI18n({ useScope: 'global' });
</script>

<style scoped lang="scss">
.portfolio-hero {
  padding-block: clamp(32px, 6vw, 88px);
}

.portfolio-hero__greeting {
  margin: 0 0 12px;
  font-size: clamp(1rem, 1.8vw, 1.3rem);
  color: var(--portfolio-muted);
}

.portfolio-hero__name {
  margin: 0;
  font-size: clamp(2.8rem, 5.4vw, 5.5rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.045em;
  overflow-wrap: anywhere;
}

.portfolio-hero__name span {
  color: var(--portfolio-active);
  background: var(--portfolio-name-gradient);
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.portfolio-hero__role {
  margin: 14px 0 20px;
  font-size: clamp(1.5rem, 3.3vw, 3rem);
  font-weight: 700;
  line-height: 1.15;
}

.portfolio-hero__description {
  max-width: 560px;
  margin-bottom: 28px;
  color: var(--portfolio-muted);
  font-size: clamp(1rem, 1.4vw, 1.15rem);
  line-height: 1.75;
}

.portfolio-hero__primary,
.portfolio-hero__secondary {
  min-height: 48px;
  border-radius: 12px;
  padding-inline: 20px;
  font-weight: 600;
}

.portfolio-hero__primary {
  background: linear-gradient(105deg, #7c3aed, #2563eb);
  color: #fff;
}

.portfolio-hero__secondary {
  color: var(--portfolio-active);
  background: var(--portfolio-glass);
}

.portfolio-hero__visual {
  aspect-ratio: 4 / 3;
  border: 1px dashed var(--portfolio-section-line);
  border-radius: 24px;
  background: var(--portfolio-glass);
  color: var(--portfolio-muted);
}

@media (max-width: $breakpoint-sm-max) {
  .portfolio-hero__visual {
    max-width: 720px;
    margin-inline: auto;
  }
}

@media (max-width: $breakpoint-xs-max) {
  .portfolio-hero :deep(.q-col-gutter-xl) {
    margin-left: -16px;
    margin-top: -24px;
  }

  .portfolio-hero :deep(.q-col-gutter-xl > *) {
    padding-left: 16px;
    padding-top: 24px;
  }
}
</style>
