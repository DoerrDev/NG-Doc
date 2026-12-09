<script setup lang="ts">
import DemoStage from '../DemoStage.vue'
import { useLocale } from '../../locale'

const { t } = useLocale()
</script>

<template>
  <DemoStage grid>
    <svg viewBox="0 0 320 200" role="img" :aria-label="t('演示：按住右键向下滚动滚轮，最小化当前窗口', 'Demo: hold the right mouse button and scroll down to minimize the active window.', '示範：按住右鍵並向下滾動滾輪，將目前視窗最小化。')">
      <g transform="translate(36 30)">
        <rect class="d-mouse" x="0" y="0" width="76" height="118" rx="38" />
        <path class="b-rb" d="M38 0 A38 38 0 0 1 76 38 V46 H38 Z" />
        <path class="d-thin" d="M38 0 V46 M0 46 H76" />
        <rect class="d-mouse" x="33" y="14" width="10" height="22" rx="5" />
        <g class="b-wh"><path class="d-chev" d="M32 58 l6 6 l6 -6 M32 68 l6 6 l6 -6" /></g>
      </g>
      <text class="demo-label" x="22" y="186">{{ t('按住右键 + 向下滚', 'Right button + scroll ↓', '按住右鍵並向下滾') }}</text>
      <g class="b-win">
        <rect class="d-card" x="150" y="40" width="150" height="104" rx="4" />
        <rect class="d-chrome" x="151" y="41" width="148" height="16" rx="6" />
        <rect class="d-line" x="164" y="72" width="110" height="6" rx="3" />
        <rect class="d-line" x="164" y="88" width="124" height="6" rx="3" />
        <rect class="d-line" x="164" y="104" width="80" height="6" rx="3" />
      </g>
      <rect class="d-chrome" x="184" y="170" width="128" height="24" rx="6" />
      <rect class="b-ico" x="234" y="175" width="24" height="14" rx="2" />
      <g class="b-key">
          <rect class="d-card" x="182" y="10" width="34" height="22" rx="4" />
          <text class="d-key" x="199" y="25" text-anchor="middle">Win</text>
          <rect class="d-card" x="221" y="10" width="22" height="22" rx="4" />
          <text class="d-key" x="232" y="25" text-anchor="middle">↓</text>
          <text class="demo-label" x="251" y="25">{{ t('最小化', 'Minimize', '最小化') }}</text>
        </g>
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
.d-line { fill: var(--line-strong); }
.d-card { fill: var(--surface); stroke: var(--line-strong); }
.d-mouse { fill: var(--surface); stroke: var(--line-strong); }
.d-thin { fill: none; stroke: var(--line-strong); stroke-width: 1.5; stroke-linecap: round; }
.d-chev { fill: none; stroke: var(--accent); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.demo-label { fill: var(--text-2); font: 14px var(--sans); }
.d-key { fill: var(--text); font: 600 12px var(--mono); }

/* 02 滚轮触发：右键按住，滚轮向下，窗口最小化到任务栏 */
.b-rb { fill: var(--demo-color); opacity: 0; animation-name: b-rb; }
.b-wh { opacity: 0; animation-name: b-wh; }
.b-win { transform-box: fill-box; transform-origin: 50% 100%; animation-name: b-win; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
.b-ico { fill: var(--surface); stroke: var(--line-strong); animation-name: b-ico; }
.b-key { opacity: 0; animation-name: b-key; }
@keyframes b-rb { 0%, 10% { opacity: 0; } 14%, 86% { opacity: 1; } 92%, 100% { opacity: 0; } }
@keyframes b-wh {
  0%, 26% { opacity: 0; transform: translateY(-6px); }
  32% { opacity: 1; transform: translateY(0); }
  42%, 100% { opacity: 0; transform: translateY(10px); }
}
@keyframes b-win {
  0%, 42% { opacity: 1; transform: none; }
  56%, 88% { opacity: 0; transform: translate(21px, 40px) scale(.12); }
  89% { opacity: 0; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes b-ico { 0%, 54% { fill: var(--surface); } 58%, 88% { fill: var(--demo-color); } 94%, 100% { fill: var(--surface); } }
@keyframes b-key { 0%, 40% { opacity: 0; transform: translateY(6px); } 46%, 88% { opacity: 1; transform: none; } 94%, 100% { opacity: 0; } }
</style>
