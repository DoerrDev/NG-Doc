<script setup lang="ts">
import DemoStage from '../DemoStage.vue'
import { useLocale } from '../../locale'

const { t } = useLocale()
</script>

<template>
  <DemoStage grid>
    <svg viewBox="0 0 320 200" role="img" :aria-label="t('演示：鼠标移到屏幕左边滚动滚轮，切换浏览器标签页', 'Demo: scroll at the left edge of the screen to switch browser tabs.', '示範：滑鼠移到螢幕左邊後滾動滾輪，切換瀏覽器分頁。')">
      <rect class="d-chrome" x="0" y="0" width="320" height="34" rx="6" />
      <rect class="d-tab" x="34" y="9" width="72" height="25" rx="4" />
      <rect class="d-tab" x="112" y="9" width="72" height="25" rx="4" />
      <rect class="d-tab" x="190" y="9" width="72" height="25" rx="4" />
      <rect class="d-line" x="46" y="19" width="40" height="5" rx="3" />
      <rect class="d-line" x="124" y="19" width="34" height="5" rx="3" />
      <rect class="d-line" x="202" y="19" width="44" height="5" rx="3" />
      <rect class="a-ind" x="34" y="31" width="72" height="3" />
      <rect class="d-line" x="40" y="56" width="180" height="7" rx="3" />
      <rect class="d-line" x="40" y="74" width="240" height="7" rx="3" />
      <rect class="d-line" x="40" y="92" width="210" height="7" rx="3" />
      <rect class="d-line" x="40" y="110" width="120" height="7" rx="3" />
      <rect class="a-edge" x="0" y="34" width="6" height="166" />
      <g class="a-wheel"><path class="d-chev" d="M22 118 l6 6 l6 -6 M22 128 l6 6 l6 -6" /></g>
      <g class="a-cur"><path class="d-cur" d="M0 0 V17 L4.6 12.8 L7.6 19.6 L10.4 18.4 L7.4 11.8 L13 11.6 Z" /></g>
      <text class="demo-label" x="306" y="186" text-anchor="end">{{ t('左边 · 滚轮 → 切换标签', 'Scroll at left edge to switch tabs', '左邊・滾輪 → 切換分頁') }}</text>
    </svg>
  </DemoStage>
</template>

<style scoped>
svg {
  --demo-color: var(--accent);
}

svg :is(g, rect, path, circle, text) {
  animation-duration: var(--demo-loop);
  animation-iteration-count: infinite;
}

.d-chrome { fill: var(--subtle); }
.d-tab { fill: var(--surface); stroke: var(--line); }
.d-line { fill: var(--line-strong); }
.d-chev { fill: none; stroke: var(--accent); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.d-cur { fill: var(--surface); stroke: var(--text); stroke-width: 1.4; stroke-linejoin: round; }
.demo-label { fill: var(--text-2); font: 14px var(--sans); }

/* 01 边角触发：光标移到左边，滚两格，标签页依次切换 */
.a-cur { animation-name: a-cur; animation-timing-function: cubic-bezier(.5, 0, .3, 1); transform: translate(190px, 122px); }
.a-edge { fill: var(--demo-color); opacity: 0; animation-name: a-edge; }
.a-wheel { opacity: 0; animation-name: a-wheel; }
.a-ind { fill: var(--demo-color); animation-name: a-ind; }
@keyframes a-cur { 0%, 10% { transform: translate(190px, 122px); } 30%, 90% { transform: translate(3px, 112px); } 100% { transform: translate(190px, 122px); } }
@keyframes a-edge { 0%, 29% { opacity: 0; } 33%, 88% { opacity: .9; } 95%, 100% { opacity: 0; } }
@keyframes a-wheel {
  0%, 36% { opacity: 0; transform: translateY(-4px); }
  40% { opacity: 1; transform: translateY(0); }
  48%, 56% { opacity: 0; transform: translateY(6px); }
  57% { opacity: 0; transform: translateY(-4px); }
  61% { opacity: 1; transform: translateY(0); }
  69%, 100% { opacity: 0; transform: translateY(6px); }
}
@keyframes a-ind { 0%, 41% { transform: translateX(0); } 45%, 62% { transform: translateX(78px); } 66%, 92% { transform: translateX(156px); } 98%, 100% { transform: translateX(0); } }
</style>
