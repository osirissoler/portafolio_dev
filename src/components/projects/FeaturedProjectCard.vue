<template>
  <q-card
    flat
    class="project-card column no-wrap cursor-pointer"
    role="button"
    tabindex="0"
    :aria-label="t('featured.details') + ': ' + t('featured.items.' + project.id + '.title')"
    @click="emit('open')"
    @keydown.enter.prevent="emit('open')"
    @keydown.space.prevent="emit('open')"
    :style="{
      '--project-accent': project.color,
      '--project-secondary': 'secondaryColor' in project ? project.secondaryColor : project.color,
    }"
  >
    <q-card-section class="row items-center no-wrap project-card__heading">
      <div class="project-card__icon flex flex-center">
        <q-icon :name="project.icon" size="24px" />
      </div>
      <div class="col">
        <h3 class="project-card__title">{{ t('featured.items.' + project.id + '.title') }}</h3>
        <p class="project-card__description">
          {{ t('featured.items.' + project.id + '.description') }}
        </p>
      </div>
    </q-card-section>

    <div
      class="project-card__preview"
      :class="{
        'mobile-preview': isMobileProject(project.id),
        'project-card__preview--logo': !!projectDetails[project.id].cover,
      }"
    >
      <img
        v-if="!imageUnavailable"
        :src="imageSrc"
        :alt="t('featured.items.' + project.id + '.title')"
        loading="lazy"
        @error="imageUnavailable = true"
      />
      <div v-else class="project-card__placeholder column flex-center">
        <q-icon name="lock_outline" size="24px" />
        <strong>{{ t('featured.restrictedPreviewTitle') }}</strong>
        <span>{{ t('featured.restrictedPreviewShort') }}</span>
      </div>
    </div>

    <q-card-section class="row items-center q-gutter-xs project-card__tags">
      <q-chip dense class="project-card__tag">{{
        t(isMobileProject(project.id) ? 'featured.mobileTag' : 'featured.demoTag')
      }}</q-chip>
      <q-chip dense class="project-card__tag">{{
        t('featured.categories.' + project.category)
      }}</q-chip>
    </q-card-section>

    <q-space />
    <q-card-actions class="project-card__actions">
      <span class="row items-center q-gutter-xs q-pa-sm"
        ><q-icon name="visibility" size="20px" /><span>{{ t('featured.details') }}</span
        ><q-icon name="arrow_forward"
      /></span>
    </q-card-actions>
  </q-card>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import {
  isMobileProject,
  projectDetails,
  projectImageUrl,
  type FeaturedProject,
} from '@/constants/featured-projects';

const emit = defineEmits<{ open: [] }>();
const props = defineProps<{ project: FeaturedProject }>();
const { t } = useI18n({ useScope: 'global' });
const imageUnavailable = ref(false);
const imageSrc = computed(() =>
  projectImageUrl(props.project.id, projectDetails[props.project.id].cover ?? 'cover.png'),
);
</script>

<style scoped lang="scss">
.project-card {
  height: 100%;
  min-height: 290px;
  overflow: hidden;
  border: 0;
  border-radius: 16px;
  background: linear-gradient(
    145deg,
    color-mix(in srgb, var(--project-accent) 24%, transparent),
    color-mix(in srgb, var(--project-accent) 12%, var(--portfolio-glass)) 60%,
    color-mix(in srgb, var(--project-secondary) 14%, var(--portfolio-glass)) 100%
  );
  backdrop-filter: blur(8px);
  color: var(--portfolio-text);
  transition: transform 120ms ease-out;
  transition-delay: 0s;
}

:global(body.body--dark) .project-card {
  background: linear-gradient(
    145deg,
    color-mix(in srgb, var(--project-accent) 26%, var(--portfolio-glass)),
    color-mix(in srgb, var(--project-accent) 13%, var(--portfolio-glass)) 65%,
    color-mix(in srgb, var(--project-secondary) 12%, var(--portfolio-glass)) 100%
  );
}

.project-card__heading {
  gap: 10px;
  padding: 14px 12px 10px;
  align-items: flex-start;
  min-height: 106px;
}

.project-card__icon {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 10px;
  color: var(--portfolio-text);
  background: transparent;
}

.project-card__title {
  margin: 0 0 5px;
  font-size: 1rem;
  font-weight: 800;
  line-height: 1.2;
}

.project-card__description {
  margin: 0;
  font-size: 0.78rem;
  line-height: 1.35;
}

.project-card__preview {
  aspect-ratio: 16 / 9;
  margin: 0 12px;
  overflow: hidden;
  border-radius: 8px;
  background: transparent;
}

.project-card__preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.project-card__placeholder {
  height: 100%;
  gap: 8px;
  color: var(--portfolio-text);
  font-size: 0.75rem;
}

.project-card__tags {
  padding: 10px 10px 4px;
}

.project-card__tag {
  color: var(--portfolio-text);
  background: color-mix(in srgb, var(--project-accent) 20%, transparent);
  font-size: 0.7rem;
}

.project-card__actions {
  padding: 4px 8px 10px;
}

@media (hover: hover) and (pointer: fine) {
  .project-card:hover {
    transform: translateY(-5px) scale(1.035);
  }
}

@media (prefers-reduced-motion: reduce) {
  .project-card {
    transition: none;
  }

  .project-card:hover {
    transform: none;
  }
}

.mobile-preview img,
.project-card__preview--logo img {
  object-fit: contain;
}
.project-card__placeholder {
  padding: 8px;
  gap: 4px;
  text-align: center;
  background: color-mix(in srgb, var(--project-accent) 9%, var(--portfolio-glass));
}
.project-card__placeholder .q-icon {
  color: var(--project-accent);
}
.project-card__placeholder strong {
  font-size: 0.75rem;
  line-height: 1.2;
}
.project-card__placeholder span {
  color: var(--portfolio-muted);
  font-size: 0.68rem;
  line-height: 1.25;
  max-width: 220px;
}
</style>
