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

interface Spacecraft {
  age: number;
  duration: number;
  direction: number;
  y: number;
  size: number;
  offsetX: number;
  offsetY: number;
  phase: number;
  nextShot: number;
}

interface Pulse { x: number; y: number; direction: number; age: number; }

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
let spacecraft: Spacecraft[] = [];
let pulses: Pulse[] = [];
let spaceEnabled = true;
let nextSpacecraft = 5;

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
  spacecraft = [];
  pulses = [];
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

function drawSpacecraft(context: CanvasRenderingContext2D, ship: Spacecraft, dt: number, dark: boolean) {
  ship.age += dt;
  const progress = ship.age / ship.duration;
  if (progress >= 1) return;
  const margin = 190;
  const travel = -margin + progress * (width + margin * 2);
  const x = (ship.direction > 0 ? travel : width - travel) - ship.direction * ship.offsetX;
  const y = ship.y + ship.offsetY + Math.sin(progress * Math.PI * 2 + ship.phase) * 10;
  if (ship.age >= ship.nextShot && x > 0 && x < width && pulses.length < 32) {
    pulses.push({ x: x + ship.direction * 22 * ship.size, y, direction: ship.direction, age: 0 });
    ship.nextShot = ship.age + random(0.8, 2.1);
  }
  context.save();
  context.translate(x, y);
  context.scale(ship.direction * ship.size, ship.size);
  context.globalAlpha = dark ? 0.95 : 0.85;
  const glow = context.createLinearGradient(-76, 0, -13, 0);
  glow.addColorStop(0, 'rgba(56,189,248,0)');
  glow.addColorStop(0.7, dark ? 'rgba(129,140,248,0.35)' : 'rgba(99,102,241,0.25)');
  glow.addColorStop(1, dark ? 'rgba(103,232,249,0.95)' : 'rgba(37,99,235,0.85)');
  context.fillStyle = glow;
  context.beginPath();
  context.moveTo(-14, -5);
  context.lineTo(-76 - Math.sin(elapsed * 15) * 7, 0);
  context.lineTo(-14, 5);
  context.closePath();
  context.fill();
  const hull = context.createLinearGradient(0, -15, 0, 15);
  hull.addColorStop(0, dark ? '#e2e8f0' : '#64748b');
  hull.addColorStop(0.5, dark ? '#94a3b8' : '#cbd5e1');
  hull.addColorStop(1, '#475569');
  context.fillStyle = hull;
  context.strokeStyle = dark ? '#c4b5fd' : '#4338ca';
  context.lineWidth = 0.9;
  context.beginPath();
  context.moveTo(23, 0);
  context.quadraticCurveTo(10, -8, -4, -8);
  context.lineTo(-18, -16);
  context.lineTo(-13, -4);
  context.lineTo(-22, -4);
  context.lineTo(-22, 4);
  context.lineTo(-13, 4);
  context.lineTo(-18, 16);
  context.lineTo(-4, 8);
  context.quadraticCurveTo(10, 8, 23, 0);
  context.closePath();
  context.fill();
  context.stroke();
  context.fillStyle = dark ? '#67e8f9' : '#0369a1';
  context.beginPath();
  context.ellipse(7, 0, 6, 3.5, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = dark ? '#e0f2fe' : '#2563eb';
  context.fillRect(-23, -3, 4, 6);
  context.restore();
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
  for (const ship of spacecraft) drawSpacecraft(context, ship, dt, dark);
  spacecraft = spacecraft.filter(ship => ship.age < ship.duration);
  for (const pulse of pulses) {
    pulse.age += dt;
    pulse.x += pulse.direction * 520 * dt;
    context.save();
    context.globalAlpha = Math.max(0, 1 - pulse.age / 0.9);
    context.strokeStyle = pulse.direction > 0 ? (dark ? '#67e8f9' : '#0369a1') : (dark ? '#f0abfc' : '#9333ea');
    context.shadowColor = context.strokeStyle;
    context.shadowBlur = dark ? 7 : 2;
    context.lineWidth = 2;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(pulse.x, pulse.y);
    context.lineTo(pulse.x - pulse.direction * 19, pulse.y);
    context.stroke();
    context.restore();
  }
  pulses = pulses.filter(pulse => pulse.age < 0.9 && pulse.x > -30 && pulse.x < width + 30);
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
  if (spaceEnabled && !spacecraft.length && elapsed >= nextSpacecraft && width > 0 && height > 0) {
    const duration = random(8, 12);
    const center = random(height * 0.3, height * 0.7);
    const size = width < 600 ? 0.55 : 0.8;
    const count = width < 600 ? 3 : 5;
    for (const direction of [1, -1]) {
      for (let i = 0; i < count; i++) {
        const rank = Math.ceil(i / 2);
        spacecraft.push({
          age: 0, duration, direction,
          y: center + direction * 16 * size, size,
          offsetX: rank * 43 * size,
          offsetY: (i % 2 ? -1 : 1) * rank * 34 * size,
          phase: i * 0.65 + direction,
          nextShot: random(1.2, 4.5),
        });
      }
    }
    nextSpacecraft = elapsed + duration + random(15, 25);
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
    spacecraft = [];
  pulses = [];
    nextSpacecraft = elapsed + 5;
    draw(0);
    return;
  }
  frame = window.requestAnimationFrame(tick);
}

function syncSpacePreference() {
  try { spaceEnabled = localStorage.getItem('portfolio-spacecraft') !== 'off'; } catch { /* retain current preference */ }
  spacecraft = [];
  pulses = [];
  nextSpacecraft = elapsed + 2;
  draw(0);
}
function onSpacePreference(event: Event) {
  if (event instanceof CustomEvent && typeof event.detail === 'boolean') {
    spaceEnabled = event.detail;
    spacecraft = [];
    pulses = [];
    nextSpacecraft = elapsed + 2;
    draw(0);
  }
}
function onStorage(event: StorageEvent) {
  if (event.key === 'portfolio-spacecraft') syncSpacePreference();
}
watch(() => $q.dark.isActive, () => draw(0));

onMounted(() => {
  ctx = canvas.value?.getContext('2d') ?? null;
  if (!ctx) return;
  motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  resize();
  syncSpacePreference();
  window.addEventListener('portfolio-spacecraft-change', onSpacePreference);
  window.addEventListener('storage', onStorage);
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', syncMotion);
  motion.addEventListener('change', syncMotion);
  syncMotion();
});

onBeforeUnmount(() => {
  if (frame) window.cancelAnimationFrame(frame);
  window.removeEventListener('resize', resize);
  window.removeEventListener('portfolio-spacecraft-change', onSpacePreference);
  window.removeEventListener('storage', onStorage);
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
