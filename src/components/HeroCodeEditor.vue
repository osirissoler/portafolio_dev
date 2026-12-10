<template>
  <div ref="root" class="editor-scene" :class="{ 'editor-scene--visible': active }" aria-hidden="true">
    <div class="editor-window">
      <div class="editor-titlebar">
        <div class="editor-dots"><i></i><i></i><i></i></div>
        <span>project-service.ts</span>
        <span class="editor-language">TS</span>
      </div>
      <div class="editor-workspace">
        <div class="editor-sidebar">
          <b>EXPLORER</b>
          <span class="editor-folder">▾ src</span>
          <span class="editor-folder">　▾ services</span>
          <span class="editor-selected">　 TS project-service.ts</span>
          <span>　 TS project.types.ts</span>
          <span>　 TS project.repository.ts</span>
          <span class="editor-folder">▸ tests</span>
          <span>　 package.json</span>
        </div>
        <div class="editor-code">
          <div v-for="(line, index) in visibleLines" :key="index" class="editor-line">
            <span class="editor-number">{{ index + 1 }}</span>
            <span class="editor-source"><span v-for="(token, tokenIndex) in tokenize(line)" :key="tokenIndex" :class="'syntax-' + token.kind">{{ token.text }}</span><i v-if="stage === 'typing' && index === visibleLines.length - 1" class="editor-cursor"></i></span>
          </div>
        </div>
      </div>
      <div class="editor-terminal">
        <div class="editor-terminal-label">TERMINAL <span>npm run typecheck</span></div>
        <div class="editor-output" :class="'output-' + stage">{{ terminalText }}</div>
      </div>
      <div class="editor-status"><span>⑂ develop</span><span>TypeScript · UTF-8</span><span>{{ stage === 'error' ? '● 1 issue' : stage === 'success' ? '✓ 0 issues' : '● Editing' }}</span></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

