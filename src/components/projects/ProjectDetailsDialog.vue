<template>
  <q-dialog v-model="open" transition-show="scale" transition-hide="fade">
    <q-card class="project-dialog" :style="{ '--project-accent': project.color }">
      <q-card-section class="row items-center no-wrap dialog-header">
        <img
          v-if="details.cover && !coverFailed"
          :src="projectImageUrl(project.id, details.cover)"
          @error="coverFailed = true"
          class="dialog-logo"
          alt=""
        />
        <q-icon v-else :name="project.icon" size="32px" class="dialog-accent" />
        <div class="col q-ml-md">
          <div class="text-caption">{{ t('featured.categories.' + project.category) }}</div>
          <h2 class="dialog-title">{{ title }}</h2>
        </div>
        <q-btn flat round icon="close" :aria-label="t('featured.closeDetails')" v-close-popup />
      </q-card-section>
      <q-card-section class="dialog-body">
        <div class="project-content-grid">
          <div class="gallery-column">
            <div
              v-if="availableImages.length"
              class="gallery-frame"
              @keydown.left.prevent="move(-1)"
              @keydown.right.prevent="move(1)"
            >
              <q-carousel
                v-model="active"
                animated
                swipeable
                :arrows="availableImages.length > 1"
                :infinite="availableImages.length > 1"
                :height="
                  isMobileProject(project.id)
                    ? 'clamp(220px, 45dvh, 420px)'
                    : 'clamp(180px, 42dvh, 370px)'
                "
                class="project-carousel"
                :class="{ 'mobile-carousel': isMobileProject(project.id) }"
                prev-icon="chevron_left"
                next-icon="chevron_right"
              >
                <q-carousel-slide
                  v-for="image in availableImages"
                  :key="image.file"
                  :name="image.file"
                  class="gallery-slide q-pa-none"
                >
                  <img
                    :src="projectImageUrl(project.id, image.file)"
                    :alt="imageLabel(image)"
                    @error="markFailed(image.file)"
                  />
                </q-carousel-slide>
              </q-carousel>
            </div>
            <div v-else class="gallery-frame gallery-reserved column flex-center text-center">
              <q-icon name="lock_outline" size="48px" class="dialog-accent" />
              <template v-if="!checkingImages">
                <strong>{{ t('featured.restrictedPreviewTitle') }}</strong>
                <p>{{ t('featured.restrictedPreviewText') }}</p>
              </template>
              <q-spinner v-else color="primary" size="24px" />
            </div>
            <template v-if="availableImages.length">
              <div class="row items-center justify-between q-mt-sm">
                <span class="text-caption"
                  >{{ currentIndex + 1 }} / {{ availableImages.length }}</span
                >
                <q-btn
                  flat
                  no-caps
                  dense
                  icon="fullscreen"
                  :label="t('featured.enlarge')"
                  @click="zoom = true"
                />
              </div>
              <div ref="thumbnailTrack" class="thumbnail-track project-scroll row no-wrap q-mt-sm">
                <button
                  v-for="image in availableImages"
                  :key="image.file"
                  type="button"
                  class="thumbnail"
                  :class="{ 'thumbnail--active': active === image.file }"
                  :aria-label="imageLabel(image)"
                  :aria-pressed="active === image.file"
                  @click="active = image.file"
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    :src="projectImageUrl(project.id, image.file)"
                    alt=""
                    @error="markFailed(image.file)"
                  />
                  <span>{{ imageLabel(image) }}</span>
                </button>
              </div>
            </template>
          </div>
          <div class="description-column">
            <div
              class="description-scroll project-scroll"
              ref="descriptionScroll"
              tabindex="0"
              role="region"
              :aria-label="t('featured.descriptionTitle')"
            >
              <h3 class="detail-heading">{{ t('featured.descriptionTitle') }}</h3>
              <div v-if="details.components?.length" class="project-components q-mb-md">
                <h4 class="feature-heading">{{ t('featured.componentsTitle') }}</h4>
                <div class="project-components-grid">
                  <div
                    v-for="component in details.components"
                    :key="component.key"
                    class="project-component"
                  >
                    <q-icon :name="component.icon" size="21px" class="dialog-accent" />
                    <span>{{ t('featured.componentLabels.' + component.key) }}</span>
                  </div>
                </div>
              </div>
              <p v-else class="detail-copy">
                {{ t('featured.items.' + project.id + '.description') }}
              </p>
              <p class="detail-copy">{{ t('featured.projectDetails.' + project.id) }}</p>
              <div
                v-for="section in details.descriptionSections ?? []"
                :key="section"
                class="q-mt-md"
              >
                <h4 class="feature-heading">
                  {{ t('featured.systemSections.' + project.id + '.' + section + '.title') }}
                </h4>
                <p class="detail-copy">
                  {{ t('featured.systemSections.' + project.id + '.' + section + '.body') }}
                </p>
              </div>
              <h3 class="detail-heading q-mt-lg">{{ t('featured.technologiesTitle') }}</h3>
              <div v-if="details.technologies.length" class="project-technology-grid">
                <div
                  v-for="technology in details.technologies"
                  :key="technology"
                  class="project-technology-item"
                >
                  <TechnologyLogo :name="technology" compact />
                </div>
              </div>
              <p v-else class="detail-copy">{{ t('featured.technologiesPending') }}</p>
              <template v-if="details.technologiesToConfirm?.length">
                <h4 class="feature-heading q-mt-md">{{ t('featured.technologiesReviewTitle') }}</h4>
                <p class="detail-copy text-caption">{{ t('featured.technologiesReviewNote') }}</p>
                <div class="project-technology-grid">
                  <div
                    v-for="technology in details.technologiesToConfirm"
                    :key="technology"
                    class="project-technology-item"
                  >
                    <TechnologyLogo :name="technology" compact />
                  </div>
                </div>
              </template>
              <div v-if="availableImages.length" class="project-disclaimer q-mt-lg">
                {{ t('featured.galleryNotice') }}
              </div>
            </div>
          </div>
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
  <q-dialog v-model="zoom" maximized>
    <q-card class="zoom-card column">
      <q-toolbar
        ><q-toolbar-title>{{ title }}</q-toolbar-title
        ><q-btn flat round icon="close" v-close-popup :aria-label="t('featured.closeDetails')"
      /></q-toolbar>
      <div class="zoom-content col relative-position flex flex-center">
        <img
          v-if="availableImages.length && !failed[active]"
          :src="projectImageUrl(project.id, active)"
          :alt="title"
          @error="markFailed(active)"
        />
        <div v-else class="column items-center q-gutter-sm">
          <q-icon name="image" size="48px" /><span>{{ t('featured.restrictedPreviewText') }}</span>
        </div>
        <q-btn
          class="zoom-prev"
          round
          color="dark"
          icon="chevron_left"
          :aria-label="t('featured.previous')"
          @click="move(-1)"
        />
        <q-btn
          class="zoom-next"
          round
          color="dark"
          icon="chevron_right"
          :aria-label="t('featured.next')"
          @click="move(1)"
        />
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import TechnologyLogo from '@/components/TechnologyLogo.vue';
import {
  isMobileProject,
  projectDetails,
  projectImageUrl,
  type FeaturedProject,
} from '@/constants/featured-projects';

