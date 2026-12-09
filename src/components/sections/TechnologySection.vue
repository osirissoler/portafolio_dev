<template>
  <section id="skills" class="portfolio-content-section" aria-labelledby="skills-title">
    <h2 id="skills-title" class="section-heading" data-reveal>
      <q-icon name="terminal" /> {{ t('nav.skills') }}
    </h2>
    <p class="section-subtitle" data-reveal>{{ t('skills.subtitle') }}</p>
    <div class="row q-col-gutter-md">
      <div v-for="(group, index) in groups" :key="group.key" class="col-12 col-sm-6 col-md-4">
        <div class="tech-panel portfolio-panel" data-reveal :style="{ '--reveal-delay': (index % 3) * 65 + 'ms', '--tech-accent': group.color }">
          <h3 class="row items-center no-wrap"><q-icon :name="group.icon" size="24px" /> {{ t('skills.' + group.key) }}</h3>
          <div class="row q-gutter-sm">
            <span v-for="skill in group.items" :key="skill" class="tech-chip">{{ skill }}</span>
          </div>
        </div>
      </div>
    </div>
    <p class="section-subtitle q-mt-md">{{ t('skills.note') }}</p>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
const { t } = useI18n({ useScope: 'global' });
const groups = [
  { key: 'frontend', icon: 'web', color: '#38bdf8', items: ['JavaScript', 'TypeScript', 'Vue', 'Quasar', 'React', 'Next.js'] },
  { key: 'backend', icon: 'dns', color: '#a78bfa', items: ['Node.js', 'Express', 'NestJS', 'Python'] },
  { key: 'database', icon: 'storage', color: '#2dd4bf', items: ['PostgreSQL', 'MongoDB', 'Prisma'] },
  { key: 'mobile', icon: 'devices', color: '#f472b6', items: ['React Native', 'Expo', 'PWA', 'Electron'] },
  { key: 'infra', icon: 'cloud_queue', color: '#60a5fa', items: ['Git', 'GitHub', 'Docker', 'Linux', 'Railway'] },
  { key: 'learning', icon: 'school', color: '#fbbf24', items: ['AWS', 'FastAPI', 'Django', 'CI/CD', 'n8n'] },
];
</script>

<style scoped lang="scss">
.tech-panel { height: 100%; padding: 20px; background: linear-gradient(145deg, color-mix(in srgb, var(--tech-accent) 12%, var(--portfolio-glass)), var(--portfolio-glass)); }
.tech-panel h3 { margin: 0 0 16px; gap: 10px; font-size: 1.05rem; font-weight: 700; line-height: 1.3; }
.tech-panel h3 .q-icon { color: var(--portfolio-active); }
.tech-chip { padding: 7px 12px; border-radius: 8px; background: color-mix(in srgb, var(--tech-accent) 13%, var(--portfolio-glass)); font-weight: 500; transition: transform 120ms ease-out; }
@media (hover: hover) and (pointer: fine) { .tech-chip:hover { transform: translateY(-3px); } }
@media (prefers-reduced-motion: reduce) { .tech-chip { transition: none; } .tech-chip:hover { transform: none; } }
</style>
