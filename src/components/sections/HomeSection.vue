<template>
  <section id="home" aria-labelledby="home-title" class="portfolio-hero">
    <div class="row items-center portfolio-hero__row portfolio-container">
      <div class="col-12 col-md-5 portfolio-hero__copy">
        <p class="portfolio-hero__greeting row items-center no-wrap">
          {{ t('hero.greeting') }}
        </p>
        <h1 id="home-title" class="portfolio-hero__name">Osiris <span>Soler</span></h1>
        <h2 class="portfolio-hero__role row items-center">
          {{ t('header.role') }}
          <q-icon name="code" class="portfolio-hero__code" aria-hidden="true" />
        </h2>
        <p class="portfolio-hero__description">{{ t('hero.description') }}</p>

        <div class="row items-center q-col-gutter-sm portfolio-hero__actions">
          <div class="col-12 col-sm-auto">
            <q-btn
              unelevated
              no-caps
              icon="rocket_launch"
              icon-right="arrow_forward"
              :label="t('hero.explore')"
              :to="'/projects'"
              class="portfolio-hero__primary full-width"
            />
          </div>
          <div class="col-12 col-sm-auto">
            <q-btn
              unelevated
              no-caps
              icon="mail_outline"
              :label="t('hero.contact')"
              :to="'/contact'"
              class="portfolio-hero__secondary full-width"
            />
          </div>
        </div>
      </div>

      <div class="col-12 col-md-7 portfolio-hero__media">
        <div class="portfolio-hero__visual">
          <img
            v-if="!imageUnavailable"
            :key="imageSrc"
            :src="imageSrc"
            alt=""
            class="portfolio-hero__image"
            @error="imageUnavailable = true"
          />
          <div v-else class="portfolio-hero__placeholder column flex-center">
            <q-icon name="image" size="34px" />
            <span class="q-mt-sm">{{ t('hero.imagePlaceholder') }}</span>
          </div>
          <HeroCodeEditor />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import HeroCodeEditor from '@/components/HeroCodeEditor.vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n({ useScope: 'global' });
const imageSrc = import.meta.env.BASE_URL + 'images/profile/hero-profile.png';
const imageUnavailable = ref(false);
</script>

<style scoped lang="scss">
.portfolio-hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding-block: clamp(18px, 2.2vw, 36px);
}

.portfolio-hero__row {
  min-height: clamp(320px, 28vw, 460px);
}

.portfolio-hero__copy {
  position: relative;
  z-index: 1;
  min-width: 0;
}

.portfolio-hero__greeting {
  gap: 12px;
  margin: 0 0 5px;
  font-size: clamp(0.95rem, 1.15vw, 1.15rem);
  font-weight: 500;
}

.portfolio-hero__greeting::before {
  width: 27px;
  height: 2px;
  content: '';
  background: var(--portfolio-active);
}

.portfolio-hero__name {
  margin: 0;
  font-size: clamp(2.6rem, 4.1vw, 4.6rem);
  font-weight: 900;
  line-height: 1.06;
  letter-spacing: -0.035em;
}

.portfolio-hero__name span {
  color: var(--portfolio-active);
  background: var(--portfolio-name-gradient);
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.portfolio-hero__role {
  gap: 12px;
  margin: 4px 0 12px;
  font-size: clamp(1.45rem, 2.3vw, 2.6rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.025em;
}

.portfolio-hero__code {
  color: var(--portfolio-active);
  font-size: 0.95em;
}

.portfolio-hero__description {
  max-width: 490px;
  margin: 0 0 20px;
  padding-left: 14px;
  border-left: 2px solid var(--portfolio-active);
  color: var(--portfolio-text);
  font-size: clamp(0.93rem, 1.12vw, 1.08rem);
  line-height: 1.45;
}

.portfolio-hero__primary,
.portfolio-hero__secondary {
  min-height: 44px;
  padding-inline: 20px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0;
}

.portfolio-hero__primary {
  background: linear-gradient(105deg, #a64dff, #7838ed 50%, #1489e8);
  color: #fff;
  border: 1px solid rgb(216 180 254 / 65%);
  box-shadow:
    inset 0 1px 4px rgb(255 255 255 / 42%),
    0 5px 20px rgb(124 58 237 / 24%);
}

.portfolio-hero__secondary {
  color: var(--portfolio-text);
  background: var(--portfolio-glass);
  border: 1px solid var(--portfolio-active);
  box-shadow: inset 0 0 14px rgb(148 163 184 / 14%);
}

.portfolio-hero__media {
  position: absolute;
  inset: 0 0 0 auto;
  width: 74%;
  z-index: -1;
  pointer-events: none;
}

.portfolio-hero__visual {
  position: relative;
  height: 100%;
  width: 100%;
}

.portfolio-hero__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 32%;
  mask-image:
    linear-gradient(
      to right,
      transparent 0%,
      rgb(0 0 0 / 8%) 12%,
      #000 48%,
      #000 97%,
      transparent 100%
    ),
    linear-gradient(to bottom, transparent 0%, #000 7%, #000 88%, transparent 100%);
  mask-composite: intersect;
}

.portfolio-hero__placeholder {
  position: absolute;
  inset: 0;
  color: var(--portfolio-muted);
  text-align: center;
  padding: 24px;
}

@media (max-width: 1023px) {
  .portfolio-hero {
    padding-bottom: 48px;
  }

  .portfolio-hero__row {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    min-height: 0;
    row-gap: 32px;
  }

  .portfolio-hero__copy,
  .portfolio-hero__media {
    flex: none;
    width: 100%;
    min-width: 0;
  }

  .portfolio-hero__media {
    position: relative;
    inset: auto;
    z-index: 0;
  }

  .portfolio-hero__visual {
    height: auto;
    min-height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding-block: 12px;
  }

  .portfolio-hero__image {
    object-position: center;
    mask-image:
      linear-gradient(to bottom, transparent, #000 15%, #000 86%, transparent),
      linear-gradient(to right, transparent, #000 6%, #000 94%, transparent);
    mask-composite: intersect;
  }
}

@media (max-width: $breakpoint-xs-max) {
  .portfolio-hero__visual {
    min-height: 280px;
  }

  .portfolio-hero__name {
    font-size: clamp(2.2rem, 9vw, 3.5rem);
  }

  .portfolio-hero__role {
    font-size: clamp(1.35rem, 5.5vw, 2rem);
  }

  .portfolio-hero__description {
    margin-bottom: 18px;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .portfolio-hero__copy > * {
    animation: hero-enter 480ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
  }
  .portfolio-hero__copy > :nth-child(2) {
    animation-delay: 60ms;
  }
  .portfolio-hero__copy > :nth-child(3) {
    animation-delay: 120ms;
  }
  .portfolio-hero__copy > :nth-child(4) {
    animation-delay: 180ms;
  }
  .portfolio-hero__copy > :nth-child(5) {
    animation-delay: 240ms;
  }
  .portfolio-hero__image {
    animation: hero-image-enter 650ms ease-out both;
  }
}
@keyframes hero-enter {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes hero-image-enter {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
