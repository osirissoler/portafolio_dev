<template>
  <section
    id="projects"
    aria-labelledby="featured-title"
    class="featured-projects"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @keydown.tab="keyboardFocus = true"
    @focusout="onFocusOut"
  >
    <div class="row items-center justify-between q-col-gutter-sm" data-reveal>
      <div class="col-12 col-sm">
        <h2 id="featured-title" class="featured-title row items-center no-wrap">
          <q-icon name="grid_view" class="featured-icon" />
          <span
            >{{ t('featured.title') }}
            <span class="featured-accent">{{ t('featured.titleAccent') }}</span></span
          >
        </h2>
        <p class="featured-subtitle">{{ t('featured.subtitle') }}</p>
      </div>
      <div class="col-auto row items-center q-gutter-sm">
        <template v-if="!showAll">
          <q-btn
            round
            flat
            :icon="paused ? 'play_arrow' : 'pause'"
            :aria-label="t(paused ? 'featured.resumeAuto' : 'featured.pauseAuto')"
            :aria-pressed="paused"
            @click="togglePause"
          />
          <q-btn
            round
            flat
            icon="chevron_left"
            :aria-label="t('featured.previous')"
            @click="scrollCards(-1)"
          />
          <q-btn
            round
            flat
            icon="chevron_right"
            :aria-label="t('featured.next')"
            @click="scrollCards(1)"
          />
        </template>
        <q-btn
          outline
          no-caps
          color="primary"
          :icon="showAll ? 'view_carousel' : 'grid_view'"
          :label="t(showAll ? 'featured.viewCarousel' : 'featured.viewAll')"
          :aria-expanded="showAll"
          aria-controls="all-projects-grid"
          @click="showAll = !showAll"
        />
      </div>
    </div>

    <div
      v-show="!showAll"
      ref="track"
      class="featured-track row no-wrap"
      tabindex="0"
      role="region"
      :aria-label="t('featured.carousel')"
      @scroll.passive="onScroll"
      @pointerdown="interacting = true"
      @wheel.passive="deferAuto"
      @keydown.left.self.prevent="scrollCards(-1)"
      @keydown.right.self.prevent="scrollCards(1)"
    >
      <div
        v-for="(project, index) in loopProjects"
        :key="index + '-' + project.id"
        class="featured-slide"
      >
        <FeaturedProjectCard
          :project="project"
          :tabindex="index >= count && index < count * 2 ? 0 : -1"
          @open="openProject(project)"
        />
      </div>
    </div>
    <div v-if="showAll" id="all-projects-grid" class="all-projects-grid">
      <FeaturedProjectCard
        v-for="project in featuredProjects"
        :key="project.id"
        :project="project"
        @open="openProject(project)"
      />
    </div>
    <ProjectDetailsDialog
      v-if="selectedProject"
      :key="selectedProject.id"
      v-model="dialogOpen"
      :project="selectedProject"
    />
  </section>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { featuredProjects, type FeaturedProject } from '@/constants/featured-projects';
import ProjectDetailsDialog from '@/components/projects/ProjectDetailsDialog.vue';
import FeaturedProjectCard from '@/components/projects/FeaturedProjectCard.vue';

const { t } = useI18n({ useScope: 'global' });
const selectedProject = ref<FeaturedProject | null>(null);
const dialogOpen = ref(false);
const showAll = ref(false);
function openProject(project: FeaturedProject) {
  selectedProject.value = project;
  dialogOpen.value = true;
}
const track = ref<HTMLElement | null>(null);
const count = featuredProjects.length;
const loopProjects = [...featuredProjects, ...featuredProjects, ...featuredProjects];
const hovered = ref(false);
const keyboardFocus = ref(false);
const interacting = ref(false);
const paused = ref(false);
let resizeObserver: ResizeObserver | undefined;
let visibilityObserver: IntersectionObserver | undefined;
let motion: MediaQueryList | undefined;
let visible = true;
let frame = 0;
let previousTime = 0;
let position = 0;
let cycle = 0;
let resumeAt = 0;
let initialized = false;
let manualTarget: number | null = null;
let writing = false;

function normalize(value: number) {
  if (cycle <= 0) return value;
  return (((value % cycle) + cycle) % cycle) + cycle;
}