const props = defineProps<{ project: FeaturedProject }>();
const open = defineModel<boolean>({ required: true });
const { t } = useI18n({ useScope: 'global' });
const details = computed(() => projectDetails[props.project.id]);
const title = computed(() => t('featured.items.' + props.project.id + '.title'));
const active = ref(details.value.images[0]?.file ?? 'cover.png');
const failed = ref<Record<string, boolean>>({});
const coverFailed = ref(false);
const checkingImages = ref(true);
const loadedImages = ref<string[]>([]);
const availableImages = computed(() =>
  details.value.images.filter(
    (image) => loadedImages.value.includes(image.file) && !failed.value[image.file],
  ),
);
let probeVersion = 0;
function markFailed(file: string) {
  failed.value[file] = true;
  if (active.value === file) active.value = availableImages.value[0]?.file ?? '';
  if (!availableImages.value.length) zoom.value = false;
}
async function probeImages() {
  const version = ++probeVersion;
  checkingImages.value = true;
  loadedImages.value = [];
  failed.value = {};
  const results = await Promise.all(
    details.value.images.map(
      (image) =>
        new Promise<string | null>((resolve) => {
          const probe = new Image();
          probe.onload = () => resolve(image.file);
          probe.onerror = () => resolve(null);
          probe.src = projectImageUrl(props.project.id, image.file);
        }),
    ),
  );
  if (version !== probeVersion) return;
  loadedImages.value = results.filter((file): file is string => file !== null);
  active.value = availableImages.value[0]?.file ?? '';
  checkingImages.value = false;
}
const zoom = ref(false);
const thumbnailTrack = ref<HTMLElement | null>(null);
const descriptionScroll = ref<HTMLElement | null>(null);
watch(active, async () => {
  await nextTick();
  const track = thumbnailTrack.value;
  const selected = track?.querySelector<HTMLElement>('.thumbnail--active');
  if (!track || !selected) return;
  const outer = track.getBoundingClientRect();
  const inner = selected.getBoundingClientRect();
  if (inner.left < outer.left) track.scrollLeft += inner.left - outer.left - 8;
  else if (inner.right > outer.right) track.scrollLeft += inner.right - outer.right + 8;
});
const currentIndex = computed(() =>
  availableImages.value.findIndex((image) => image.file === active.value),
);
function imageLabel(image: { file: string; key: string }) {
  const suffix = image.key === 'module' ? ' ' + image.file.match(/\d+/)?.[0] : '';
  return t('featured.galleryLabels.' + image.key) + suffix;
}
function move(direction: number) {
  const images = availableImages.value;
  if (!images.length) return;
  const index = (currentIndex.value + direction + images.length) % images.length;
  const image = images[index];
  if (image) active.value = image.file;
}
watch(
  open,
  (visible) => {
    if (visible) {
      active.value = details.value.images[0]?.file ?? 'cover.png';
      coverFailed.value = false;
      void probeImages();
      void nextTick(() => {
        if (descriptionScroll.value) descriptionScroll.value.scrollTop = 0;
        if (thumbnailTrack.value) thumbnailTrack.value.scrollLeft = 0;
      });
    } else {
      ++probeVersion;
      zoom.value = false;
    }
  },
  { immediate: true },
);
</script>