const root = ref<HTMLElement | null>(null);
const stage = ref<'idle' | 'typing' | 'error' | 'fixing' | 'success'>('idle');
const active = computed(() => stage.value !== 'idle');
const typed = ref(0);
const fixed = ref(false);
const lines = [
  "import { Injectable } from '@nestjs/common';",
  "import { ProjectRepository } from './repository';",
  '',
  '@Injectable()',
  'export class ProjectService {',
  '  constructor(',
  '    private readonly repo: ProjectRepository,',
  '  ) {}',
  '',
  '  async create(input: CreateProjectDto) {',
  '    const payload = {',
  '      ...input,',
  "      status: 'PENDING',",
  '      createdAt: new Date(),',
  '    };',
  '    const project = await this.repo.save(paylod);',
  '    return { success: true, data: project };',
  '  }',
  '}',
];
const source = computed(() => lines.join('\n').replace('save(paylod)', fixed.value ? 'save(payload)' : 'save(paylod)'));
const visibleLines = computed(() => source.value.slice(0, typed.value).split('\n'));
const terminalText = computed(() => {
  if (stage.value === 'error') return "TS2552: Cannot find name 'paylod'. Did you mean 'payload'?";
  if (stage.value === 'fixing') return '› Applying correction… running type check';
  if (stage.value === 'success') return '✓ Type check passed · 0 errors';
  return '› Editing project service…';
});
function tokenize(line: string) {
  const parts = line.split(/('(?:[^']*)'|"[^"]*"|\b(?:import|from|export|class|private|readonly|async|await|const|return|new|true|constructor)\b|\b[A-Z][A-Za-z0-9_]*\b|\bpaylod\b|\b\d+\b|@[A-Za-z]+|\b(?:create|save)\b)/g);
  return parts.filter(Boolean).map(text => ({
    text,
    kind: text === 'paylod' ? 'error' : /^['"]/.test(text) ? 'string' : /^(import|from|export|class|private|readonly|async|await|const|return|new|true|constructor)$/.test(text) ? 'keyword' : /^[@A-Z]/.test(text) ? 'type' : /^(create|save)$/.test(text) ? 'function' : 'plain',
  }));
}
let timer: ReturnType<typeof setTimeout> | undefined;
let observer: IntersectionObserver | undefined;
let motion: MediaQueryList | undefined;
let inView = true;
function stop() {
  if (timer !== undefined) clearTimeout(timer);
  timer = undefined;
  stage.value = 'idle';
}
function later(fn: () => void, delay: number) {
  if (timer !== undefined) clearTimeout(timer);
  timer = setTimeout(fn, delay);
}
function typeNext() {
  typed.value = Math.min(source.value.length, typed.value + 4);
  if (typed.value < source.value.length) later(typeNext, 32);
  else later(() => {
    stage.value = 'error';
    later(() => {
      fixed.value = true;
      typed.value = source.value.length;
      stage.value = 'fixing';
      later(() => {
        stage.value = 'success';
        later(() => {
          stage.value = 'idle';
          later(begin, 8500);
        }, 3200);
      }, 900);
    }, 1900);
  }, 450);
}
function begin() {
  if (!inView || document.hidden || motion?.matches) return;
  fixed.value = false;
  typed.value = 0;
  stage.value = 'typing';
  later(typeNext, 350);
}
function sync() {
  stop();
  if (inView && !document.hidden && !motion?.matches) later(begin, 5000);
}
onMounted(() => {
  motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  if (root.value && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(([entry]) => {
      inView = !!entry?.isIntersecting;
      sync();
    }, { threshold: 0.15 });
    observer.observe(root.value);
  }
  sync();
});
onBeforeUnmount(() => {
  stop();
  observer?.disconnect();
  motion?.removeEventListener('change', sync);
  document.removeEventListener('visibilitychange', sync);
});
</script>

<style scoped>
.editor-scene { position:absolute; inset: 4% 3% 4% 29%; display:flex; align-items:center; justify-content:center; pointer-events:none; opacity:0; transition:opacity 1.05s ease; }
.editor-scene--visible { opacity:1; }
.editor-window { width:100%; max-width:680px; color:#cbd5e1; border:1px solid #64748b80; border-radius:13px; background:rgba(12,18,34,.91); backdrop-filter:blur(6px); box-shadow:0 12px 32px #02061742; overflow:hidden; font-family:ui-monospace,SFMono-Regular,Consolas,monospace; font-size:clamp(8px,.79vw,12px); line-height:1.25; }
.editor-titlebar { height:28px; display:flex; align-items:center; gap:12px; padding:0 10px; background:#1b2538; color:#e2e8f0; }
.editor-dots { display:flex; gap:4px; }
.editor-dots i { width:7px;height:7px;border-radius:50%;background:#64748b; }
.editor-dots i:first-child { background:#f87171; }
.editor-dots i:nth-child(2) { background:#facc15; }
.editor-dots i:nth-child(3) { background:#4ade80; }
.editor-language { margin-left:auto;color:#67e8f9; }
.editor-workspace { display:grid; grid-template-columns:minmax(0,29%) minmax(0,1fr); }
.editor-sidebar { display:flex; flex-direction:column; gap:8px; padding:10px 6px; background:#151d2d; color:#94a3b8; overflow:hidden; white-space:nowrap; font-size:.85em; }
.editor-sidebar b { font-size:.86em; letter-spacing:.06em; }
.editor-folder { color:#e2e8f0; }
.editor-selected { color:#93c5fd; background:#23334c; padding-block:3px; }
.editor-code { min-width:0; padding:9px 6px; height:calc(19 * 1.25em + 18px); overflow:hidden; }
.editor-line { display:flex; height:1.25em; white-space:pre; }
.editor-number { flex:0 0 2.1em; text-align:right; margin-right:.9em; color:#64748b; user-select:none; }
.editor-source { min-width:0; }
.syntax-keyword { color:#c4b5fd; }
.syntax-type { color:#67e8f9; }
.syntax-string { color:#fcd34d; }
.syntax-function { color:#93c5fd; }
.syntax-error { color:#fca5a5; text-decoration:underline wavy #f87171; }
.editor-cursor { display:inline-block; width:1px;height:1em;vertical-align:text-bottom;background:#e2e8f0; }
.editor-terminal { border-top:1px solid #47556980; min-height:45px; padding:7px 10px; background:#111827; }
.editor-terminal-label { font-size:.76em; color:#cbd5e1; margin-bottom:4px; }
.editor-terminal-label span { margin-left:8px;color:#94a3b8; }
.editor-output { color:#93c5fd; overflow-wrap:anywhere; }
.output-error { color:#fca5a5; }
.output-success { color:#86efac; }
.editor-status { display:flex; justify-content:space-between; gap:5px; background:#243857; padding:4px 8px; color:#dbeafe; font-size:.8em; }
@media (max-width:1023px) { .editor-scene { inset:3% 5%; } .editor-window { font-size:clamp(8px,1.3vw,12px); } }
@media (max-width:599px) { .editor-scene { inset:1% 3%; } .editor-window { font-size:clamp(7px,1.85vw,10px); } .editor-workspace { grid-template-columns:minmax(0,1fr); } .editor-sidebar { display:none; } .editor-titlebar { height:22px; } .editor-code { padding:4px; height:calc(19 * 1.25em + 8px); } .editor-terminal { min-height:35px; padding:4px 6px; } .editor-status { padding:3px 6px; } }
@media (prefers-reduced-motion:reduce) { .editor-scene { display:none; } }
</style>
