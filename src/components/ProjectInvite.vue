<template>
  <transition name="project-invite">
    <aside v-if="visible && !suppressed" class="project-invite" :aria-label="t('contact.projectTitle')">
      <div class="invite-top">
        <span class="invite-icon"><q-icon name="rocket_launch" size="24px" /></span>
        <q-btn flat round dense icon="close" :aria-label="t('contact.dismissInvite')" @click="dismiss" />
      </div>
      <h2>{{ t('contact.projectTitle') }}</h2>
      <p>{{ t('contact.projectDescription') }}</p>
      <q-btn unelevated no-caps class="invite-action full-width" icon-right="arrow_forward" :label="t('contact.startProject')" :href="projectUrl" target="_blank" rel="noopener noreferrer" />
    </aside>
  </transition>
</template>

<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { contact } from '@/constants/contact';

defineProps<{ suppressed?: boolean }>();
const { t } = useI18n({ useScope: 'global' });
const visible = ref(false);
const storageKey = 'portfolio-project-invite-dismissed';
let timer: ReturnType<typeof setTimeout> | undefined;
let contactObserver: IntersectionObserver | undefined;
let contactInView = false;
let observedContact: HTMLElement | null = null;
let mutationObserver: MutationObserver | undefined;
function observeContact() {
  const section = document.getElementById('contact');
  if (section === observedContact) return;
  contactObserver?.disconnect();
  observedContact = section;
  contactInView = false;
  if (!section || !('IntersectionObserver' in window)) return;
  contactObserver = new IntersectionObserver(([entry]) => {
    const inside = !!entry?.isIntersecting;
    if (inside && !contactInView && !visible.value) {
      if (timer !== undefined) clearTimeout(timer);
      visible.value = true;
    }
    contactInView = inside;
  }, { rootMargin: '-15% 0px -20% 0px', threshold: 0 });
  contactObserver.observe(section);
}
const projectUrl = computed(() => /^\d{8,15}$/.test(contact.whatsapp)
  ? 'https://wa.me/' + contact.whatsapp + '?text=' + encodeURIComponent(t('contact.projectMessage'))
  : 'mailto:' + contact.email + '?subject=' + encodeURIComponent(t('contact.projectSubject')) + '&body=' + encodeURIComponent(t('contact.projectMessage')));
function dismiss() {
  visible.value = false;
  try { sessionStorage.setItem(storageKey, '1'); } catch { /* session storage unavailable */ }
}
onMounted(() => {
  let dismissed = false;
  try { dismissed = sessionStorage.getItem(storageKey) === '1'; } catch { /* session storage unavailable */ }
  if (!dismissed) timer = setTimeout(() => { visible.value = true; }, 6500);
  observeContact();
  mutationObserver = new MutationObserver(observeContact);
  mutationObserver.observe(document.body, { childList: true, subtree: true });
});
onBeforeUnmount(() => {
  if (timer !== undefined) clearTimeout(timer);
  contactObserver?.disconnect();
  mutationObserver?.disconnect();
});
</script>

<style scoped lang="scss">
.project-invite {
  position: fixed;
  left: max(20px, env(safe-area-inset-left, 0px));
  bottom: calc(76px + env(safe-area-inset-bottom, 0px));
  z-index: 1800;
  width: min(300px, calc(100vw - 112px));
  box-sizing: border-box;
  padding: 15px;
  border: 1px solid var(--portfolio-section-line);
  border-radius: 17px;
  color: var(--portfolio-text);
  background: linear-gradient(145deg, color-mix(in srgb, #7c3aed 13%, var(--portfolio-header)), var(--portfolio-header));
  box-shadow: 0 8px 28px #080c182e;
}
.invite-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.invite-icon { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 12px; background: #7c3aed20; color: var(--portfolio-active); }
.project-invite h2 { font-size: 1.02rem; line-height: 1.35; margin: 0 0 6px; font-weight: 800; }
.project-invite p { font-size: .8rem; line-height: 1.5; margin: 0 0 12px; color: var(--portfolio-muted); }
.invite-action { background: linear-gradient(110deg, #6d28d9, #2563eb); color: white; border-radius: 9px; }
.project-invite-enter-active, .project-invite-leave-active { transition: opacity .25s ease, transform .25s ease; }
.project-invite-enter-from, .project-invite-leave-to { opacity: 0; transform: translateY(12px); }
@media (max-width: 599px) {
  .project-invite { left: max(12px, env(safe-area-inset-left, 0px)); padding: 11px; width: min(260px, calc(100vw - 108px)); }
  .project-invite p { font-size: .75rem; }
}
@media (prefers-reduced-motion: reduce) {
  .project-invite-enter-active, .project-invite-leave-active { transition: none; }
}
</style>
