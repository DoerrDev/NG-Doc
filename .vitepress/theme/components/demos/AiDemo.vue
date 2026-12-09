<script setup lang="ts">
import { useId } from 'vue'
import DemoStage from '../DemoStage.vue'
import { useLocale } from '../../locale'

const { language, t } = useLocale()

const clipId = 'ai-translation-' + useId()
</script>

<template>
  <DemoStage>
    <svg viewBox="0 0 320 200" role="img" :aria-label="t('演示：选中英文句子，卡片中逐字出现中文译文', 'Demo: the translation appears letter by letter in a card after a sentence is selected.', '示範：選取英文句子後，卡片中會逐字顯示中文譯文。')">
      <defs>
        <clipPath :id="clipId"><rect class="d-type" x="30" y="128" width="196" height="30" /></clipPath>
      </defs>
      <rect class="d-hl d-hl1" x="18" y="22" width="184" height="24" rx="6" />
      <rect class="d-hl d-hl2" x="18" y="48" width="140" height="24" rx="6" />
      <text class="d-text" x="22" y="40" textLength="176" lengthAdjust="spacingAndGlyphs">{{ t('Where is the nearest', '¿Dónde está la estación', 'Where is the nearest') }}</text>
      <text class="d-text" x="22" y="66" textLength="132" lengthAdjust="spacingAndGlyphs">{{ t('subway station?', 'de metro más cercana?', 'subway station?') }}</text>
      <g class="d-pop">
        <rect class="d-card" x="20" y="92" width="280" height="90" rx="6" />
        <circle class="d-busy d-pulse" cx="38" cy="111" r="3.5" />
        <text class="d-small" x="48" y="115">{{ t('AI 翻译', 'AI Translate', 'AI 翻譯') }}</text>
        <text class="d-small d-done" :x="language === 'en' ? 125 : 92" y="115">{{ t('· 点击复制', '· Click to copy', '· 點擊複製') }}</text>
        <g class="d-skel">
          <rect class="d-line" x="34" y="132" width="200" height="8" rx="4" />
          <rect class="d-line" x="34" y="150" width="140" height="8" rx="4" />
        </g>
        <text class="d-zh" x="34" y="152" textLength="190" lengthAdjust="spacingAndGlyphs" :clip-path="`url(#${clipId})`">{{ t('最近的地铁站在哪里？', 'Where’s the nearest subway station?', '最近的捷運站在哪裡？') }}</text>
      </g>
    </svg>
  </DemoStage>
</template>

<style scoped>
svg {
  --demo-color: var(--c-ai);
}

svg :is(g, rect, path, circle, text) {
  animation-duration: var(--demo-loop);
  animation-iteration-count: infinite;
}

.d-line { fill: var(--line-strong); }
.d-card { fill: var(--surface); stroke: var(--line-strong); }
.d-hl { fill: color-mix(in srgb, var(--demo-color) 17%, var(--surface)); transform-box: fill-box; transform-origin: left center; }
.d-text { fill: var(--text); font: 600 17px var(--sans); }
.d-zh { fill: var(--text); font: 650 19px var(--sans); }
.d-small { fill: var(--text-2); font: 12px var(--sans); }

/* 04 AI 翻译：选中两行，卡片带占位条弹出，译文逐字出现，最后提示点击复制 */
.d-hl1 { transform: scaleX(0); animation-name: d-hl1; }
.d-hl2 { transform: scaleX(0); animation-name: d-hl2; }
.d-pop { opacity: 0; animation-name: d-pop; }
.d-type { transform-box: fill-box; transform-origin: left center; transform: scaleX(0); animation-name: d-type; }
.d-busy { animation-name: d-busy; }
.d-done { opacity: 0; animation-name: d-done; }
.d-skel { animation-name: d-skel; }
.d-pulse { fill: var(--demo-color); }
@keyframes d-hl1 { 0%, 6% { transform: scaleX(0); } 16%, 92% { transform: scaleX(1); } 98%, 100% { transform: scaleX(0); } }
@keyframes d-hl2 { 0%, 16% { transform: scaleX(0); } 24%, 92% { transform: scaleX(1); } 98%, 100% { transform: scaleX(0); } }
@keyframes d-pop { 0%, 30% { opacity: 0; transform: translateY(8px); } 35%, 92% { opacity: 1; transform: none; } 98%, 100% { opacity: 0; } }
@keyframes d-type { 0%, 40% { transform: scaleX(0); animation-timing-function: steps(10, end); } 68%, 92% { transform: scaleX(1); } 98%, 100% { transform: scaleX(0); } }
@keyframes d-busy { 0%, 67% { opacity: 1; } 70%, 100% { opacity: 0; } }
@keyframes d-skel { 0%, 39% { opacity: 1; } 41%, 100% { opacity: 0; } }
@keyframes d-done { 0%, 69% { opacity: 0; } 73%, 92% { opacity: 1; } 98%, 100% { opacity: 0; } }
</style>
