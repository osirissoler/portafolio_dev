<template>
  <span
    class="technology-logo column items-center justify-center no-wrap"
    :class="{
      'technology-logo--compact': compact,
      'technology-logo--rated': level !== undefined,
      'technology-logo--tapped': tapped,
    }"
    :tabindex="level !== undefined ? 0 : undefined"
    :aria-label="
      level !== undefined ? name + ': ' + level + '% (' + t('skills.selfAssessed') + ')' : undefined
    "
    @click="toggleTouch"
    @blur="tapped = false"
    :style="{ '--logo-accent': accent, '--skill-level': (level ?? 0) + '%' }"
  >
    <span class="technology-logo__tile flex flex-center" aria-hidden="true">
      <img
        v-if="source && !failed"
        :src="source"
        alt=""
        width="38"
        height="38"
        loading="lazy"
        decoding="async"
        @error="failed = true"
      />
      <q-icon v-else :name="fallback" size="26px" />
    </span>
    <span class="technology-logo__label">{{ name }}</span>
    <span v-if="level !== undefined" class="technology-logo__rating" aria-hidden="true">
      <strong>{{ level }}%</strong>
      <span class="technology-logo__meter"><span></span></span>
    </span>
  </span>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useQuasar } from 'quasar';
import { useI18n } from 'vue-i18n';
const { t } = useI18n({ useScope: 'global' });
const $q = useQuasar();
const props = defineProps<{ name: string; compact?: boolean; level?: number | undefined }>();
const tapped = ref(false);
function toggleTouch() {
  if (props.level !== undefined && window.matchMedia('(hover: none)').matches)
    tapped.value = !tapped.value;
}
const failed = ref(false);
watch(
  () => [props.name, $q.dark.isActive],
  () => {
    failed.value = false;
  },
);
const logos: Record<string, string> = {
  'C#': 'csharp/csharp-original.svg',
  '.NET': 'dot-net/dot-net-original.svg',
  'ASP.NET Core': 'dotnetcore/dotnetcore-original.svg',
  Blazor: 'blazor/blazor-original.svg',
  'Entity Framework Core': 'dotnetcore/dotnetcore-original.svg',
  Java: 'java/java-original.svg',
  'Spring Boot': 'spring/spring-original.svg',
  'Spring Data JPA': 'spring/spring-original.svg',
  Hibernate: 'hibernate/hibernate-original.svg',
  Laravel: 'laravel/laravel-original.svg',
  Blade: 'laravel/laravel-original.svg',
  Eloquent: 'laravel/laravel-original.svg',
  SQLAlchemy: 'sqlalchemy/sqlalchemy-original.svg',
  'SQL Server': 'microsoftsqlserver/microsoftsqlserver-original.svg',
  'Docker Compose': 'docker/docker-original.svg',
  Testing: 'vitest/vitest-original.svg',
  Postman: 'postman/postman-original.svg',
  Symfony: 'symfony/symfony-original.svg',
  HTML5: 'html5/html5-original.svg',
  CSS3: 'css3/css3-original.svg',
  Sass: 'sass/sass-original.svg',
  BootstrapVue: 'bootstrap/bootstrap-original.svg',
  Vuetify: 'vuetify/vuetify-original.svg',
  PHP: 'php/php-original.svg',
  'C++': 'cplusplus/cplusplus-original.svg',
  JavaScript: 'javascript/javascript-original.svg',
  TypeScript: 'typescript/typescript-original.svg',
  Vue: 'vuejs/vuejs-original.svg',
  Quasar: 'quasar/quasar-original.svg',
  React: 'react/react-original.svg',
  'Next.js': 'nextjs/nextjs-original.svg',
  'Node.js': 'nodejs/nodejs-original.svg',
  Express: 'express/express-original.svg',
  NestJS: 'nestjs/nestjs-original.svg',
  Python: 'python/python-original.svg',
  PostgreSQL: 'postgresql/postgresql-original.svg',
  MongoDB: 'mongodb/mongodb-original.svg',
  Prisma: 'prisma/prisma-original.svg',
  'React Native': 'react/react-original.svg',
  Expo: 'expo/expo-original.svg',
  PWA: 'pwa/pwa-original.svg',
  Leaflet: 'leaflet/leaflet-original.svg',
  Pinia: 'pinia/pinia-original.svg',
  Vite: 'vitejs/vitejs-original.svg',
  Electron: 'electron/electron-original.svg',
  Git: 'git/git-original.svg',
  GitHub: 'github/github-original.svg',
  Docker: 'docker/docker-original.svg',
  Linux: 'linux/linux-original.svg',
  Railway: 'railway/railway-original.svg',
  AWS: 'amazonwebservices/amazonwebservices-original-wordmark.svg',
  FastAPI: 'fastapi/fastapi-original.svg',
  Django: 'django/django-plain.svg',
  'CI/CD': 'githubactions/githubactions-original.svg',
  SQLite: 'sqlite/sqlite-original.svg',
  MySQL: 'mysql/mysql-original.svg',
  Sequelize: 'sequelize/sequelize-original.svg',
  Firebase: 'firebase/firebase-original.svg',
  DigitalOcean: 'digitalocean/digitalocean-original.svg',
  'MySQL Workbench': 'mysql/mysql-original.svg',
  n8n: '',
};
const source = computed(() => {
  const monochrome: Record<string, string> = {
    'Next.js': 'nextdotjs',
    Express: 'express',
    GitHub: 'github',
    Expo: 'expo',
    Railway: 'railway',
    Prisma: 'prisma',
    'Socket.IO': 'socketdotio',
    Symfony: 'symfony',
  };
  const slug = monochrome[props.name];
  if (slug)
    return 'https://cdn.simpleicons.org/' + slug + '/' + ($q.dark.isActive ? 'F1F5F9' : '172033');
  if (props.name === 'BootstrapVue') return 'https://cdn.simpleicons.org/bootstrap/7952B3';
  if (props.name === 'MySQL')
    return 'https://cdn.simpleicons.org/mysql/' + ($q.dark.isActive ? '67B7DC' : '00758F');
  if (props.name === 'TablePlus') return 'https://github.com/TablePlus.png?size=128';
  if (props.name === 'pgAdmin')
    return 'https://raw.githubusercontent.com/pgadmin-org/pgadmin4/master/runtime/assets/welcome_logo.svg';
  const additionalIcons: Record<string, string> = {
    Bitbucket: 'bitbucket/0052CC',
    Jira: 'jira/0052CC',
    Trello: 'trello/0052CC',
    XAMPP: 'xampp/FB7A24',
    Netlify: 'netlify/00C7B7',
  };
  if (additionalIcons[props.name])
    return 'https://cdn.simpleicons.org/' + additionalIcons[props.name];
  if (props.name === 'Stripe') return 'https://cdn.simpleicons.org/stripe/635BFF';
  if (props.name === 'PayPal') return 'https://cdn.simpleicons.org/paypal/0070BA';
  const projectIcons: Record<string, string> = {
    Thymeleaf: 'thymeleaf/005F0F',
    TypeORM: 'typeorm/FE0803',
    Mongoose: 'mongoose/880000',
    'Vue Router': 'vuedotjs/42B883',
    Vite: 'vite/646CFF',
    Workbox: 'workbox/F04A5E',
    JWT: 'jsonwebtokens/D63AFF',
    'Swagger / OpenAPI': 'swagger/85EA2D',
    pnpm: 'pnpm/F69220',
    Turborepo: 'turborepo/EF4444',
    Aiven: 'aiven/FF6A00',
    Sharp: 'sharp/99CC00',
    Vitest: 'vitest/6E9F18',
    Prettier: 'prettier/F7B93E',
    Oxlint: 'oxc/60A5FA',
  };
  if (props.name === 'AWS SDK (S3)')
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/amazonwebservices/amazonwebservices-original-wordmark.svg';
  if (projectIcons[props.name]) return 'https://cdn.simpleicons.org/' + projectIcons[props.name];
  if (props.name === 'Flet') return 'https://raw.githubusercontent.com/flet-dev/flet/main/media/logo/flet-logo.svg';
  if (props.name === 'SQL') return '';
  if (props.name === 'n8n') return 'https://cdn.simpleicons.org/n8n/EA4B71';
  if (props.name === 'PWA') return 'https://cdn.simpleicons.org/pwa/5A0FC8';
  if (props.name === 'CI/CD') return '';
  const path = logos[props.name];
  return path ? 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/' + path : '';
});
const fallbackIcons: Record<string, string> = {
  'C#': 'integration_instructions',
  '.NET': 'dns',
  'ASP.NET Core': 'dns',
  Blazor: 'web',
  'Entity Framework Core': 'storage',
  Java: 'coffee',
  'Spring Boot': 'dns',
  'Spring Data JPA': 'storage',
  Hibernate: 'storage',
  Thymeleaf: 'web',
  Laravel: 'dns',
  Blade: 'web',
  Eloquent: 'storage',
  SQLAlchemy: 'storage',
  TypeORM: 'storage',
  Flet: 'devices',
  'SQL Server': 'storage',
  'Docker Compose': 'inventory_2',
  Testing: 'science',
  Postman: 'api',
  HTML5: 'html',
  CSS3: 'css',
  Sass: 'palette',
  Symfony: 'code',
  BootstrapVue: 'web',
  Vuetify: 'web',
  Vue: 'web',
  Quasar: 'web',
  React: 'web',
  'React Native': 'smartphone',
  Expo: 'smartphone',
  PWA: 'devices',
  Electron: 'desktop_windows',
  'Next.js': 'web',
  'Vue Router': 'alt_route',
  Leaflet: 'map',
  'Socket.IO': 'sync_alt',
  Pinia: 'storage',
  Vite: 'bolt',
  Workbox: 'offline_bolt',
  'Web Push': 'notifications_active',
  JWT: 'verified_user',
  'Swagger / OpenAPI': 'api',
  'Node.js': 'dns',
  NestJS: 'dns',
  Express: 'dns',
  SQL: 'storage',
  PostgreSQL: 'storage',
  MongoDB: 'storage',
  Mongoose: 'storage',
  MySQL: 'storage',
  SQLite: 'storage',
  Prisma: 'storage',
  Sequelize: 'storage',
  'MySQL Workbench': 'storage',
  TablePlus: 'table_chart',
  pgAdmin: 'storage',
  Firebase: 'local_fire_department',
  Git: 'alt_route',
  GitHub: 'source',
  Bitbucket: 'source',
  'CI/CD': 'sync',
  Docker: 'inventory_2',
  Railway: 'cloud_queue',
  DigitalOcean: 'cloud_queue',
  Aiven: 'cloud_queue',
  AWS: 'cloud_queue',
  'AWS SDK (S3)': 'cloud_upload',
  Linux: 'terminal',
  systemd: 'settings_suggest',
  Sharp: 'image',
  pnpm: 'inventory_2',
  Turborepo: 'account_tree',
  Vitest: 'science',
  Supertest: 'fact_check',
  Oxlint: 'rule',
  Prettier: 'format_align_left',
  Stripe: 'payments',
  PayPal: 'payments',
  Jira: 'view_kanban',
  Trello: 'view_kanban',
  XAMPP: 'dns',
  Netlify: 'cloud_queue',
  n8n: 'account_tree',
  FastAPI: 'api',
  Django: 'dns',
  JavaScript: 'javascript',
  TypeScript: 'integration_instructions',
  PHP: 'php',
  'C++': 'memory',
  Python: 'terminal',
};
const fallback = computed(() => fallbackIcons[props.name] ?? 'extension');
const accents: Record<string, string> = {
  'C#': '#512bd4', '.NET': '#512bd4', 'ASP.NET Core': '#512bd4',
  Blazor: '#512bd4', 'Entity Framework Core': '#512bd4',
  Java: '#e76f00', 'Spring Boot': '#6db33f', 'Spring Data JPA': '#6db33f',
  Hibernate: '#bcae79', Thymeleaf: '#005f0f', Laravel: '#ff2d20',
  Blade: '#ff2d20', Eloquent: '#ff2d20', SQLAlchemy: '#d71f00',
  TypeORM: '#fe0803', Flet: '#5b6ce1', 'SQL Server': '#cc2927',
  'Docker Compose': '#2496ed', Testing: '#6e9f18',
  BootstrapVue: '#7952b3',
  Leaflet: '#199900',
  'Socket.IO': '#64748b',
  Pinia: '#ffd859',
  Vite: '#646cff',
  TablePlus: '#f2c94c',
  pgAdmin: '#336791',
  SQLite: '#003b57',
  Bitbucket: '#0052cc',
  Jira: '#0052cc',
  Trello: '#0052cc',
  XAMPP: '#fb7a24',
  Netlify: '#00c7b7',
  Vuetify: '#1867c0',
  PHP: '#777bb4',
  'C++': '#00599c',
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Vue: '#42b883',
  Quasar: '#00b4ff',
  React: '#61dafb',
  'React Native': '#61dafb',
  'Node.js': '#83cd29',
  Python: '#3776ab',
  NestJS: '#e0234e',
  PostgreSQL: '#336791',
  MongoDB: '#47a248',
  Docker: '#2496ed',
  Git: '#f05032',
  AWS: '#ff9900',
  n8n: '#ea4b71',
  FastAPI: '#009688',
  Django: '#44b78b',
  Electron: '#47848f',
  Linux: '#fcc624',
  PWA: '#a78bfa',
  SQL: '#64748b',
  MySQL: '#00758f',
  Sequelize: '#52b0e7',
  'MySQL Workbench': '#00758f',
  Firebase: '#ffca28',
  DigitalOcean: '#0080ff',
  Stripe: '#635bff',
  PayPal: '#0070ba',
};
Object.assign(accents, {
  Postman: '#ff6c37',
  HTML5: '#e34f26',
  CSS3: '#1572b6',
  Sass: '#cc6699',
  Symfony: '#64748b',
  Mongoose: '#880000',
  'Vue Router': '#42b883',
  Workbox: '#f04a5e',
  'Web Push': '#0ea5e9',
  JWT: '#d63aff',
  'Swagger / OpenAPI': '#85ea2d',
  pnpm: '#f69220',
  Turborepo: '#ef4444',
  Aiven: '#ff6a00',
  Sharp: '#99cc00',
  Vitest: '#6e9f18',
  Supertest: '#22c55e',
  Oxlint: '#60a5fa',
  Prettier: '#f7b93e',
  systemd: '#64748b',
  'AWS SDK (S3)': '#ff9900',
});
const accent = computed(() => accents[props.name] ?? '#94a3b8');
</script>