function measure() {
  const el = track.value;
  if (!el) return;
  const first = el.children.item(0);
  const second = el.children.item(count);
  if (!first || !second) return;
  const oldCycle = cycle;
  cycle = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  if (cycle <= 0) return;
  position = initialized && oldCycle > 0 ? normalize((position / oldCycle) * cycle) : cycle;
  initialized = true;
  manualTarget = null;
  el.scrollLeft = position;
}

function onPointerEnter(event: PointerEvent) {
  if (event.pointerType !== 'touch') {
    hovered.value = true;
    manualTarget = null;
  }
}

function onPointerLeave(event: PointerEvent) {
  if (event.pointerType !== 'touch') {
    hovered.value = false;
    keyboardFocus.value = false;
    resumeAt = 0;
  }
}

function togglePause() {
  paused.value = !paused.value;
  manualTarget = null;
  resumeAt = 0;
}

function onFocusOut(event: FocusEvent) {
  const section = event.currentTarget as HTMLElement;
  if (!(event.relatedTarget instanceof Node && section.contains(event.relatedTarget))) {
    keyboardFocus.value = false;
  }
}

function deferAuto() {
  manualTarget = null;
  resumeAt = performance.now() + 1800;
}

function releasePointer() {
  if (!interacting.value) return;
  interacting.value = false;
  deferAuto();
}

function onScroll() {
  const el = track.value;
  if (!el || !initialized || writing) return;
  // Ignore scroll events emitted by our own frame writes (rounded on some browsers).
  if (Math.abs(el.scrollLeft - position) < 1.1) return;
  position = el.scrollLeft;
  if (!interacting.value && (position < cycle || position >= cycle * 2)) {
    position = normalize(position);
    el.scrollLeft = position;
  }
  deferAuto();
}

function scrollCards(direction: number) {
  const el = track.value;
  if (!el || cycle <= 0) return;
  const step = cycle / count;
  position = normalize(el.scrollLeft);
  el.scrollLeft = position;
  resumeAt = performance.now() + 1800;
  if (motion?.matches) {
    position = normalize(position + step * direction);
    el.scrollLeft = position;
  } else {
    manualTarget = position + step * direction;
  }
}

function animate(now: number) {
  const el = track.value;
  const dt = previousTime ? Math.min((now - previousTime) / 1000, 0.05) : 0;
  previousTime = now;
  if (
    el &&
    initialized &&
    !showAll.value &&
    !document.hidden &&
    visible &&
    !interacting.value &&
    !dialogOpen.value
  ) {
    if (manualTarget !== null) {
      const delta = manualTarget - position;
      const step =
        Math.sign(delta) * Math.min(Math.abs(delta), Math.max(1, Math.abs(delta) * dt * 12));
      position += step;
      if (Math.abs(manualTarget - position) < 1) {
        position = normalize(manualTarget);
        manualTarget = null;
      }
    } else if (
      !hovered.value &&
      !keyboardFocus.value &&
      !paused.value &&
      !motion?.matches &&
      now >= resumeAt
    ) {
      position = normalize(position + 34 * dt);
    }
    if (Math.abs(el.scrollLeft - position) >= 0.5) {
      writing = true;
      el.scrollLeft = position;
      writing = false;
    }
  }
  frame = requestAnimationFrame(animate);
}

watch(showAll, async (expanded) => {
  manualTarget = null;
  if (!expanded) {
    await nextTick();
    measure();
  }
});

onMounted(() => {
  motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  measure();
  if (track.value) {
    resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track.value);
    if ('IntersectionObserver' in window) {
      visibilityObserver = new IntersectionObserver(([entry]) => {
        visible = entry?.isIntersecting ?? false;
      });
      visibilityObserver.observe(track.value);
    }
  }
  window.addEventListener('pointerup', releasePointer);
  window.addEventListener('pointercancel', releasePointer);
  frame = requestAnimationFrame(animate);
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  resizeObserver?.disconnect();
  visibilityObserver?.disconnect();
  window.removeEventListener('pointerup', releasePointer);
  window.removeEventListener('pointercancel', releasePointer);
});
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
  scroll-snap-type: none;
  scroll-behavior: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
  overscroll-behavior-inline: contain;
}

.featured-track::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}

.all-projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 16px;
  padding: 16px 8px 20px;
}
.all-projects-grid > * {
  min-width: 0;
}

.featured-slide {
  flex: 0 0 calc((100% - 64px) / 5);
  min-width: 220px;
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
</style>
