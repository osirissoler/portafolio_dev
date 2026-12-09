<template>
  <section  :id="mobile ? 'mobile-projects' : 'projects'" :aria-labelledby="mobile ? 'mobile-title' : 'featured-title'" class="featured-projects">
    <div class="row items-center justify-between q-col-gutter-sm" data-reveal>
      <div class="col-12 col-sm">
        <h2  :id="mobile ? 'mobile-title' : 'featured-title'" class="featured-title row items-center no-wrap">
          <q-icon :name="mobile ? 'smartphone' : 'grid_view'" class="featured-icon" />
          <span>{{ t(mobile ? 'featured.mobileTitle' : 'featured.title') }} <span class="featured-accent">{{ t(mobile ? 'featured.mobileAccent' : 'featured.titleAccent') }}</span></span>
        </h2>
        <p class="featured-subtitle">{{ t(mobile ? 'featured.mobileSubtitle' : 'featured.subtitle') }}</p>
      </div>
      <div class="col-auto row items-center no-wrap q-gutter-sm">
        <q-btn
          round
          flat
          icon="chevron_left"
          :aria-label="t('featured.previous')"
          :disable="!canScrollBack"
          @click="scrollCards(-1)"
        />
        <q-btn
          round
          flat
          icon="chevron_right"
          :aria-label="t('featured.next')"
          :disable="!canScrollForward"
          @click="scrollCards(1)"
        />
      </div>
    </div>

    <div
      ref="track"
      class="featured-track row no-wrap"
      tabindex="0"
      role="region"
      :aria-label="t(mobile ? 'featured.mobileCarousel' : 'featured.carousel')"
      @scroll.passive="updateScroll"
    >
      <div v-for="project in projects" :key="project.id" class="featured-slide" :class="{ 'featured-slide--mobile': mobile }" data-reveal>
        <FeaturedProjectCard :project="project" @open="openProject(project)" />
      </div>
    </div>
    <ProjectDetailsDialog v-if="selectedProject" :key="selectedProject.id" v-model="dialogOpen" :project="selectedProject" />
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { featuredProjects, mobileProjects, type FeaturedProject } from '@/constants/featured-projects';
import ProjectDetailsDialog from '@/components/projects/ProjectDetailsDialog.vue';
import FeaturedProjectCard from '@/components/projects/FeaturedProjectCard.vue';

const props = defineProps<{ mobile?: boolean }>();
const projects = computed(() => props.mobile ? mobileProjects : featuredProjects);
const { t } = useI18n({ useScope: 'global' });
const selectedProject = ref<FeaturedProject | null>(null);
const dialogOpen = ref(false);
function openProject(project: FeaturedProject) {
  selectedProject.value = project;
  dialogOpen.value = true;
}
const track = ref<HTMLElement | null>(null);
const canScrollBack = ref(false);
const canScrollForward = ref(false);
let observer: ResizeObserver | undefined;

function updateScroll() {
  const el = track.value;
  if (!el) return;
  canScrollBack.value = el.scrollLeft > 2;
  canScrollForward.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
}

function scrollCards(direction: number) {
  const el = track.value;
  if (!el) return;
  const slide = el.querySelector<HTMLElement>('.featured-slide');
  const step = (slide?.getBoundingClientRect().width ?? 260) + 16;
  el.scrollBy({
    left: step * direction,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });
}

onMounted(() => {
  updateScroll();
  if (track.value) {
    observer = new ResizeObserver(updateScroll);
    observer.observe(track.value);
  }
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<style scoped lang="scss">
.featured-projects {
  padding-bottom: 30px;
}

.featured-title {
  gap: 10px;
  margin: 0;
  font-size: clamp(1.5rem, 2.4vw, 2.1rem);
  font-weight: 800;
  line-height: 1.2;
}

.featured-icon {
  color: var(--portfolio-active);
  font-size: 1.1em;
}

.featured-accent {
  color: var(--portfolio-active);
  background: var(--portfolio-name-gradient);
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.featured-subtitle {
  margin: 5px 0 0;
  font-size: 0.95rem;
  color: var(--portfolio-muted);
}

.featured-track {
  gap: 16px;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 16px 8px 20px;
  scroll-padding-inline: 8px;
  scroll-snap-type: x proximity;
  scrollbar-width: thin;
  scrollbar-color: #8b5cf6 transparent;
  overscroll-behavior-inline: contain;
}

.featured-slide {
  flex: 0 0 calc((100% - 64px) / 5);
  min-width: 220px;
  scroll-snap-align: start;
}

@media (max-width: $breakpoint-md-max) {
  .featured-slide {
    flex-basis: calc((100% - 48px) / 4);
  }
}

@media (max-width: $breakpoint-sm-max) {
  .featured-slide {
    flex-basis: calc((100% - 32px) / 3);
  }
}

@media (max-width: $breakpoint-xs-max) {
  .featured-slide {
    flex-basis: 82%;
    min-width: 0;
    max-width: 300px;
  }
}

.featured-slide--mobile { flex-basis: calc((100% - 64px) / 5); }
@media (max-width: $breakpoint-md-max) { .featured-slide--mobile { flex-basis: calc((100% - 48px) / 4); } }
@media (max-width: $breakpoint-sm-max) { .featured-slide--mobile { flex-basis: calc((100% - 32px) / 3); } }
@media (max-width: $breakpoint-xs-max) { .featured-slide--mobile { flex-basis: 82%; } }
</style>
