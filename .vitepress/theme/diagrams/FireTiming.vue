<template>
  <figure class="ng-fig" data-animated>
    <svg viewBox="0 0 640 300" role="img" :aria-label="t('对比松开后执行与画到即执行：同样画一个 L，画到即执行在拐弯后立刻触发，松开后执行要等松开右键', 'Draw the same L gesture in both modes. Run when drawn triggers after the turn. On release waits for the right mouse button to be released.', '比較放開後執行和畫到即執行。畫出相同的 L 手勢時，畫到即執行會在轉彎後立刻觸發；放開後執行會等到鬆開右鍵。')">
      <g v-for="(row, i) in rows" :key="row.key" :transform="`translate(0 ${i * 150})`" :class="row.key">
        <text class="title" x="20" y="34">{{ row.title }}</text>
        <text class="sub" x="20" y="56">{{ row.sub }}</text>

        <rect class="pad" x="190" y="12" width="200" height="124" rx="6" />
        <path class="ghost" d="M250 30 V112 H340" />
        <path class="stroke" d="M250 30 V112 H340" pathLength="100" />
        <circle class="origin" cx="250" cy="30" r="4" />
        <circle class="turn" cx="250" cy="112" r="4" />

        <!-- 鼠标：按住时右键变色 -->
        <g transform="translate(420 40)">
          <rect class="mouse" x="0" y="0" width="44" height="66" rx="22" />
          <path class="mouse-line" d="M22 0 V26 M0 26 H44" />
          <path class="rbtn" d="M22 0 A22 22 0 0 1 44 22 V26 H22 Z" />
          <text class="state press" x="22" y="88" text-anchor="middle">{{ t('按住右键', 'Hold right button', '按住右鍵') }}</text>
          <text class="state release" x="22" y="88" text-anchor="middle">{{ t('松开', 'Release', '鬆開') }}</text>
        </g>

        <g class="badge">
          <rect x="500" y="50" width="122" height="40" rx="6" />
          <text x="561" y="76" text-anchor="middle">{{ t('关闭标签页 ✓', 'Close tab ✓', '關閉分頁 ✓') }}</text>
        </g>
      </g>
      <line class="sep" x1="20" y1="148" x2="620" y2="148" />
    </svg>
    <figcaption>{{ t('同一条「L」手势：上面要等松开右键才执行；下面一画到足够相似就执行，之后继续画、松开都不会再执行。', 'For the same L gesture, the top row waits for you to release the right button. The bottom row runs the action as soon as the stroke matches. Continuing to draw or releasing the button does not repeat the action.', '同一個 L 手勢，上方要等鬆開右鍵才執行；下方畫到足夠相似時就會執行，繼續畫或鬆開按鍵都不會重複執行。') }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '../locale'

const { t } = useLocale()

const rows = computed(() => [
  { key: 'rel', title: t('松开后', 'On release', '放開後'), sub: t('默认 · 看完整轨迹', 'Default · Full stroke', '預設・比對完整軌跡') },
  { key: 'imm', title: t('画到即执行', 'Run when drawn', '畫到即執行'), sub: t('更快 · 无法反悔', 'Faster · Triggers early', '更快・即時觸發') },
])
</script>

<style scoped>
.title { font: 700 18px var(--sans); fill: var(--text); }
.sub { font: 15px var(--sans); fill: var(--text-2); }
.pad { fill: var(--surface-2); stroke: var(--line-strong); stroke-width: 1; }
.ghost { fill: none; stroke: var(--line-strong); stroke-width: 3; stroke-dasharray: 2 6; stroke-linecap: round; }
.stroke {
  fill: none; stroke: var(--accent); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round;
  stroke-dasharray: 100; stroke-dashoffset: 100;
  animation: draw var(--diagram-loop) ease-in-out infinite;
}
.mouse { fill: var(--surface); stroke: var(--line-strong); stroke-width: 1; }
.mouse-line { stroke: var(--line-strong); stroke-width: 1; fill: none; }
.rbtn { fill: var(--accent); opacity: 0; animation: press var(--diagram-loop) step-end infinite; }
.state { font: 14px var(--sans); fill: var(--text); }
.press { animation: press var(--diagram-loop) step-end infinite; }
.release { opacity: 0; animation: release var(--diagram-loop) step-end infinite; }
.badge rect { fill: color-mix(in srgb, var(--c-key) 12%, var(--surface)); stroke: var(--accent-line); }
.badge text { font: 600 14px var(--sans); fill: var(--text); }
.badge { opacity: 0; }
.rel .badge { animation: fire-rel var(--diagram-loop) ease infinite; }
.imm .badge { animation: fire-imm var(--diagram-loop) ease infinite; }
.sep { stroke: var(--line-strong); stroke-width: 1; }
.origin, .turn { animation: turn var(--diagram-loop) ease-in-out infinite; }
.origin { fill: var(--accent); animation-name: origin; }
@keyframes origin {
  0%, 5%, 96%, 100% { opacity: 0; }
  8%, 88% { opacity: 1; }
}
.turn { fill: var(--surface); stroke: var(--accent); stroke-width: 2; }
@keyframes turn {
  0%, 24%, 96%, 100% { opacity: 0; }
  28%, 88% { opacity: 1; }
}
@keyframes draw {
  0%, 6% { stroke-dashoffset: 100; opacity: 1; }
  46% { stroke-dashoffset: 0; opacity: 1; }
  88% { stroke-dashoffset: 0; opacity: 1; }
  96%, 100% { stroke-dashoffset: 0; opacity: 0; }
}
@keyframes press { 0% { opacity: 1; } 54% { opacity: 0; } 92% { opacity: 1; } }
@keyframes release { 0% { opacity: 0; } 54% { opacity: 1; } 92% { opacity: 0; } }
@keyframes fire-rel {
  0%, 54% { opacity: 0; transform: scale(.9); }
  58%, 86% { opacity: 1; transform: none; }
  94%, 100% { opacity: 0; }
}
@keyframes fire-imm {
  0%, 33% { opacity: 0; transform: scale(.9); }
  37%, 86% { opacity: 1; transform: none; }
  94%, 100% { opacity: 0; }
}
.badge { transform-origin: 561px 70px; }
.ng-fig { --diagram-loop: 5s; --diagram-pause: -3.8s; }
</style>
