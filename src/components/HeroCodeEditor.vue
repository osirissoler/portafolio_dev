<template>
  <div
    ref="root"
    class="editor-scene"
    :class="{ 'editor-scene--visible': active }"
    aria-hidden="true"
  >
    <div class="editor-window">
      <div class="editor-titlebar">
        <div class="editor-dots"><i></i><i></i><i></i></div>
        <span>{{ example.file }}</span>
        <span class="editor-language">{{ example.short }}</span>
      </div>
      <div class="editor-tabs">
        <div
          v-for="(tab, index) in examples"
          :key="tab.file"
          class="editor-tab"
          :class="{ 'editor-tab--active': index === exampleIndex }"
        >
          <svg v-if="tab.short === 'TS' || tab.short === 'JS'" viewBox="0 0 24 24" class="tab-icon">
            <rect
              width="24"
              height="24"
              rx="2"
              :fill="tab.short === 'TS' ? '#3178c6' : '#f7df1e'"
            />
            <text
              x="21"
              y="19"
              text-anchor="end"
              font-size="13"
              font-weight="bold"
              font-family="Arial,sans-serif"
              :fill="tab.short === 'TS' ? '#fff' : '#151515'"
            >
              {{ tab.short }}
            </text>
          </svg>
          <svg v-else-if="tab.short === 'VUE'" viewBox="0 0 24 24" class="tab-icon">
            <path fill="#42b883" d="M0 2h5l7 12 7-12h5L12 23z" />
            <path fill="#35495e" d="M5 2h4l3 5 3-5h4l-7 12z" />
          </svg>
          <svg
            v-else-if="tab.short === 'TSX'"
            viewBox="0 0 24 24"
            class="tab-icon"
            fill="none"
            stroke="#61dafb"
            stroke-width="1.25"
          >
            <ellipse cx="12" cy="12" rx="11" ry="4.3" />
            <ellipse cx="12" cy="12" rx="11" ry="4.3" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="11" ry="4.3" transform="rotate(120 12 12)" />
            <circle cx="12" cy="12" r="1.8" fill="#61dafb" stroke="none" />
          </svg>
          <svg
            v-else
            viewBox="0 0 24 24"
            class="tab-icon"
            fill="none"
            stroke="#93c5fd"
            stroke-width="1.7"
          >
            <ellipse cx="12" cy="5" rx="8.5" ry="3.5" />
            <path d="M3.5 5v14c0 4.6 17 4.6 17 0V5M3.5 12c0 4.6 17 4.6 17 0" />
          </svg>
          <span class="tab-filename">{{ tab.file }}</span>
          <span v-if="index === exampleIndex" class="tab-active-dot"></span>
        </div>
      </div>
      <div class="editor-workspace">
        <div class="editor-sidebar">
          <b>EXPLORER</b>
          <span class="editor-folder">▾ src</span>
          <span class="editor-folder">&#12288;▾ {{ example.folder }}</span>
          <span class="editor-selected">&#12288; {{ example.short }} {{ example.file }}</span>
          <span v-for="file in example.files" :key="file">&#12288; {{ file }}</span>
          <span class="editor-folder">▸ tests</span>
          <span>&#12288; package.json</span>
        </div>
        <div class="editor-code">
          <div v-for="(line, index) in visibleLines" :key="index" class="editor-line">
            <span class="editor-number">{{ index + 1 }}</span>
            <span class="editor-source"
              ><span
                v-for="(token, tokenIndex) in tokenize(line)"
                :key="tokenIndex"
                :class="'syntax-' + token.kind"
                >{{ token.text }}</span
              ><i
                v-if="stage === 'typing' && index === visibleLines.length - 1"
                class="editor-cursor"
              ></i
            ></span>
          </div>
        </div>
      </div>
      <div class="editor-terminal">
        <div class="editor-terminal-label">
          TERMINAL <span>{{ example.command }}</span>
        </div>
        <div class="editor-output" :class="'output-' + stage">{{ terminalText }}</div>
      </div>
      <div class="editor-status">
        <span>⑂ develop</span><span>{{ example.language }} · UTF-8</span
        ><span>{{
          stage === 'error' ? '● 1 issue' : stage === 'success' ? '✓ 0 issues' : '● Editing'
        }}</span>
      </div>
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
const examples = [
  {
    file: 'project-service.ts',
    language: 'TypeScript',
    short: 'TS',
    folder: 'services',
    files: ['project.dto.ts', 'project.repository.ts'],
    command: 'npm run typecheck',
    error: "TS2552: Cannot find name 'paylod'.",
    bad: 'paylod',
    good: 'payload',
    success: 'Type check passed · 0 errors',
    lines: [
      "import { Injectable } from '@nestjs/common';",
      "import { ProjectRepository } from './repository';",
      "import { CreateProjectDto } from './project.dto';",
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
      '    return this.repo.save(paylod);',
      '  }',
      '}',
    ],
  },
  {
    file: 'ProjectList.vue',
    language: 'Vue / Quasar',
    short: 'VUE',
    folder: 'components',
    files: ['ProjectCard.vue', 'useProjects.ts'],
    command: 'npm run typecheck',
    error: "TS2552: Cannot find name 'projets'.",
    bad: 'projets',
    good: 'projects',
    success: 'Vue type check passed · 0 errors',
    lines: [
      "import { computed, ref } from 'vue';",
      "import type { Project } from './types';",
      "import { api } from './api';",
      'const projects = ref<Project[]>([]);',
      "const query = ref('');",
      'const loading = ref(false);',
      '',
      'const filtered = computed(() =>',
      '  projets.value.filter(project =>',
      '    project.name.includes(query.value)',
      '  )',
      ' );',
      '',
      'async function loadProjects() {',
      '  loading.value = true;',
      '  try { projects.value = await api.list(); }',
      '  finally { loading.value = false; }',
      '}',
      'void loadProjects();',
    ],
  },
  {
    file: 'useProjects.tsx',
    language: 'React / TypeScript',
    short: 'TSX',
    folder: 'hooks',
    files: ['ProjectCard.tsx', 'project.types.ts'],
    command: 'npm run typecheck',
    error: "TS2552: Cannot find name 'setProjet'.",
    bad: 'setProjet',
    good: 'setProjects',
    success: 'React type check passed · 0 errors',
    lines: [
      "import { useEffect, useState } from 'react';",
      "import { api } from './api';",
      "import type { Project } from './types';",
      '',
      'export function useProjects() {',
      '  const [projects, setProjects] =',
      '    useState<Project[]>([]);',
      '  const [loading, setLoading] = useState(true);',
      '',
      '  useEffect(() => {',
      '    api.list()',
      '      .then(data => setProjet(data))',
      '      .finally(() => setLoading(false));',
      '  }, []);',
      '',
      '  return { projects, loading };',
      '}',
      '',
      '// Project data hook',
    ],
  },
  {
    file: 'report.sql',
    language: 'PostgreSQL / SQL',
    short: 'SQL',
    folder: 'queries',
    files: ['schema.sql', 'sales.sql'],
    command: 'psql -f report.sql',
    error: 'ERROR: column o.totall does not exist',
    bad: 'totall',
    good: 'total',
    success: 'Query executed · report generated',
    lines: [
      'WITH monthly_sales AS (',
      '  SELECT',
      '    c.id,',
      '    c.name,',
      '    COUNT(o.id) AS orders,',
      '    SUM(o.totall) AS revenue',
      '  FROM customers c',
      '  JOIN orders o ON o.customer_id = c.id',
      '  WHERE o.created_at >= CURRENT_DATE',
      "    - INTERVAL '30 days'",
      '  GROUP BY c.id, c.name',
      ')',
      'SELECT',
      '  name,',
      '  orders,',
      '  revenue',
      'FROM monthly_sales',
      'ORDER BY revenue DESC;',
      '-- Monthly customer report',
    ],
  },
  {
    file: 'orders.js',
    language: 'JavaScript / Node.js',
    short: 'JS',
    folder: 'routes',
    files: ['orders.service.js', 'db.js'],
    command: 'npm test',
    error: 'ReferenceError: ordrs is not defined',
    bad: 'ordrs',
    good: 'orders',
    success: 'Tests passed · 0 failures',
    lines: [
      "import express from 'express';",
      "import { db } from './db.js';",
      '',
      'const router = express.Router();',
      '',
      "router.get('/orders', async (req, res) => {",
      '  try {',
      '    const orders = await db.order.findMany({',
      "      where: { status: 'PENDING' },",
      "      orderBy: { createdAt: 'desc' },",
      '    });',
      '',
      '    return res.json({ data: ordrs });',
      '  } catch (error) {',
      '    return res.status(500).json({ error });',
      '  }',
      '});',
      '',
      'export default router;',
    ],
  },
];
const exampleIndex = ref(0);
const example = computed(() => examples[exampleIndex.value] ?? examples[0]!);
const source = computed(() =>
  example.value.lines
    .join('\n')
    .replace(example.value.bad, fixed.value ? example.value.good : example.value.bad),
);
const visibleLines = computed(() => source.value.slice(0, typed.value).split('\n'));
const terminalText = computed(() => {
  if (stage.value === 'error') return example.value.error;
  if (stage.value === 'fixing') return '› Applying correction… validating';
  if (stage.value === 'success') return '✓ ' + example.value.success;
  return '› Editing ' + example.value.file + '…';
});
function tokenize(line: string) {
  const parts = line.split(
    /('(?:[^']*)'|"[^"]*"|\b(?:import|from|export|class|private|readonly|async|await|const|return|new|true|constructor|function|try|catch|finally|let|if|SELECT|FROM|WHERE|JOIN|ON|GROUP|BY|ORDER|DESC|WITH|AS|INTERVAL|CURRENT_DATE)\b|\b[A-Z][A-Za-z0-9_]*\b|\b(?:paylod|projets|setProjet|totall|ordrs)\b|\b\d+\b|@[A-Za-z]+|\b(?:create|save)\b)/g,
  );
  return parts.filter(Boolean).map((text) => ({
    text,
    kind:
      text === example.value.bad
        ? 'error'
        : /^['"]/.test(text)
          ? 'string'
          : /^(import|from|export|class|private|readonly|async|await|const|return|new|true|constructor|function|try|catch|finally|let|if|SELECT|FROM|WHERE|JOIN|ON|GROUP|BY|ORDER|DESC|WITH|AS|INTERVAL|CURRENT_DATE)$/.test(
                text,
              )
            ? 'keyword'
            : /^[@A-Z]/.test(text)
              ? 'type'
              : /^(create|save)$/.test(text)
                ? 'function'
                : 'plain',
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
  else
    later(() => {
      stage.value = 'error';
      later(() => {
        fixed.value = true;
        typed.value = source.value.length;
        stage.value = 'fixing';
        later(() => {
          stage.value = 'success';
          later(() => {
            stage.value = 'idle';
            later(() => {
              exampleIndex.value = (exampleIndex.value + 1) % examples.length;
              begin();
            }, 3500);
          }, 6000);
        }, 900);
      }, 3000);
    }, 450);
}
function begin() {
  if (!inView || document.hidden || motion?.matches) return;
  fixed.value = false;
  typed.value = Math.min(90, source.value.length);
  stage.value = 'typing';
  later(typeNext, 350);
}
function sync() {
  stop();
  if (inView && !document.hidden && !motion?.matches) begin();
}
onMounted(() => {
  motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  if (root.value && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      ([entry]) => {
        const next = !!entry?.isIntersecting;
        if (next !== inView) {
          inView = next;
          sync();
        }
      },
      { threshold: 0.15 },
    );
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
.editor-scene {
  position: absolute;
  inset: 4% 3% 4% 29%;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  opacity: 0;
  transition: opacity 1.05s ease;
}
.editor-scene--visible {
  opacity: 1;
}
.editor-window {
  width: 100%;
  max-width: 680px;
  color: #cbd5e1;
  border: 1px solid #64748b80;
  border-radius: 13px;
  background: rgba(12, 18, 34, 0.91);
  backdrop-filter: blur(6px);
  box-shadow: 0 12px 32px #02061742;
  overflow: hidden;
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: clamp(8px, 0.79vw, 12px);
  line-height: 1.25;
}
.editor-titlebar {
  height: 28px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 10px;
  background: #1b2538;
  color: #e2e8f0;
}
.editor-dots {
  display: flex;
  gap: 4px;
}
.editor-dots i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #64748b;
}
.editor-dots i:first-child {
  background: #f87171;
}
.editor-dots i:nth-child(2) {
  background: #facc15;
}
.editor-dots i:nth-child(3) {
  background: #4ade80;
}
.editor-language {
  margin-left: auto;
  color: #67e8f9;
}
.editor-tabs {
  display: flex;
  align-items: stretch;
  background: #111827;
  border-bottom: 1px solid #47556955;
  min-width: 0;
}
.editor-tab {
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  gap: 5px;
  padding: 7px 6px;
  color: #94a3b8;
  border-top: 2px solid transparent;
  border-right: 1px solid #47556945;
  font-size: 0.85em;
}
.editor-tab--active {
  flex: 1.45 1 0;
  background: #192235;
  border-top-color: #60a5fa;
  color: #f1f5f9;
}
.tab-icon {
  flex: 0 0 14px;
  width: 14px;
  height: 14px;
}
.tab-filename {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tab-active-dot {
  flex: 0 0 4px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #93c5fd;
}
@media (max-width: 599px) {
  .editor-tab {
    padding: 4px 5px;
    justify-content: center;
  }
  .editor-tab:not(.editor-tab--active) .tab-filename {
    display: none;
  }
  .editor-tab--active {
    flex: 3 1 0;
  }
  .tab-icon {
    width: 12px;
    height: 12px;
    flex-basis: 12px;
  }
}
.editor-workspace {
  display: grid;
  grid-template-columns: minmax(0, 29%) minmax(0, 1fr);
}
.editor-sidebar {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 6px;
  background: #151d2d;
  color: #94a3b8;
  overflow: hidden;
  white-space: nowrap;
  font-size: 0.85em;
}
.editor-sidebar b {
  font-size: 0.86em;
  letter-spacing: 0.06em;
}
.editor-folder {
  color: #e2e8f0;
}
.editor-selected {
  color: #93c5fd;
  background: #23334c;
  padding-block: 3px;
}
.editor-code {
  min-width: 0;
  padding: 9px 6px;
  height: calc(19 * 1.25em + 18px);
  overflow: hidden;
}
.editor-line {
  display: flex;
  height: 1.25em;
  white-space: pre;
}
.editor-number {
  flex: 0 0 2.1em;
  text-align: right;
  margin-right: 0.9em;
  color: #64748b;
  user-select: none;
}
.editor-source {
  min-width: 0;
}
.syntax-keyword {
  color: #c4b5fd;
}
.syntax-type {
  color: #67e8f9;
}
.syntax-string {
  color: #fcd34d;
}
.syntax-function {
  color: #93c5fd;
}
.syntax-error {
  color: #fca5a5;
  text-decoration: underline wavy #f87171;
}
.editor-cursor {
  display: inline-block;
  width: 1px;
  height: 1em;
  vertical-align: text-bottom;
  background: #e2e8f0;
}
.editor-terminal {
  border-top: 1px solid #47556980;
  min-height: 45px;
  padding: 7px 10px;
  background: #111827;
}
.editor-terminal-label {
  font-size: 0.76em;
  color: #cbd5e1;
  margin-bottom: 4px;
}
.editor-terminal-label span {
  margin-left: 8px;
  color: #94a3b8;
}
.editor-output {
  color: #93c5fd;
  overflow-wrap: anywhere;
}
.output-error {
  color: #fca5a5;
}
.output-success {
  color: #86efac;
}
.editor-status {
  display: flex;
  justify-content: space-between;
  gap: 5px;
  background: #243857;
  padding: 4px 8px;
  color: #dbeafe;
  font-size: 0.8em;
}
@media (max-width: 1023px) {
  .editor-scene {
    position: relative;
    inset: auto;
    width: 100%;
    min-width: 0;
    padding-inline: 3%;
    box-sizing: border-box;
  }
  .editor-window {
    font-size: clamp(8px, 1.3vw, 12px);
  }
}
@media (max-width: 599px) {
  .editor-scene {
    padding-inline: 0;
  }
  .editor-window {
    font-size: clamp(7px, 1.85vw, 10px);
  }
  .editor-workspace {
    grid-template-columns: minmax(0, 1fr);
  }
  .editor-sidebar {
    display: none;
  }
  .editor-titlebar {
    height: 22px;
  }
  .editor-code {
    padding: 4px;
    height: calc(19 * 1.25em + 8px);
  }
  .editor-terminal {
    min-height: 35px;
    padding: 4px 6px;
  }
  .editor-status {
    padding: 3px 6px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .editor-scene {
    display: none;
  }
}
</style>
