<template>
  <span class="technology-logo column items-center justify-center no-wrap" :class="{ 'technology-logo--compact': compact }" :style="{ '--logo-accent': accent }">
    <span class="technology-logo__tile flex flex-center" aria-hidden="true">
      <img v-if="source && !failed" :src="source" alt="" width="38" height="38" loading="lazy" decoding="async" @error="failed = true" />
      <q-icon v-else :name="fallback" size="26px" />
    </span>
    <span class="technology-logo__label">{{ name }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useQuasar } from 'quasar';
const $q = useQuasar();
const props = defineProps<{ name: string; compact?: boolean }>();
const failed = ref(false);
const logos: Record<string, string> = {
  "BootstrapVue": "bootstrap/bootstrap-original.svg",
  "Vuetify": "vuetify/vuetify-original.svg",
  "PHP": "php/php-original.svg",
  "C++": "cplusplus/cplusplus-original.svg",
  "JavaScript": "javascript/javascript-original.svg",
  "TypeScript": "typescript/typescript-original.svg",
  "Vue": "vuejs/vuejs-original.svg",
  "Quasar": "quasar/quasar-original.svg",
  "React": "react/react-original.svg",
  "Next.js": "nextjs/nextjs-original.svg",
  "Node.js": "nodejs/nodejs-original.svg",
  "Express": "express/express-original.svg",
  "NestJS": "nestjs/nestjs-original.svg",
  "Python": "python/python-original.svg",
  "PostgreSQL": "postgresql/postgresql-original.svg",
  "MongoDB": "mongodb/mongodb-original.svg",
  "Prisma": "prisma/prisma-original.svg",
  "React Native": "react/react-original.svg",
  "Expo": "expo/expo-original.svg",
  "PWA": "pwa/pwa-original.svg",
  "Leaflet": "leaflet/leaflet-original.svg",
  "Pinia": "pinia/pinia-original.svg",
  "Vite": "vitejs/vitejs-original.svg",
  "Electron": "electron/electron-original.svg",
  "Git": "git/git-original.svg",
  "GitHub": "github/github-original.svg",
  "Docker": "docker/docker-original.svg",
  "Linux": "linux/linux-original.svg",
  "Railway": "railway/railway-original.svg",
  "AWS": "amazonwebservices/amazonwebservices-original-wordmark.svg",
  "FastAPI": "fastapi/fastapi-original.svg",
  "Django": "django/django-plain.svg",
  "CI/CD": "githubactions/githubactions-original.svg",
  "SQLite": "sqlite/sqlite-original.svg",
  "MySQL": "mysql/mysql-original.svg",
  "Sequelize": "sequelize/sequelize-original.svg",
  "Firebase": "firebase/firebase-original.svg",
  "DigitalOcean": "digitalocean/digitalocean-original.svg",
  "MySQL Workbench": "mysql/mysql-original.svg",
  "n8n": ""
};
const source = computed(() => {
  const monochrome: Record<string, string> = { 'Next.js': 'nextdotjs', Express: 'express', GitHub: 'github', Expo: 'expo', Railway: 'railway', Prisma: 'prisma', 'Socket.IO': 'socketdotio' };
  const slug = monochrome[props.name];
  if (slug) return 'https://cdn.simpleicons.org/' + slug + '/' + ($q.dark.isActive ? 'F1F5F9' : '172033');
  if (props.name === 'BootstrapVue') return 'https://cdn.simpleicons.org/bootstrap/7952B3';
  if (props.name === 'MySQL') return 'https://cdn.simpleicons.org/mysql/' + ($q.dark.isActive ? '67B7DC' : '00758F');
  if (props.name === 'TablePlus') return 'https://github.com/TablePlus.png?size=128';
  if (props.name === 'pgAdmin') return 'https://raw.githubusercontent.com/pgadmin-org/pgadmin4/master/runtime/assets/welcome_logo.svg';
  const additionalIcons: Record<string, string> = { Jira: 'jira/0052CC', Trello: 'trello/0052CC', XAMPP: 'xampp/FB7A24', Netlify: 'netlify/00C7B7' };
  if (additionalIcons[props.name]) return 'https://cdn.simpleicons.org/' + additionalIcons[props.name];
  if (props.name === 'Stripe') return 'https://cdn.simpleicons.org/stripe/635BFF';
  if (props.name === 'PayPal') return 'https://cdn.simpleicons.org/paypal/0070BA';
  if (props.name === 'SQL') return '';
  if (props.name === 'n8n') return 'https://cdn.simpleicons.org/n8n/EA4B71';
  if (props.name === 'PWA') return 'https://cdn.simpleicons.org/pwa/5A0FC8';
  if (props.name === 'CI/CD') return '';
  const path = logos[props.name];
  return path ? 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/' + path : '';
});
const fallback = computed(() => props.name === 'BootstrapVue' ? 'web' : props.name === 'Leaflet' ? 'map' : props.name === 'Socket.IO' ? 'sync_alt' : props.name === 'Pinia' ? 'storage' : props.name === 'Vite' ? 'bolt' : props.name === 'CI/CD' ? 'sync' : props.name === 'SQL' || props.name === 'MySQL Workbench' ? 'storage' : props.name === 'Stripe' || props.name === 'PayPal' ? 'payments' : 'code');
const accents: Record<string, string> = { BootstrapVue: '#7952b3', Leaflet: '#199900', 'Socket.IO': '#64748b', Pinia: '#ffd859', Vite: '#646cff', TablePlus: '#f2c94c', pgAdmin: '#336791', SQLite: '#003b57', Jira: '#0052cc', Trello: '#0052cc', XAMPP: '#fb7a24', Netlify: '#00c7b7', Vuetify: '#1867c0', PHP: '#777bb4', 'C++': '#00599c', JavaScript: '#f7df1e', TypeScript: '#3178c6', Vue: '#42b883', Quasar: '#00b4ff', React: '#61dafb', 'React Native': '#61dafb', 'Node.js': '#83cd29', Python: '#3776ab', NestJS: '#e0234e', PostgreSQL: '#336791', MongoDB: '#47a248', Docker: '#2496ed', Git: '#f05032', AWS: '#ff9900', n8n: '#ea4b71', FastAPI: '#009688', Django: '#44b78b', Electron: '#47848f', Linux: '#fcc624', PWA: '#a78bfa', SQL: '#64748b', MySQL: '#00758f', Sequelize: '#52b0e7', 'MySQL Workbench': '#00758f', Firebase: '#ffca28', DigitalOcean: '#0080ff', Stripe: '#635bff', PayPal: '#0070ba' };
const accent = computed(() => accents[props.name] ?? '#94a3b8');
</script>

<style scoped lang="scss">
.technology-logo {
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
.technology-logo__tile {
  width: 40px;
  height: 40px;
  flex: 0 0 40px;
  background: transparent;
  color: var(--portfolio-active);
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
  .technology-logo:hover { transform: translateY(-3px) scale(1.04); }
}
@media (prefers-reduced-motion: reduce) {
  .technology-logo { transition: none; }
  .technology-logo:hover { transform: none; }
}
.technology-logo--compact { min-height: 62px; padding: 6px 2px; gap: 5px; border-radius: 8px; }
.technology-logo--compact .technology-logo__tile { width: 25px; height: 25px; flex-basis: 25px; }
.technology-logo--compact .technology-logo__tile img { width: 24px; height: 24px; }
.technology-logo--compact .technology-logo__tile :deep(.q-icon) { font-size: 22px !important; }
.technology-logo--compact .technology-logo__label { font-size: .61rem; line-height: 1.2; }
</style>
