<template>
  <q-dialog v-model="open" :maximized="$q.screen.lt.sm" transition-show="scale" transition-hide="fade">
    <q-card class="project-dialog" :style="{ '--project-accent': project.color }">
      <q-card-section class="row items-center no-wrap dialog-header">
        <img v-if="details.cover" :src="projectImageUrl(project.id, details.cover)" class="dialog-logo" alt="" />
        <q-icon v-else :name="project.icon" size="32px" class="dialog-accent" />
        <div class="col q-ml-md">
          <div class="text-caption">{{ t('featured.categories.' + project.category) }}</div>
          <h2 class="dialog-title">{{ title }}</h2>
        </div>
        <q-btn flat round icon="close" :aria-label="t('featured.closeDetails')" v-close-popup />
      </q-card-section>
      <q-card-section class="dialog-body">
        <div class="row q-col-gutter-lg">
          <div class="col-12 col-md-7">
            <div class="gallery-frame" @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)">
              <q-carousel
                v-model="active"
                animated swipeable arrows infinite
                :height="isMobileProject(project.id) ? 'clamp(320px, 48vh, 540px)' : 'clamp(210px, 36vw, 420px)'"
                class="project-carousel" :class="{ 'mobile-carousel': isMobileProject(project.id) }"
                :prev-icon="'chevron_left'"
                :next-icon="'chevron_right'"
              >
                <q-carousel-slide v-for="image in details.images" :key="image.file" :name="image.file" class="gallery-slide q-pa-none">
                  <img v-if="!failed[image.file]" :src="projectImageUrl(project.id, image.file)" :alt="imageLabel(image)" @error="failed[image.file] = true" />
                  <div v-else class="gallery-empty column flex-center text-center">
                    <q-icon :name="project.icon" size="56px" class="dialog-accent" />
                    <strong>{{ imageLabel(image) }}</strong>
                    <span>{{ t('featured.previewPending') }}</span>
                  </div>
                </q-carousel-slide>
              </q-carousel>
            </div>
            <div class="row items-center justify-between q-mt-sm">
              <span class="text-caption">{{ currentIndex + 1 }} / {{ details.images.length }}</span>
              <q-btn flat no-caps dense icon="fullscreen" :label="t('featured.enlarge')" :disable="!!failed[active]" @click="zoom = true" />
            </div>
            <div class="thumbnail-track row no-wrap q-mt-sm">
              <button v-for="image in details.images" :key="image.file" type="button" class="thumbnail" :class="{ 'thumbnail--active': active === image.file }" :aria-label="imageLabel(image)" :aria-pressed="active === image.file" @click="active = image.file">
                <img v-if="!failed[image.file]" loading="lazy" decoding="async" :src="projectImageUrl(project.id, image.file)" alt="" @error="failed[image.file] = true" />
                <q-icon v-else name="image" size="25px" />
                <span>{{ imageLabel(image) }}</span>
              </button>
            </div>
          </div>
          <div class="col-12 col-md-5">
            <h3 class="detail-heading">{{ t('featured.descriptionTitle') }}</h3>
            <p class="detail-copy">{{ t('featured.items.' + project.id + '.description') }}</p>
            <p class="detail-copy">{{ t('featured.projectDetails.' + project.id) }}</p>
            <div v-for="section in details.descriptionSections ?? []" :key="section" class="q-mt-md">
              <h4 class="feature-heading">{{ t('featured.pharmacySections.' + section + '.title') }}</h4>
              <p class="detail-copy">{{ t('featured.pharmacySections.' + section + '.body') }}</p>
            </div>
            <div v-if="project.id === 'farmaplus'" class="row q-gutter-sm q-mt-sm">
              <q-chip dense outline color="primary">Stripe</q-chip>
              <q-chip dense outline color="primary">PayPal</q-chip>
            </div>
            <h3 class="detail-heading q-mt-lg">{{ t('featured.technologiesTitle') }}</h3>
            <div v-if="details.technologies.length" class="row q-col-gutter-sm">
              <div v-for="technology in details.technologies" :key="technology" class="col-4"><TechnologyLogo :name="technology" /></div>
            </div>
            <p v-else class="detail-copy">{{ t('featured.technologiesPending') }}</p>
            <div class="project-disclaimer q-mt-lg">{{ t('featured.galleryNotice') }}</div>
          </div>
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
  <q-dialog v-model="zoom" maximized>
    <q-card class="zoom-card column">
      <q-toolbar><q-toolbar-title>{{ title }}</q-toolbar-title><q-btn flat round icon="close" v-close-popup :aria-label="t('featured.closeDetails')" /></q-toolbar>
      <div class="zoom-content col relative-position flex flex-center">
        <img v-if="!failed[active]" :src="projectImageUrl(project.id, active)" :alt="title" @error="failed[active] = true" />
        <div v-else class="column items-center q-gutter-sm"><q-icon name="image" size="48px" /><span>{{ t('featured.previewPending') }}</span></div>
        <q-btn class="zoom-prev" round color="dark" icon="chevron_left" :aria-label="t('featured.previous')" @click="move(-1)" />
        <q-btn class="zoom-next" round color="dark" icon="chevron_right" :aria-label="t('featured.next')" @click="move(1)" />
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useQuasar } from 'quasar';
import { useI18n } from 'vue-i18n';
import TechnologyLogo from '@/components/TechnologyLogo.vue';
import { isMobileProject, projectDetails, projectImageUrl, type FeaturedProject } from '@/constants/featured-projects';

