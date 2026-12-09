<template>
  <router-view />
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar';
import { watch } from 'vue';

const $q = useQuasar();
const themeKey = 'portfolio.theme';

try {
  $q.dark.set(localStorage.getItem(themeKey) !== 'light');
} catch {
  $q.dark.set(true);
}

watch(
  () => $q.dark.isActive,
  (dark) => {
    try {
      localStorage.setItem(themeKey, dark ? 'dark' : 'light');
    } catch {
      // The theme still works when storage is unavailable.
    }
  },
);
</script>
