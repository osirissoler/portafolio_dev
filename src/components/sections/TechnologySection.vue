<template>
  <section id="skills" class="portfolio-content-section" aria-labelledby="skills-title">
    <h2 id="skills-title" class="section-heading" data-reveal>
      <q-icon name="terminal" /> {{ t('nav.skills') }}
    </h2>
    <p class="section-subtitle" data-reveal>{{ t('skills.subtitle') }}</p>
    <div class="technology-masonry">
      <div v-for="(group, index) in groups" :key="group.key" class="technology-masonry__item">
        <div
          class="tech-panel portfolio-panel"
          data-reveal
          :style="{ '--reveal-delay': (index % 3) * 65 + 'ms', '--tech-accent': group.color }"
        >
          <h3 class="row items-center no-wrap">
            <q-icon :name="group.icon" size="24px" /> {{ t('skills.' + group.key) }}
          </h3>
          <div class="row q-col-gutter-sm">
            <div v-for="skill in group.items" :key="skill" class="col-4 col-sm-3 col-md-4 col-lg-3">
              <TechnologyLogo :name="skill" :level="group.key === 'learning' || group.key === 'explored' ? undefined : technologyLevels[skill]" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <p class="section-subtitle q-mt-md">{{ t('skills.note') }}</p>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { technologyLevels } from '@/constants/technology-levels';
import TechnologyLogo from '@/components/TechnologyLogo.vue';
const { t } = useI18n({ useScope: 'global' });
const groups = [
  {
    key: 'frontend',
    icon: 'web',
    color: '#38bdf8',
    items: [
      'HTML5',
      'CSS3',
      'Sass',
      'JavaScript',
      'TypeScript',
      'Vue',
      'Quasar',
      'Vuetify',
      'BootstrapVue',
      'React',
      'Next.js',
    ],
  },
  { key: 'backend', icon: 'dns', color: '#a78bfa', items: ['Node.js', 'Express', 'PHP', 'C++'] },
  {
    key: 'database',
    icon: 'storage',
    color: '#2dd4bf',
    items: [
      'PostgreSQL',
      'MongoDB',
      'Prisma',
      'Sequelize',
      'Mongoose',
      'SQL',
      'MySQL',
      'SQLite',
      'MySQL Workbench',
      'Firebase',
      'TablePlus',
      'pgAdmin',
    ],
  },
  {
    key: 'mobile',
    icon: 'devices',
    color: '#f472b6',
    items: ['React Native', 'Expo', 'PWA', 'Electron'],
  },
  {
    key: 'infra',
    icon: 'cloud_queue',
    color: '#60a5fa',
    items: ['Railway', 'DigitalOcean', 'XAMPP', 'Netlify', 'Postman'],
  },
  {
    key: 'integrations',
    icon: 'payments',
    color: '#34d399',
    items: ['Stripe', 'PayPal', 'Socket.IO'],
  },
  { key: 'versionControl', icon: 'alt_route', color: '#38bdf8', items: ['Git', 'GitHub', 'Bitbucket'] },
  { key: 'management', icon: 'view_kanban', color: '#0ea5e9', items: ['Jira', 'Trello'] },
  {
    key: 'learning',
    icon: 'school',
    color: '#fbbf24',
    items: [
      'Python',
      'NestJS',
      'FastAPI',
      'Django',
      'Flet',
      'SQLAlchemy',
      'TypeORM',
      'PHP',
      'Laravel',
      'Blade',
      'Eloquent',
      'Docker',
      'Docker Compose',
    ],
  },
  {
    key: 'explored',
    icon: 'explore',
    color: '#14b8a6',
    items: [
      'C#',
      '.NET',
      'ASP.NET Core',
      'Blazor',
      'Entity Framework Core',
      'Java',
      'Spring Boot',
      'Thymeleaf',
      'Hibernate',
      'Spring Data JPA',
      'SQL Server',
      'AWS',
      'CI/CD',
      'n8n',
      'Linux',
      'Swagger / OpenAPI',
      'Testing',
    ],
  },
];
</script>

<style scoped lang="scss">
.technology-masonry {
  column-count: 3;
  column-gap: 16px;
}
.technology-masonry__item {
  display: inline-block;
  vertical-align: top;
  width: 100%;
  margin-bottom: 16px;
  break-inside: avoid;
  -webkit-column-break-inside: avoid;
}
@media (max-width: $breakpoint-sm-max) {
  .technology-masonry { column-count: 2; }
}
@media (max-width: $breakpoint-xs-max) {
  .technology-masonry { column-count: 1; }
}
.tech-panel {
  padding: 20px;
  background: linear-gradient(
    145deg,
    color-mix(in srgb, var(--tech-accent) 12%, var(--portfolio-glass)),
    var(--portfolio-glass)
  );
}
.tech-panel h3 {
  margin: 0 0 16px;
  gap: 10px;
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.3;
}
.tech-panel h3 .q-icon {
  color: var(--portfolio-active);
}
</style>
