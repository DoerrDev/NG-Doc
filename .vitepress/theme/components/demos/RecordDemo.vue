<script setup lang="ts">
import DemoStage from '../DemoStage.vue'
import { useLocale } from '../../locale'

const { t } = useLocale()
</script>

<template>
  <DemoStage>
    <svg viewBox="0 0 320 200" role="img" :aria-label="t('演示：框选区域开始录屏，停止后导出 MP4 或 GIF', 'Demo: select an area to record, then stop and export it as MP4 or GIF.', '示範：框選區域後開始錄影，停止後匯出 MP4 或 GIF。')">
      <rect class="d-line" x="80" y="56" width="150" height="7" rx="3" />
      <rect class="d-line" x="80" y="74" width="110" height="7" rx="3" />
      <rect class="d-line" x="80" y="92" width="136" height="7" rx="3" />
      <g class="f-rec">
        <circle class="f-ball" cx="100" cy="122" r="9" />
        <rect class="f-sel" x="60" y="34" width="200" height="112" />
        <rect class="d-toolbar" x="96" y="154" width="128" height="24" rx="3" />
        <text class="d-btn f-start" x="160" y="170" text-anchor="middle">{{ t('开始录制', 'Start recording', '開始錄影') }}</text>
        <text class="d-btn f-stop" x="160" y="170" text-anchor="middle">{{ t('停止录制', 'Stop recording', '停止錄影') }}</text>
        <g class="f-time">
          <circle class="f-red" cx="232" cy="22" r="5" />
          <text class="d-mono f-t1" x="242" y="26">00:01</text>
          <text class="d-mono f-t2" x="242" y="26">00:02</text>
          <text class="d-mono f-t3" x="242" y="26">00:03</text>
        </g>
      </g>
      <g class="f-files">
        <rect class="d-card export" x="64" y="72" width="84" height="40" rx="6" />
        <text class="d-file" x="106" y="97" text-anchor="middle">{{ t('录屏.mp4', 'demo.mp4', '錄影.mp4') }}</text>
        <rect class="d-card export" x="168" y="72" width="84" height="40" rx="6" />
        <text class="d-file" x="210" y="97" text-anchor="middle">{{ t('录屏.gif', 'demo.gif', '錄影.gif') }}</text>
      </g>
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
.d-toolbar { fill: var(--surface); stroke: var(--line-strong); }
.d-card { fill: var(--surface); stroke: var(--line-strong); }
.d-btn { fill: var(--text); font: 600 12px var(--sans); }
.d-mono { fill: var(--text); font: 11px var(--mono); }
.d-file { fill: var(--text); font: 13px var(--mono); }

/* 06 区域录屏：蓝框 → 开始录制变红框计时 → 导出 MP4 / GIF */
.f-ball { fill: var(--demo-color); animation-name: f-ball; animation-timing-function: ease-in-out; }
.f-rec { animation-name: f-rec; }
.f-sel { fill: none; stroke-width: 3; stroke-dasharray: 8 5; animation-name: f-sel; }
.f-start { animation-name: f-start; }
.f-stop,
.f-time { opacity: 0; animation-name: f-stop; }
.f-red { fill: var(--danger); animation-name: f-record-dot; }
.f-t1 { animation-name: f-t1; }
.f-t2 { opacity: 0; animation-name: f-t2; }
.f-t3 { opacity: 0; animation-name: f-t3; }
.f-files { opacity: 0; animation-name: f-files; }
@keyframes f-ball { 0%, 30% { transform: none; } 45% { transform: translate(60px, -6px); } 60% { transform: translate(120px, 4px); } 72%, 100% { transform: translate(140px, 0); } }
@keyframes f-rec { 0%, 4% { opacity: 0; } 10%, 74% { opacity: 1; } 79%, 100% { opacity: 0; } }
@keyframes f-sel { 0%, 26% { stroke: var(--demo-color); } 28%, 100% { stroke: var(--danger); } }
@keyframes f-start { 0%, 26% { opacity: 1; } 28%, 100% { opacity: 0; } }
@keyframes f-stop { 0%, 26% { opacity: 0; } 28%, 100% { opacity: 1; } }
@keyframes f-record-dot {
  0%, 32%, 48%, 64%, 100% { opacity: 1; }
  40%, 56%, 72% { opacity: .2; }
}
@keyframes f-t1 { 0%, 43% { opacity: 1; } 44%, 100% { opacity: 0; } }
@keyframes f-t2 { 0%, 43% { opacity: 0; } 44%, 59% { opacity: 1; } 60%, 100% { opacity: 0; } }
@keyframes f-t3 { 0%, 59% { opacity: 0; } 60%, 100% { opacity: 1; } }
@keyframes f-files { 0%, 78% { opacity: 0; transform: translateY(10px); } 80%, 93% { opacity: 1; transform: none; } 99%, 100% { opacity: 0; } }
.export { stroke: var(--demo-color); fill: color-mix(in srgb, var(--demo-color) 9%, var(--surface)); }
</style>