<style scoped lang="scss">
.project-dialog {
  width: 1240px;
  max-width: min(92vw, 1240px);
  max-height: min(84dvh, 720px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--portfolio-header);
  color: var(--portfolio-text);
  border: 1px solid var(--portfolio-section-line);
  border-radius: 20px;
  --modal-scroll-thumb: #8050cf;
  --modal-scroll-end: #3974cb;
  --modal-scroll-track: transparent;
}
:global(body.body--dark) .project-dialog {
  --modal-scroll-thumb: #ac79ed;
  --modal-scroll-end: #6098ed;
  --modal-scroll-track: transparent;
}
.dialog-header {
  flex-shrink: 0;
  padding: 16px 22px;
  background: color-mix(in srgb, var(--project-accent) 9%, var(--portfolio-header));
}
.dialog-title {
  font-size: clamp(1.25rem, 2.4vw, 1.8rem);
  line-height: 1.2;
  font-weight: 800;
  margin: 4px 0 0;
}
.dialog-logo {
  width: 58px;
  height: 58px;
  object-fit: contain;
  border-radius: 8px;
}
.feature-heading {
  font-size: 0.98rem;
  line-height: 1.4;
  margin: 0 0 6px;
  font-weight: 700;
}
.dialog-accent {
  color: var(--project-accent);
}
.dialog-body {
  padding: 20px 22px;
  min-height: 0;
  overflow: hidden;
}
.project-content-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  gap: 22px;
  align-items: stretch;
}
.gallery-column {
  min-width: 0;
}
.description-column {
  min-width: 0;
  min-height: 0;
  position: relative;
  border-left: 1px solid var(--portfolio-section-line);
}
.description-scroll {
  position: absolute;
  inset: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 0 13px 0 18px;
  overscroll-behavior: contain;
}
.project-scroll,
.dialog-body {
  scrollbar-width: thin;
  scrollbar-color: var(--modal-scroll-thumb) var(--modal-scroll-track);
}
.project-scroll::-webkit-scrollbar,
.dialog-body::-webkit-scrollbar {
  width: 7px;
  height: 7px;
}
.project-scroll::-webkit-scrollbar-track,
.dialog-body::-webkit-scrollbar-track,
.project-scroll::-webkit-scrollbar-track-piece,
.dialog-body::-webkit-scrollbar-track-piece,
.project-scroll::-webkit-scrollbar-corner,
.dialog-body::-webkit-scrollbar-corner {
  background: transparent;
}
.project-scroll::-webkit-scrollbar-thumb,
.dialog-body::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, var(--modal-scroll-thumb), var(--modal-scroll-end));
  border-radius: 20px;
}
.thumbnail-track::-webkit-scrollbar-thumb {
  background: linear-gradient(90deg, var(--modal-scroll-thumb), var(--modal-scroll-end));
}
.project-scroll:focus-visible {
  outline: 2px solid var(--portfolio-active);
  outline-offset: -2px;
}
@supports selector(::-webkit-scrollbar) {
  .project-scroll,
  .dialog-body {
    scrollbar-width: auto;
    scrollbar-color: auto;
  }
}
.gallery-frame {
  overflow: hidden;
  border-radius: 14px;
  background: var(--portfolio-bg);
}
.project-carousel {
  background: transparent;
}
.gallery-reserved {
  min-height: clamp(240px, 42dvh, 370px);
  padding: 28px;
  gap: 14px;
  background: color-mix(in srgb, var(--project-accent) 9%, var(--portfolio-bg));
}
.gallery-reserved strong {
  font-size: 1.1rem;
}
.gallery-reserved p {
  max-width: 380px;
  margin: 0;
  color: var(--portfolio-muted);
  line-height: 1.6;
}
.gallery-slide {
  display: flex;
  align-items: center;
  justify-content: center;
}
.gallery-slide img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.gallery-empty {
  width: 100%;
  height: 100%;
  gap: 10px;
  background: color-mix(in srgb, var(--project-accent) 9%, var(--portfolio-bg));
  color: var(--portfolio-text);
}
.thumbnail-track {
  gap: 8px;
  overflow-x: auto;
  overflow-y: hidden;
  padding-bottom: 8px;
  overscroll-behavior-inline: contain;
}
.thumbnail {
  flex: 0 0 94px;
  padding: 4px;
  border: 2px solid transparent;
  border-radius: 9px;
  background: var(--portfolio-glass);
  color: var(--portfolio-text);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-height: 75px;
}
.thumbnail--active {
  border-color: var(--project-accent);
}
.thumbnail img {
  width: 82px;
  height: 48px;
  object-fit: contain;
}
.thumbnail span {
  font-size: 0.68rem;
}
.detail-heading {
  font-size: 1.15rem;
  line-height: 1.25;
  font-weight: 700;
  margin: 0 0 12px;
}
.detail-copy {
  line-height: 1.65;
  color: var(--portfolio-muted);
}
.project-disclaimer {
  padding: 12px;
  border-radius: 10px;
  background: var(--portfolio-glass);
  font-size: 0.8rem;
}
.zoom-card {
  background: #080c18;
  color: white;
}
.zoom-content {
  min-height: 0;
  overflow: hidden;
}
.zoom-content img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
.zoom-prev,
.zoom-next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}
.zoom-prev {
  left: 12px;
}
.zoom-next {
  right: 12px;
}
@media (max-width: 900px), (max-height: 620px) {
  .project-dialog {
    max-width: min(92vw, 760px);
    max-height: 88dvh;
  }
  .dialog-body {
    overflow-y: auto;
    padding: 16px;
    overscroll-behavior: contain;
  }
  .project-content-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
  .description-column {
    border-left: 0;
    border-top: 1px solid var(--portfolio-section-line);
    padding-top: 16px;
  }
  .description-scroll {
    position: static;
    overflow: visible;
    padding: 0;
  }
  .dialog-header {
    padding: 14px 16px;
  }
}
@media (min-width: 901px) and (min-height: 621px) {
  .dialog-body {
    overflow-y: auto;
  }
}
.project-technology-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
}
.project-technology-item {
  min-width: 0;
}
@media (max-width: 420px) {
  .project-technology-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
@media (max-width: 340px) {
  .project-technology-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.project-components-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
}
.project-component {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px;
  min-width: 0;
  border: 1px solid color-mix(in srgb, var(--project-accent) 23%, transparent);
  background: color-mix(in srgb, var(--project-accent) 8%, transparent);
  border-radius: 9px;
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.3;
}
.project-component .q-icon {
  flex-shrink: 0;
}
</style>