const props = defineProps<{ project: FeaturedProject }>();
const open = defineModel<boolean>({ required: true });
const $q = useQuasar();
const { t } = useI18n({ useScope: 'global' });
const details = computed(() => projectDetails[props.project.id]);
const title = computed(() => t('featured.items.' + props.project.id + '.title'));
const active = ref(details.value.images[0]?.file ?? 'cover.png');
const failed = ref<Record<string, boolean>>({});
const zoom = ref(false);
const currentIndex = computed(() => details.value.images.findIndex((image) => image.file === active.value));
function imageLabel(image: { file: string; key: string }) {
  const suffix = image.key === 'module' ? ' ' + image.file.match(/\d+/)?.[0] : '';
  return t('featured.galleryLabels.' + image.key) + suffix;
}
function move(direction: number) {
  const images = details.value.images;
  const index = (currentIndex.value + direction + images.length) % images.length;
  const image = images[index];
  if (image) active.value = image.file;
}
watch(open, (visible) => {
  if (visible) { active.value = details.value.images[0]?.file ?? 'cover.png'; failed.value = {}; }
  else zoom.value = false;
}, { immediate: true });
</script>

<style scoped lang="scss">
.project-dialog { width: 1100px; max-width: 94vw; background: var(--portfolio-header); color: var(--portfolio-text); border-radius: 20px; }
.dialog-header { padding: 20px 24px; background: color-mix(in srgb, var(--project-accent) 9%, var(--portfolio-header)); }
.dialog-title { font-size: clamp(1.25rem, 2.4vw, 1.8rem); line-height: 1.2; font-weight: 800; margin: 4px 0 0; }
.dialog-logo { width: 58px; height: 58px; object-fit: contain; border-radius: 8px; }
.feature-heading { font-size: .98rem; line-height: 1.4; margin: 0 0 6px; font-weight: 700; }
.dialog-accent { color: var(--project-accent); }
.dialog-body { padding: 24px; }
.gallery-frame { overflow: hidden; border-radius: 14px; background: var(--portfolio-bg); }
.project-carousel { aspect-ratio: 16 / 10; background: transparent; }
.gallery-slide { display: flex; align-items: center; justify-content: center; }
.gallery-slide img { width: 100%; height: 100%; object-fit: contain; }
.gallery-empty { width: 100%; height: 100%; gap: 10px; background: color-mix(in srgb, var(--project-accent) 9%, var(--portfolio-bg)); color: var(--portfolio-text); }
.thumbnail-track { gap: 8px; overflow-x: auto; padding-bottom: 8px; }
.thumbnail { flex: 0 0 94px; padding: 4px; border: 2px solid transparent; border-radius: 9px; background: var(--portfolio-glass); color: var(--portfolio-text); cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; min-height: 75px; }
.thumbnail--active { border-color: var(--project-accent); }
.thumbnail img { width: 82px; height: 48px; object-fit: contain; }
.thumbnail span { font-size: .68rem; }
.detail-heading { font-size: 1.15rem; line-height: 1.25; font-weight: 700; margin: 0 0 12px; }
.detail-copy { line-height: 1.65; color: var(--portfolio-muted); }
.project-disclaimer { padding: 12px; border-radius: 10px; background: var(--portfolio-glass); font-size: .8rem; }
.zoom-card { background: #080c18; color: white; }
.zoom-content { min-height: 0; overflow: hidden; }
.zoom-content img { max-width: 100%; max-height: 100%; object-fit: contain; }
.zoom-prev, .zoom-next { position: absolute; top: 50%; transform: translateY(-50%); }
.zoom-prev { left: 12px; }
.zoom-next { right: 12px; }
@media (max-width: $breakpoint-xs-max) {
  .project-dialog { max-width: 100vw; border-radius: 0; }
  .dialog-body { padding: 16px; }
  .project-carousel { aspect-ratio: auto; }
  .dialog-header { padding: 16px; }
}
.mobile-carousel { aspect-ratio: auto; }
</style>
