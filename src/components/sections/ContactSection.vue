<template>
  <section id="contact" class="portfolio-content-section" aria-labelledby="contact-title">
    <div class="portfolio-panel contact-panel row items-center q-col-gutter-lg">
      <div class="col-12 col-md-7" data-reveal>
        <h2 id="contact-title" class="section-heading">
          <q-icon name="alternate_email" /> {{ t('contact.heading') }}
        </h2>
        <p class="section-subtitle">{{ t('contact.description') }}</p>
        <div class="row q-col-gutter-sm">
          <div class="col-6 col-sm-3">
            <a
              class="contact-link column items-center justify-center"
              :href="contact.github"
              target="_blank"
              rel="noopener noreferrer"
            >
              <PortfolioVisualIcon name="github" /><strong>GitHub</strong>
              <span class="contact-link__hint">@osirissoler</span>
            </a>
          </div>
          <div class="col-6 col-sm-3">
            <a
              v-if="contact.linkedin"
              class="contact-link column items-center justify-center"
              :href="contact.linkedin"
              target="_blank"
              rel="noopener noreferrer"
            >
              <PortfolioVisualIcon name="linkedin" /><strong>LinkedIn</strong>
              <span class="contact-link__hint">{{ t('contact.linkedinProfile') }}</span>
            </a>
            <div v-else class="contact-link column items-center justify-center" aria-disabled="true">
              <PortfolioVisualIcon name="linkedin" /><strong>LinkedIn</strong>
              <span class="contact-link__hint">{{ t('contact.soon') }}</span>
            </div>
          </div>
          <div class="col-6 col-sm-3">
            <q-btn
              flat
              no-caps
              class="contact-link full-width"
              :disable="!contact.email"
              :href="contact.email ? 'mailto:' + contact.email : undefined"
            >
              <div class="column items-center q-gutter-xs">
                <PortfolioVisualIcon name="email" /><strong>{{ t('contact.email') }}</strong>
                <span class="contact-link__hint">{{
                  t(contact.email ? 'contact.writeMessage' : 'contact.soon')
                }}</span>
              </div>
            </q-btn>
          </div>
          <div class="col-6 col-sm-3">
            <q-btn flat no-caps class="contact-link full-width" @click="documentsOpen = true">
              <div class="column items-center q-gutter-xs">
                <PortfolioVisualIcon name="cv" /><strong>{{ t('contact.cv') }}</strong>
                <span class="contact-link__hint"
                  >PDF · {{ documentLanguage === 'es' ? 'ES' : 'EN' }}</span
                >
              </div>
            </q-btn>
          </div>
        </div>
        <div class="project-cta q-mt-lg">
          <h3>{{ t('contact.projectTitle') }}</h3>
          <p>{{ t('contact.projectDescription') }}</p>
          <q-btn
            unelevated
            no-caps
            color="primary"
            icon="rocket_launch"
            :label="t('contact.startProject')"
            :href="projectContactUrl"
            target="_blank"
            rel="noopener noreferrer"
          />
        </div>
        <p class="section-subtitle q-mt-md">{{ t('contact.pending') }}</p>
      </div>
      <div class="col-12 col-md-5" data-reveal>
        <ContactOrbit />
      </div>
    </div>
    <q-dialog v-model="documentsOpen">
      <q-card class="email-card q-pa-md">
        <q-card-section class="row items-center justify-between">
          <div class="text-h6">{{ t('contact.documentsTitle') }}</div>
          <q-btn flat round icon="close" v-close-popup :aria-label="t('header.closeMenu')" />
        </q-card-section>
        <q-card-section>
          <p class="text-caption">
            {{ t('contact.documentsLanguage') }} ({{ documentLanguage.toUpperCase() }})
          </p>
          <q-list bordered separator class="rounded-borders">
            <q-item v-for="doc in documents" :key="doc.key">
              <q-item-section avatar
                ><q-icon :name="doc.icon" color="primary" size="30px"
              /></q-item-section>
              <q-item-section>
                <q-item-label>{{ t('contact.' + doc.label) }}</q-item-label>
                <q-item-label caption>PDF · {{ documentLanguage.toUpperCase() }}</q-item-label>
              </q-item-section>
              <q-item-section side>
                <q-btn
                  v-if="documentUrl(doc.key)"
                  flat
                  round
                  icon="download"
                  :aria-label="t('contact.downloadDocument') + ': ' + t('contact.' + doc.label)"
                  :href="documentUrl(doc.key)"
                  target="_blank"
                  rel="noopener noreferrer"
                />
                <q-btn v-else flat no-caps :label="t('contact.soon')" disable />
              </q-item-section>
            </q-item>
          </q-list>
        </q-card-section>
      </q-card>
    </q-dialog>
    <footer class="row items-center justify-between q-py-lg q-gutter-sm footer">
      <span>© {{ year }} Osiris Soler</span>
      <q-btn flat no-caps icon="keyboard_arrow_up" :label="t('contact.top')" :to="'/'" />
    </footer>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import ContactOrbit from '@/components/ContactOrbit.vue';
