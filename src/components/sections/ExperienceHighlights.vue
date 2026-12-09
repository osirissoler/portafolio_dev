<template>
  <section class="row q-col-gutter-md items-stretch highlights" :aria-label="t('highlights.title')">
    <div class="col-12 col-lg-9">
      <div class="highlights-panel row items-center full-height">
        <div
          v-for="(item, index) in metrics"
          :key="item.key"
          class="col-6 col-sm-3 highlight-cell row items-center no-wrap"
          :class="{ 'highlight-cell--divider': index > 0 }"
        >
          <q-icon :name="item.icon" class="highlight-icon" size="32px" />
          <div class="highlight-copy">
            <div class="highlight-value">{{ item.value }}</div>
            <div class="highlight-label">{{ t(item.key) }}</div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-12 col-lg-3">
      <div class="highlights-panel language-panel row items-center no-wrap full-height">
        <q-icon name="language" size="34px" class="language-icon" />
        <div class="col">
          <div class="highlight-value language-title">{{ t('highlights.languages') }}</div>
          <div class="highlight-label">{{ t('highlights.languageNames') }}</div>
        </div>
        <q-chip dense outline color="primary" text-color="primary" class="q-ma-none">
          EN / ES
        </q-chip>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const { t } = useI18n({ useScope: 'global' });
const metrics = [
  { value: '30+', key: 'highlights.projects', icon: 'layers' },
  { value: '10+', key: 'highlights.domains', icon: 'groups' },
  { value: '5+', key: 'highlights.years', icon: 'code' },
  { value: '100%', key: 'highlights.focus', icon: 'star_outline' },
] as const;
</script>

<style scoped lang="scss">
.highlights {
  margin-bottom: 28px;
}

.highlights-panel {
  min-height: 92px;
  padding: 16px 10px;
  border: 1px solid var(--portfolio-section-line);
  border-radius: 18px;
  background: var(--portfolio-glass);
  backdrop-filter: blur(14px);
  box-shadow: inset 0 0 24px rgb(139 92 246 / 10%);
}

.highlight-cell {
  gap: 12px;
  padding: 4px 16px;
  min-width: 0;
}

.highlight-cell--divider {
  border-left: 1px solid var(--portfolio-section-line);
}

.highlight-icon {
  color: var(--portfolio-active);
  flex-shrink: 0;
}

.highlight-copy {
  min-width: 0;
}

.highlight-value {
  font-size: 1.45rem;
  font-weight: 800;
  line-height: 1.1;
}

.highlight-label {
  margin-top: 5px;
  font-size: 0.82rem;
  color: var(--portfolio-text);
  line-height: 1.25;
}

.language-panel {
  gap: 12px;
  padding-inline: 18px;
}

.language-icon {
  color: #0891b2;
}

:global(.body--dark) .language-icon {
  color: #22d3ee;
}

.language-title {
  font-size: 1.15rem;
}

@media (max-width: $breakpoint-xs-max) {
  .highlight-cell {
    padding: 12px 8px;
    gap: 8px;
  }

  .highlight-cell:nth-child(3) {
    border-left: 0;
  }

  .highlight-value {
    font-size: 1.25rem;
  }

  .highlight-icon {
    font-size: 26px !important;
  }
}
</style>
