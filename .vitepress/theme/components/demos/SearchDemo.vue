<script setup lang="ts">
import { useId } from 'vue'
import DemoStage from '../DemoStage.vue'
import { useLocale } from '../../locale'

const { t } = useLocale()

const clipId = 'search-url-' + useId()
</script>

<template>
  <DemoStage grid>
    <svg viewBox="0 0 320 200" role="img" :aria-label="t('演示：选中一个词再画手势，浏览器打开该词的搜索结果', 'Demo: select a word and draw a gesture to open its search results in the browser.', '示範：選取文字後畫出手勢，瀏覽器就會開啟該詞的搜尋結果。')">
      <defs>
        <clipPath :id="clipId"><rect class="e-type" x="34" y="78" width="250" height="16" /></clipPath>
      </defs>
      <rect class="d-hl e-hl" x="56" y="24" width="128" height="24" rx="6" />
      <text class="d-text" x="22" y="42">{{ t('试试', 'Try', '試試') }}</text>
      <text class="d-text" x="60" y="42" textLength="120" lengthAdjust="spacingAndGlyphs">NextGestures</text>
      <text class="d-text" x="190" y="42">{{ t('吧', '!', '吧') }}</text>
      <path class="e-stroke" pathLength="1" d="M120 164 Q120 124 121 92 Q177 90 250 92" />
      <circle class="e-dot" cx="120" cy="164" r="4" />
        <circle class="e-turn" cx="121" cy="92" r="4" />
      <g class="e-br">
        <rect class="d-card" x="14" y="64" width="292" height="122" rx="6" />
        <rect class="d-chrome" x="15" y="65" width="290" height="34" rx="6" />
        <rect class="d-addr" x="26" y="74" width="270" height="18" rx="9" />
        <text class="d-mono" x="38" y="87" :clip-path="`url(#${clipId})`">google.com/search?q=NextGestures</text>
        <g class="e-res">
          <rect class="d-link" x="30" y="114" width="150" height="7" rx="3" />
          <rect class="d-line" x="30" y="128" width="240" height="6" rx="3" />
          <rect class="d-link" x="30" y="150" width="120" height="7" rx="3" />
          <rect class="d-line" x="30" y="164" width="210" height="6" rx="3" />
        </g>
      </g>
    </svg>
  </DemoStage>
</template>

<style scoped>
svg {
  --demo-color: var(--c-url);
}

svg :is(g, rect, path, circle, text) {
  animation-duration: var(--demo-loop);
  animation-iteration-count: infinite;
}

.d-chrome { fill: var(--subtle); }
.d-line { fill: var(--line-strong); }
.d-link { fill: color-mix(in srgb, var(--demo-color) 62%, var(--surface)); }
.d-card { fill: var(--surface); stroke: var(--line-strong); }
.d-addr { fill: var(--surface-2); stroke: var(--line); }
.d-hl { fill: color-mix(in srgb, var(--demo-color) 17%, var(--surface)); transform-box: fill-box; transform-origin: left center; }
.d-text { fill: var(--text); font: 600 17px var(--sans); }
.d-mono { fill: var(--text); font: 11px var(--mono); }

/* 05 选中就搜：选词、画手势、浏览器打开并填好搜索词 */
.e-hl { transform: scaleX(0); animation-name: e-hl; }
.e-stroke { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; animation-name: e-stroke; }
.e-dot { fill: var(--accent); opacity: 0; animation-name: e-dot; }
.e-br { opacity: 0; animation-name: e-br; }
.e-type { transform-box: fill-box; transform-origin: left center; transform: scaleX(0); animation-name: e-type; }
.e-res { opacity: 0; animation-name: e-res; }
@keyframes e-hl { 0%, 4% { transform: scaleX(0); } 14%, 92% { transform: scaleX(1); } 98%, 100% { transform: scaleX(0); } }
@keyframes e-dot { 0%, 18% { opacity: 0; } 21%, 46% { opacity: 1; } 50%, 100% { opacity: 0; } }
@keyframes e-stroke { 0%, 22% { stroke-dashoffset: 1; opacity: 1; } 42%, 46% { stroke-dashoffset: 0; opacity: 1; } 50%, 100% { stroke-dashoffset: 0; opacity: 0; } }
@keyframes e-br { 0%, 48% { opacity: 0; transform: translateY(10px); } 53%, 92% { opacity: 1; transform: none; } 98%, 100% { opacity: 0; } }
@keyframes e-type { 0%, 54% { transform: scaleX(0); animation-timing-function: steps(14, end); } 72%, 92% { transform: scaleX(1); } 98%, 100% { transform: scaleX(0); } }
@keyframes e-res { 0%, 73% { opacity: 0; } 78%, 92% { opacity: 1; } 98%, 100% { opacity: 0; } }
.e-turn { fill: var(--surface); stroke: var(--accent); stroke-width: 2; opacity: 0; animation-name: show-turn; }
@keyframes show-turn {
  0%, 34%, 50%, 100% { opacity: 0; }
  37%, 46% { opacity: 1; }
}
</style>