import { contact } from '@/constants/contact';
import PortfolioVisualIcon from '@/components/PortfolioVisualIcon.vue';
const { t, locale } = useI18n({ useScope: 'global' });
const documentsOpen = ref(false);
const projectContactUrl = computed(() =>
  /^\d{8,15}$/.test(contact.whatsapp)
    ? 'https://wa.me/' +
      contact.whatsapp +
      '?text=' +
      encodeURIComponent(t('contact.projectMessage'))
    : 'mailto:' +
      contact.email +
      '?subject=' +
      encodeURIComponent(t('contact.projectSubject')) +
      '&body=' +
      encodeURIComponent(t('contact.projectMessage')),
);
const documentLanguage = computed(() =>
  locale.value.toLowerCase().startsWith('es') ? 'es' : 'en',
);
const documents = [
  { key: 'cv', label: 'resume', icon: 'description' },
  { key: 'coverLetter', label: 'coverLetter', icon: 'article' },
] as const;
function documentUrl(key: keyof typeof contact.documents) {
  const id = contact.documents[key][documentLanguage.value];
  return id ? 'https://drive.google.com/uc?export=download&id=' + encodeURIComponent(id) : '';
}
const year = new Date().getFullYear();
</script>

<style scoped lang="scss">
.contact-panel {
  margin: 0;
  padding: clamp(16px, 3vw, 32px);
  background: linear-gradient(
    120deg,
    color-mix(in srgb, #7c3aed 18%, var(--portfolio-glass)),
    var(--portfolio-glass)
  );
}
.project-cta {
  padding: 18px;
  border: 1px solid var(--portfolio-section-line);
  border-radius: 14px;
  background: var(--portfolio-glass);
}
.project-cta h3 {
  margin: 0 0 8px;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.4;
}
.project-cta p {
  margin: 0 0 14px;
  color: var(--portfolio-muted);
}
.footer {
  color: var(--portfolio-muted);
  font-size: 0.85rem;
}

.contact-link {
  min-height: 132px;
  min-width: 0;
  overflow-wrap: anywhere;
  height: 100%;
  gap: 8px;
  padding: 14px 8px;
  text-align: center;
  border-radius: 14px;
  color: var(--portfolio-text);
  background: var(--portfolio-glass);
  text-decoration: none;
  transition: transform 120ms ease-out;
}
.contact-link__hint {
  font-size: 0.75rem;
  color: var(--portfolio-muted);
}
@media (hover: hover) and (pointer: fine) {
  a.contact-link:hover {
    transform: translateY(-4px) scale(1.03);
  }
}
@media (prefers-reduced-motion: reduce) {
  .contact-link {
    transition: none;
  }
  a.contact-link:hover {
    transform: none;
  }
}
.email-card {
  width: min(520px, 95vw);
  background: var(--portfolio-header);
  color: var(--portfolio-text);
}
</style>
