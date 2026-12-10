<template>
  <q-btn
    round
    unelevated
    class="whatsapp-float"
    :aria-label="t('contact.whatsapp')"
    :href="whatsappUrl || undefined"
    :target="whatsappUrl ? '_blank' : undefined"
    :rel="whatsappUrl ? 'noopener noreferrer' : undefined"
    :to="whatsappUrl ? undefined : '/contact'"
  >
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" fill="currentColor">
      <path
        d="M16 3a12.8 12.8 0 0 0-11 19.3L3 29l6.9-1.8A12.9 12.9 0 1 0 16 3Zm0 23.5a10.7 10.7 0 0 1-5.4-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.4A10.7 10.7 0 1 1 16 26.5Z"
      />
      <path
        d="M12 10.1c-.3-.7-.6-.7-.9-.7h-.7c-.4 0-.8.2-1.1.6-.4.4-1.1 1.2-1.1 2.9s1.2 3.3 1.4 3.5c.2.2 2.4 3.8 5.9 5.2 2.9 1.2 3.5 1 4.1.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.7.2-1.8-.1-.2-.4-.3-.8-.5l-2.4-1.2c-.3-.1-.6-.2-.8.2l-1.1 1.3c-.2.3-.4.3-.8.1a9.3 9.3 0 0 1-2.8-1.7 10 10 0 0 1-1.9-2.4c-.2-.4 0-.6.2-.8l.6-.7.4-.6c.1-.2 0-.5-.1-.7Z"
      />
    </svg>
    <q-tooltip>{{ t(whatsappUrl ? 'contact.whatsapp' : 'contact.whatsappPending') }}</q-tooltip>
  </q-btn>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { contact } from '@/constants/contact';
const { t } = useI18n({ useScope: 'global' });
const whatsappUrl = computed(() =>
  /^\d{8,15}$/.test(contact.whatsapp)
    ? 'https://wa.me/' +
      contact.whatsapp +
      '?text=' +
      encodeURIComponent(t('contact.whatsappMessage'))
    : '',
);
</script>
<style scoped>
.whatsapp-float {
  position: fixed;
  right: max(24px, env(safe-area-inset-right, 0px));
  bottom: calc(136px + env(safe-area-inset-bottom, 0px));
  z-index: 1900;
  width: 58px;
  height: 58px;
  color: white;
  background: #128c55;
  box-shadow: 0 6px 22px #08783d66;
  transition: transform 140ms ease-out;
}
@media (hover: hover) {
  .whatsapp-float:hover {
    transform: translateY(-4px) scale(1.06);
  }
}
@media (prefers-reduced-motion: reduce) {
  .whatsapp-float {
    transition: none;
  }
  .whatsapp-float:hover {
    transform: none;
  }
}
</style>
