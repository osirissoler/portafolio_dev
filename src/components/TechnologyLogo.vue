<template>
  <span class="technology-logo row items-center no-wrap">
    <span class="technology-logo__tile flex flex-center" aria-hidden="true">
      <img v-if="source && !failed" :src="source" alt="" width="28" height="28" loading="lazy" decoding="async" @error="failed = true" />
      <q-icon v-else :name="fallback" size="26px" />
    </span>
    <span class="technology-logo__label">{{ name }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
const props = defineProps<{ name: string }>();
const failed = ref(false);
const logos: Record<string, string> = {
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
  "n8n": ""
};
const source = computed(() => {
  if (props.name === 'n8n') return 'https://cdn.simpleicons.org/n8n/EA4B71';
  if (props.name === 'PWA') return 'https://cdn.simpleicons.org/pwa/5A0FC8';
  if (props.name === 'CI/CD') return '';
  const path = logos[props.name];
  return path ? 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/' + path : '';
});
const fallback = computed(() => props.name === 'CI/CD' ? 'sync' : 'code');
</script>

<style scoped lang="scss">
.technology-logo { gap: 9px; padding: 7px; border-radius: 10px; background: var(--portfolio-glass); min-width: 0; transition: transform 120ms ease-out; }
.technology-logo__tile { width: 38px; height: 38px; flex: 0 0 38px; border-radius: 9px; background: #f8fafc; color: #374151; }
.technology-logo__tile img { object-fit: contain; display: block; }
.technology-logo__label { font-size: .84rem; font-weight: 600; overflow-wrap: anywhere; }
@media (hover: hover) and (pointer: fine) { .technology-logo:hover { transform: translateY(-3px) scale(1.025); } }
@media (prefers-reduced-motion: reduce) { .technology-logo { transition: none; } .technology-logo:hover { transform: none; } }
</style>