<style scoped lang="scss">
.technology-logo {
  position: relative;
  overflow: hidden;
  gap: 8px;
  min-width: 0;
  min-height: 88px;
  height: 100%;
  padding: 10px 4px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--logo-accent) 9%, var(--portfolio-glass));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--logo-accent) 18%, transparent);
  transition: transform 120ms ease-out;
}
.technology-logo__rating {
  position: absolute;
  inset: auto 3px 3px;
  padding: 4px 5px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  border-radius: 7px;
  background: var(--portfolio-header);
  color: var(--portfolio-text);
  font-size: 0.72rem;
  line-height: 1.2;
  opacity: 0;
  transform: translateY(5px);
  pointer-events: none;
  transition:
    opacity 0.18s ease,
    transform 0.18s ease;
}
.technology-logo__meter {
  width: 100%;
  height: 4px;
  border-radius: 4px;
  overflow: hidden;
  background: color-mix(in srgb, var(--logo-accent) 18%, var(--portfolio-glass));
}
.technology-logo__meter > span {
  display: block;
  width: 0;
  height: 100%;
  background: var(--logo-accent);
  border-radius: inherit;
  transition: width 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.technology-logo--rated:focus-visible .technology-logo__rating,
.technology-logo--tapped .technology-logo__rating {
  opacity: 1;
  transform: none;
}
.technology-logo--rated:focus-visible .technology-logo__meter > span,
.technology-logo--tapped .technology-logo__meter > span {
  width: var(--skill-level);
}
@media (hover: hover) and (pointer: fine) {
  .technology-logo--rated:hover .technology-logo__rating {
    opacity: 1;
    transform: none;
  }
  .technology-logo--rated:hover .technology-logo__meter > span {
    width: var(--skill-level);
  }
}
@media (prefers-reduced-motion: reduce) {
  .technology-logo__rating,
  .technology-logo__meter > span {
    transition: none;
  }
}
.technology-logo__tile {
  width: 40px;
  height: 40px;
  flex: 0 0 40px;
  background: transparent;
  color: var(--logo-accent);
}
.technology-logo__tile img {
  object-fit: contain;
  display: block;
}
.technology-logo__label {
  font-size: 0.72rem;
  font-weight: 600;
  text-align: center;
  overflow-wrap: anywhere;
  line-height: 1.2;
}
@media (hover: hover) and (pointer: fine) {
  .technology-logo:hover {
    transform: translateY(-3px) scale(1.04);
  }
}
@media (prefers-reduced-motion: reduce) {
  .technology-logo {
    transition: none;
  }
  .technology-logo:hover {
    transform: none;
  }
}
.technology-logo--compact {
  min-height: 62px;
  padding: 6px 2px;
  gap: 5px;
  border-radius: 8px;
}
.technology-logo--compact .technology-logo__tile {
  width: 25px;
  height: 25px;
  flex-basis: 25px;
}
.technology-logo--compact .technology-logo__tile img {
  width: 24px;
  height: 24px;
}
.technology-logo--compact .technology-logo__tile :deep(.q-icon) {
  font-size: 22px !important;
}
.technology-logo--compact .technology-logo__label {
  font-size: 0.61rem;
  line-height: 1.2;
}
</style>
