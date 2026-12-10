<template>
  <div
    class="scroll-progress"
    aria-hidden="true"
    :style="{ transform: 'scaleX(' + progress + ')' }"
  />
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
const progress = ref(0);
let frame = 0;
function update() {
  frame = 0;
  const root = document.documentElement;
  const distance = root.scrollHeight - root.clientHeight;
  progress.value = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
}
function schedule() {
  if (!frame) frame = window.requestAnimationFrame(update);
}
onMounted(() => {
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  schedule();
});
onBeforeUnmount(() => {
  window.removeEventListener('scroll', schedule);
  window.removeEventListener('resize', schedule);
  if (frame) window.cancelAnimationFrame(frame);
});
</script>

<style scoped>
.scroll-progress {
  position: fixed;
  inset: 0 0 auto;
  height: 3px;
  z-index: 3000;
  background: linear-gradient(90deg, #a855f7, #38bdf8);
  transform-origin: left center;
  pointer-events: none;
}
</style>
