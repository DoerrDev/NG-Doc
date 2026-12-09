<script setup lang="ts">
import { useLocale } from '../locale'

const { t } = useLocale()
</script>

<template>
  <figure class="ng-fig" data-animated>
    <svg viewBox="0 0 640 250" role="img" :aria-label="t('贴图操作：滚轮缩放，单按 Ctrl 折叠成小块再恢复，空格打开编辑工具栏', 'Use the wheel to zoom a pinned image, Ctrl to collapse or restore it, and Space to open the editing toolbar.', '貼圖操作：用滾輪縮放，單按 Ctrl 摺疊或還原，按空白鍵開啟編輯工具列。')">
      <rect class="desk" x="10" y="10" width="620" height="200" rx="6" />
      <rect class="doc" x="40" y="34" width="250" height="150" />
      <rect v-for="i in 6" :key="i" class="txt" x="58" :y="40 + i * 20" :width="i % 3 ? 200 : 140" height="7" />

      <g class="pin-wrap">
        <g class="pin">
          <rect class="glow" x="-92" y="-56" width="184" height="112" rx="3" />
          <rect class="img" x="-90" y="-54" width="180" height="108" rx="6" />
          <path class="chart" d="M-70 30 L-40 4 L-10 16 L22 -20 L60 -8" />
          <circle class="dot" cx="22" cy="-20" r="4" />
          <rect class="ann" x="6" y="-36" width="34" height="30" rx="2" />
        </g>
        <text class="zoom" x="-84" y="-62">125%</text>
        <g class="bar">
          <rect x="-90" y="62" width="180" height="22" rx="4" />
          <circle v-for="k in 8" :key="k" :cx="-90 + k * 20" cy="73" r="4" />
        </g>
      </g>

      <g class="caps">
        <text class="cap c1" x="320" y="236" text-anchor="middle">{{ t('滚轮：以鼠标为中心缩放', 'Scroll to zoom around the pointer', '滾輪：以滑鼠指標為中心縮放') }}</text>
        <text class="cap c2" x="320" y="236" text-anchor="middle">{{ t('单按 ', 'Press ', '單按 ') }}<tspan class="key">Ctrl</tspan>{{ t('：折叠成 ', ' to collapse to ', '：摺疊成 ') }}<tspan class="key">64 × 64</tspan>{{ t(' 的小块', '', ' 的小區塊') }}</text>
        <text class="cap c3" x="320" y="236" text-anchor="middle">{{ t('再按 ', 'Press ', '再按 ') }}<tspan class="key">Ctrl</tspan>{{ t('：恢复', ' again to restore', '：還原') }}</text>
        <text class="cap c4" x="320" y="236" text-anchor="middle">{{ t('空格：打开编辑工具栏（', 'Space opens the editing toolbar (', '空白鍵開啟編輯工具列（') }}<tspan class="key">Esc</tspan>{{ t(' 完成）', ' to finish)', ' 完成）') }}</text>
      </g>
    </svg>
    <figcaption>{{ t('贴图支持滚轮缩放、按 Ctrl 折叠与恢复，以及按空格打开编辑工具栏。', 'Scroll to zoom the pinned image, press Ctrl to collapse or restore it, and press Space to open the editing toolbar.', '用滾輪縮放貼圖，按 Ctrl 摺疊或還原，按空白鍵開啟編輯工具列。') }}</figcaption>
  </figure>
</template>

<style scoped>
.desk { fill: var(--surface-2); stroke: var(--line-strong); }
.doc { fill: var(--surface); stroke: var(--line-strong); }
.txt { fill: var(--subtle); }
.pin-wrap { transform: translate(450px, 104px); }
.pin { animation: pin var(--diagram-loop) ease-in-out infinite; }
.glow { fill: none; stroke: var(--c-tool); stroke-width: 2; opacity: .65; }
.img { fill: var(--surface); stroke: var(--line-strong); }
.chart { fill: none; stroke: var(--c-tool); stroke-width: 3; stroke-linejoin: round; }
.dot { fill: var(--c-tool); }
.ann { fill: none; stroke: var(--danger); stroke-width: 2.4; }
.zoom { font: 700 12px var(--mono); fill: var(--text); paint-order: stroke; stroke: var(--surface); stroke-width: 8px; stroke-linejoin: round; opacity: 0; animation: zoom var(--diagram-loop) ease infinite; }
.bar rect { fill: var(--surface); stroke: var(--line-strong); }
.bar circle { fill: var(--c-tool); opacity: .85; }
.bar { opacity: 0; animation: bar var(--diagram-loop) ease infinite; }
.key { font-family: var(--mono); }
.cap { font: 17px var(--sans); fill: var(--text); opacity: 0; }
.c1 { animation: c1 var(--diagram-loop) ease infinite; }
.c2 { animation: c2 var(--diagram-loop) ease infinite; }
.c3 { animation: c3 var(--diagram-loop) ease infinite; }
.c4 { animation: c4 var(--diagram-loop) ease infinite; }
@keyframes pin {
  0%, 4% { transform: scale(1); }
  14%, 22% { transform: scale(1.25); }
  28%, 30% { transform: scale(1); }
  38%, 50% { transform: scale(.36, .59); }
  58%, 100% { transform: scale(1); }
}
@keyframes zoom { 0%, 8% { opacity: 0; } 12%, 24% { opacity: 1; } 28%, 100% { opacity: 0; } }
@keyframes bar { 0%, 72% { opacity: 0; } 76%, 94% { opacity: 1; } 100% { opacity: 0; } }
@keyframes c1 { 0%, 2% { opacity: 0; } 5%, 27% { opacity: 1; } 30%, 100% { opacity: 0; } }
@keyframes c2 { 0%, 30% { opacity: 0; } 33%, 50% { opacity: 1; } 53%, 100% { opacity: 0; } }
@keyframes c3 { 0%, 53% { opacity: 0; } 56%, 68% { opacity: 1; } 71%, 100% { opacity: 0; } }
@keyframes c4 { 0%, 71% { opacity: 0; } 74%, 94% { opacity: 1; } 97%, 100% { opacity: 0; } }
.ng-fig { --diagram-loop: 7s; --diagram-pause: -5.8s; }
</style>
