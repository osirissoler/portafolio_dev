<template>
  <div class="row items-center no-wrap portfolio-preferences">
    <q-btn-toggle
      v-model="locale"
      unelevated
      no-caps
      color="transparent"
      :text-color="$q.dark.isActive ? 'white' : 'dark'"
      toggle-color="primary"
      toggle-text-color="white"
      :aria-label="t('header.language')"
      :options="languageOptions"
      class="portfolio-language"
      :class="{ 'gt-xs': compact }"
    />
    <q-btn
      flat
      round
      dense
      class="portfolio-space-button"
      :icon="spaceEnabled ? 'rocket_launch' : 'block'"
      :aria-pressed="spaceEnabled"
      :aria-label="t(spaceEnabled ? 'header.spaceOff' : 'header.spaceOn')"
      @click="toggleSpace"
    >
      <q-tooltip>{{ t(spaceEnabled ? 'header.spaceOff' : 'header.spaceOn') }}</q-tooltip>
    </q-btn>
    <q-btn
      flat
      round
      dense
      class="portfolio-theme-button"
      :icon="$q.dark.isActive ? 'light_mode' : 'dark_mode'"
      :aria-label="t($q.dark.isActive ? 'header.lightMode' : 'header.darkMode')"
      @click="$q.dark.toggle()"
    />
  </div>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar';
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useI18n } from 'vue-i18n';

defineProps<{ compact?: boolean }>();

const $q = useQuasar();
const { t, locale } = useI18n({ useScope: 'global' });
const spaceEnabled = ref(true);
function readSpace() {
  try {
    spaceEnabled.value = localStorage.getItem('portfolio-spacecraft') !== 'off';
  } catch {
    /* storage unavailable */
  }
}
function updateSpace(event: Event) {
  if (event instanceof CustomEvent && typeof event.detail === 'boolean')
    spaceEnabled.value = event.detail;
}
function onStorage(event: StorageEvent) {
  if (event.key === 'portfolio-spacecraft') readSpace();
}
function toggleSpace() {
  spaceEnabled.value = !spaceEnabled.value;
  try {
    localStorage.setItem('portfolio-spacecraft', spaceEnabled.value ? 'on' : 'off');
  } catch {
    /* session only */
  }
  window.dispatchEvent(
    new CustomEvent('portfolio-spacecraft-change', { detail: spaceEnabled.value }),
  );
}
onMounted(() => {
  readSpace();
  window.addEventListener('portfolio-spacecraft-change', updateSpace);
  window.addEventListener('storage', onStorage);
});
onBeforeUnmount(() => {
  window.removeEventListener('portfolio-spacecraft-change', updateSpace);
  window.removeEventListener('storage', onStorage);
});
const languageOptions = [
  { label: 'EN', value: 'en-US' },
  { label: 'ES', value: 'es' },
];
</script>

<style scoped lang="scss">
.portfolio-preferences {
  gap: 8px;
}

.portfolio-language {
  border: 1px solid var(--portfolio-border);
  border-radius: 10px;
  overflow: hidden;
}

.portfolio-space-button,
.portfolio-theme-button {
  min-width: 44px;
  min-height: 44px;
}
</style>
