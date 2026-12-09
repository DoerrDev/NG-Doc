<script setup lang="ts">
import DemoStage from '../DemoStage.vue'
import { useLocale } from '../../locale'

const { t } = useLocale()
</script>

<template>
  <DemoStage>
    <svg viewBox="0 0 320 200" role="img" :aria-label="t('演示：框选屏幕区域，变成置顶的贴图', 'Demo: select a screen area and pin it above other windows.', '示範：框選螢幕上的區域，將它變成置頂的貼圖。')">
      <rect class="d-line" x="20" y="18" width="120" height="7" rx="3" />
      <rect class="d-line" x="20" y="34" width="80" height="7" rx="3" />
      <rect class="d-bar" x="92" y="100" width="18" height="40" rx="3" />
      <rect class="d-bar" x="118" y="80" width="18" height="60" rx="3" />
      <rect class="d-bar is-hot" x="144" y="94" width="18" height="46" rx="3" />
      <rect class="d-bar" x="170" y="66" width="18" height="74" rx="3" />
      <path class="d-thin" d="M82 140 H200" />
      <rect class="c-dim" x="0" y="0" width="320" height="200" />
      <rect class="c-sel" x="76" y="56" width="136" height="92" />
      <g class="c-pin">
        <rect class="d-card" x="76" y="56" width="136" height="92" rx="6" />
        <rect class="d-bar" x="92" y="100" width="18" height="40" rx="3" />
        <rect class="d-bar" x="118" y="80" width="18" height="60" rx="3" />
        <rect class="d-bar is-hot" x="144" y="94" width="18" height="46" rx="3" />
        <rect class="d-bar" x="170" y="66" width="18" height="74" rx="3" />
        <path class="d-thin" d="M82 140 H200" />
        <g class="c-bar">
          <rect class="d-toolbar" x="80" y="156" width="128" height="20" rx="3" />
          <circle class="d-dot" cx="94" cy="166" r="3.5" />
          <rect class="d-tool" x="106" y="162" width="9" height="8" rx="6" />
          <rect class="d-tool" x="124" y="162" width="9" height="8" rx="6" />
          <rect class="d-tool" x="142" y="162" width="9" height="8" rx="6" />
          <rect class="d-tool" x="176" y="162" width="9" height="8" rx="6" />
          <rect class="d-tool" x="192" y="162" width="9" height="8" rx="6" />
        </g>
      </g>
      <text class="demo-label c-note" x="20" y="186">{{ t('浮在最上层，可标注', 'Always on top · Ready to annotate', '置頂顯示，可加上標註') }}</text>
    </svg>
  </DemoStage>
</template>

<style scoped>
svg {
  --demo-color: var(--c-tool);
}

svg :is(g, rect, path, circle, text) {
  animation-duration: var(--demo-loop);
  animation-iteration-count: infinite;
}

.d-line { fill: var(--line-strong); }
.d-bar { fill: var(--line-strong); }
.d-bar.is-hot { fill: var(--demo-color); }
.d-toolbar { fill: var(--surface); stroke: var(--line-strong); }
.d-tool { fill: var(--text-2); }
.d-dot { fill: var(--demo-color); }
.d-card { fill: var(--surface); stroke: var(--line-strong); }
.d-thin { fill: none; stroke: var(--line-strong); stroke-width: 1.5; stroke-linecap: round; }
.demo-label { fill: var(--text-2); font: 14px var(--sans); }

/* 03 截图：变暗、拖选、生成贴图并挪开、出现工具栏 */
.c-dim { fill: var(--text-3); opacity: 0; animation-name: c-dim; }
.c-sel { fill: color-mix(in srgb, var(--demo-color) 15%, transparent); stroke: var(--demo-color); stroke-width: 2.5; transform-box: fill-box; transform-origin: 0 0; animation-name: c-sel; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
.c-pin { opacity: 0; animation-name: c-pin; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
.c-bar,
.c-note { opacity: 0; animation-name: c-bar; }
@keyframes c-dim { 0%, 8% { opacity: 0; } 14%, 42% { opacity: .42; } 48%, 100% { opacity: 0; } }
@keyframes c-sel { 0%, 16% { opacity: 1; transform: scale(0); } 36%, 44% { opacity: 1; transform: scale(1); } 48%, 100% { opacity: 0; transform: scale(1); } }
@keyframes c-pin { 0%, 44% { opacity: 0; transform: none; } 48% { opacity: 1; transform: none; } 62%, 90% { opacity: 1; transform: translate(80px, -36px); } 97%, 100% { opacity: 0; transform: translate(80px, -36px); } }
@keyframes c-bar { 0%, 63% { opacity: 0; } 68%, 90% { opacity: 1; } 97%, 100% { opacity: 0; } }
</style>
