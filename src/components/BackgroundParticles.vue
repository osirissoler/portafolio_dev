<template>
  <canvas ref="canvas" class="background-particles" aria-hidden="true" />
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar';
import { onMounted, onBeforeUnmount, ref, watch } from 'vue';

interface Particle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  phase: number;
  color: number;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  length: number;
  color: number;
}

const canvas = ref<HTMLCanvasElement | null>(null);
const $q = useQuasar();
let ctx: CanvasRenderingContext2D | null = null;
let width = 0;
let height = 0;
let frame = 0;
let last = 0;
let elapsed = 0;
let nextMeteor = 1;
let burstRemaining = 0;
let motion: MediaQueryList | undefined;
let particles: Particle[] = [];
let meteors: Meteor[] = [];

const darkPalette = ['192,132,252', '96,165,250', '103,232,249', '241,245,249'];
const lightPalette = ['91,33,182', '29,78,216', '14,116,144', '79,70,229'];
const random = (min: number, max: number) => min + Math.random() * (max - min);

function resize() {
  const element = canvas.value;
  if (!element || !ctx) return;
  width = element.clientWidth;
  height = element.clientHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
  element.width = Math.round(width * ratio);
  element.height = Math.round(height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.min(width < 600 ? 45 : 125, Math.max(22, Math.round(width * height / 10500)));
  particles = Array.from({ length: count }, () => ({
    x: random(0, width),
    y: random(0, height),
    radius: random(0.9, 2.6),
    vx: random(-8, 13),
    vy: random(7, 24),
    phase: random(0, Math.PI * 2),
    color: Math.floor(random(0, 4)),
  }));
  meteors = [];
  draw(0);
}

function spawnMeteor() {
  const sideways = Math.random() < 0.35;
  const direction = Math.random() < 0.5 ? -1 : 1;
  const speed = random(220, 380);
  meteors.push({
    x: random(width * 0.08, width * 0.92),
    y: random(height * 0.04, height * 0.65),
    vx: direction * speed * (sideways ? 0.92 : 0.46),
    vy: speed * (sideways ? 0.25 : 0.88),
    age: 0,
    life: random(0.9, 1.6),
    length: random(55, width < 600 ? 100 : 165),
    color: Math.floor(random(0, 4)),
  });
}

function draw(dt: number) {
  const context = ctx;
  if (!context) return;
  context.clearRect(0, 0, width, height);
  const dark = $q.dark.isActive;
  const palette = dark ? darkPalette : lightPalette;

  for (const p of particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.x < -5) p.x = width + 5;
    if (p.x > width + 5) p.x = -5;
    if (p.y > height + 5) p.y = -5;

    const color = palette[p.color] ?? palette[0];
    const alpha = (0.56 + 0.28 * Math.sin(elapsed * 1.5 + p.phase)) * (dark ? 0.95 : 1.12);
    context.fillStyle = 'rgba(' + color + ',' + alpha + ')';
    context.beginPath();
    context.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    context.fill();
    if (p.radius > 1.6) {
      context.fillStyle = 'rgba(' + color + ',' + alpha * 0.14 + ')';
      context.beginPath();
      context.arc(p.x, p.y, p.radius * 2.5, 0, Math.PI * 2);
      context.fill();
    }
  }

  for (const star of meteors) {
    star.age += dt;
    star.x += star.vx * dt;
    star.y += star.vy * dt;
    const fade = Math.max(0, Math.sin(Math.PI * Math.min(1, star.age / star.life)));
    const alpha = fade * (dark ? 0.95 : 1);
    const speed = Math.hypot(star.vx, star.vy);
    const tx = star.x - star.vx / speed * star.length;
    const ty = star.y - star.vy / speed * star.length;
    const color = palette[star.color] ?? palette[0];
    const gradient = context.createLinearGradient(tx, ty, star.x, star.y);
    gradient.addColorStop(0, 'rgba(' + color + ',0)');
    gradient.addColorStop(1, 'rgba(' + color + ',' + alpha + ')');
    context.strokeStyle = gradient;
    context.lineWidth = dark ? 2.4 : 3;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(tx, ty);
    context.lineTo(star.x, star.y);
    context.stroke();
    context.fillStyle = 'rgba(' + color + ',' + alpha + ')';
    context.beginPath();
    context.arc(star.x, star.y, dark ? 2.6 : 3.2, 0, Math.PI * 2);
    context.fill();
  }
  meteors = meteors.filter((star) => star.age < star.life);
}

function tick(now: number) {
  frame = 0;
  const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
  last = now;
  elapsed += dt;
  if (elapsed >= nextMeteor) {
    if (!burstRemaining) burstRemaining = Math.floor(random(4, 8));
    spawnMeteor();
    burstRemaining--;
    nextMeteor = elapsed + (burstRemaining ? random(0.12, 0.35) : random(1.2, 2.8));
  }
  draw(dt);
  frame = window.requestAnimationFrame(tick);
}

function syncMotion() {
  if (frame) window.cancelAnimationFrame(frame);
  frame = 0;
  last = 0;
  if (document.hidden || motion?.matches) {
    meteors = [];
    draw(0);
    return;
  }
  frame = window.requestAnimationFrame(tick);
}

watch(() => $q.dark.isActive, () => draw(0));

onMounted(() => {
  ctx = canvas.value?.getContext('2d') ?? null;
  if (!ctx) return;
  motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  resize();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', syncMotion);
  motion.addEventListener('change', syncMotion);
  syncMotion();
});

onBeforeUnmount(() => {
  if (frame) window.cancelAnimationFrame(frame);
  window.removeEventListener('resize', resize);
  document.removeEventListener('visibilitychange', syncMotion);
  motion?.removeEventListener('change', syncMotion);
});
</script>

<style scoped>
.background-particles {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
}
</style>
