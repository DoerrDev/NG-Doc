<template>
  <figure class="ng-fig narrow" data-animated>
    <svg viewBox="0 0 366 342" role="img" :aria-label="t('默认截图流程：触发后画面冻结，拖选或单击吸附选区，标注，最后复制、保存或贴到屏幕', 'By default, the screen freezes when you start a capture. Drag to select an area or click to snap to a window, annotate, then copy, save, or pin the image.', '預設截圖流程：觸發後畫面凍結，拖曳選取範圍或點擊貼齊視窗，標註後即可複製、儲存或貼到螢幕。')">
      <g v-for="(s, i) in steps" :key="i" :transform="`translate(${14 + (i % 2) * 178} ${Math.floor(i / 2) * 175})`">
        <g class="step">
          <rect x="-1" y="10" width="18" height="19" rx="4" />
          <text class="num" x="8" y="24" text-anchor="middle">{{ i + 1 }}</text>
        </g>
        <text class="title" x="22" y="24">{{ s }}</text>
        <rect class="scr" x="0" y="38" width="160" height="104" rx="4" />
      </g>

      <!-- ① 画面冻结 -->
      <g transform="translate(14 0)">
        <rect class="win" x="14" y="52" width="92" height="62" rx="4" />
        <rect class="win-bar" x="14" y="52" width="92" height="12" />
        <rect class="win" x="70" y="84" width="76" height="46" rx="4" />
        <rect class="win-bar" x="70" y="84" width="76" height="10" />
        <rect class="freeze" x="0" y="38" width="160" height="104" rx="4" />
        <text class="snow" x="148" y="58" text-anchor="end">❄</text>
      </g>

      <!-- ② 拖选 / 吸附 -->
      <g transform="translate(192 0)">
        <rect class="dim" x="0" y="38" width="160" height="104" rx="4" />
        <rect class="win soft" x="14" y="52" width="92" height="62" rx="4" />
        <rect class="sel grow" x="30" y="60" width="96" height="62" rx="4" />
        <path class="cursor-x" d="M0 -7 V7 M-7 0 H7" />
        <text class="tiny" x="80" y="160" text-anchor="middle">{{ t('拖选，或单击吸附窗口', 'Drag or click to snap', '拖曳選取或點擊貼齊視窗') }}</text>
      </g>

      <!-- ③ 标注 + 工具栏 -->
      <g transform="translate(14 175)">
        <rect class="dim" x="0" y="38" width="160" height="104" rx="4" />
        <rect class="sel-fixed" x="30" y="52" width="100" height="58" rx="4" />
        <rect class="mark" x="44" y="62" width="40" height="26" rx="2" />
        <path class="arrow-mark" d="M118 98 L92 78 M92 78 l9 1 M92 78 l2 8" />
        <g class="bar"><rect x="30" y="116" width="100" height="18" rx="3" />
          <circle v-for="k in 6" :key="k" :cx="36 + k * 13" cy="125" r="3.2" />
        </g>
        <text class="tiny" x="80" y="160" text-anchor="middle">{{ t('标注后选区锁定', 'Annotations lock the area', '標註後會鎖定範圍') }}</text>
      </g>

      <!-- ④ 输出 -->
      <g transform="translate(192 175)">
        <g class="out" v-for="(o, i) in outs" :key="o.k" :transform="`translate(10 ${48 + i * 30})`">
          <rect width="140" height="24" rx="4" />
          <text class="key" x="10" y="17">{{ o.k }}</text>
          <text class="what" x="132" y="17" text-anchor="end">{{ o.t }}</text>
        </g>
        <text class="tiny" x="80" y="160" text-anchor="middle">{{ t('任何时候按 Esc 退出截图', 'Esc exits capture', '隨時可按 Esc 結束截圖') }}</text>
      </g>

    </svg>
    <figcaption>{{ t('框选并标注后，可以保存、复制或把选区贴到屏幕上。', 'After selecting and annotating an area, you can save it, copy it, or pin it to your screen.', '框選並標註後，可以儲存、複製或將選取的範圍貼到螢幕上。') }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '../locale'

const { t } = useLocale()

const steps = computed(() => [
  t('默认冻结画面', 'Freeze by default', '預設凍結畫面'),
  t('框选区域', 'Select an area', '框選範圍'),
  t('标注', 'Annotate', '標註'),
  t('复制 / 保存 / 贴图', 'Copy / Save / Pin', '複製／儲存／貼圖'),
])
const outs = computed(() => [
  { k: 'Ctrl+C', t: t('复制并退出', 'Copy & exit', '複製並結束') },
  { k: 'Ctrl+S', t: t('保存 PNG', 'Save PNG', '儲存 PNG') },
  { k: 'Ctrl+T', t: t('贴到屏幕', 'Pin image', '貼到螢幕') },
])
</script>

<style scoped>
svg { max-width: 450px; margin-inline: auto; }
.num { font: 700 15px var(--sans); fill: var(--text); }
.step rect { fill: color-mix(in srgb, var(--c-tool) 14%, var(--surface)); }
.title { font: 700 14px var(--sans); fill: var(--text); }
.scr { fill: var(--surface-2); stroke: var(--line-strong); }
.win { fill: var(--surface); stroke: var(--line-strong); }
.win.soft { stroke: var(--c-tool); stroke-width: 2; animation: hl var(--diagram-loop) ease infinite; }
.win-bar { fill: var(--subtle); }
.freeze { fill: var(--accent-soft); opacity: .35; }
.snow { font-size: 16px; fill: var(--accent); }
.dim { fill: var(--text-3); opacity: .28; }
.sel, .sel-fixed { fill: var(--surface); stroke: var(--c-tool); stroke-width: 2; }
.sel { stroke-dasharray: 5 3; transform-origin: 30px 60px; animation: grow var(--diagram-loop) ease-in-out infinite; }
.cursor-x { stroke: var(--text); stroke-width: 1.6; animation: cx var(--diagram-loop) ease-in-out infinite; }
.mark { fill: none; stroke: var(--danger); stroke-width: 2; }
.arrow-mark { fill: none; stroke: var(--danger); stroke-width: 2; stroke-linecap: round; }
.bar rect { fill: var(--surface); stroke: var(--line-strong); }
.bar circle { fill: var(--c-tool); opacity: .8; }
.out rect { fill: var(--surface); stroke: var(--line-strong); }
.key { font: 700 12px var(--mono); fill: var(--text); }
.what { font: 12px var(--sans); fill: var(--text); }
.tiny { font: 14px var(--sans); fill: var(--text-2); }
.foot { font: 15px var(--sans); fill: var(--text-2); }
@keyframes grow {
  0%, 10% { transform: scale(0); opacity: 0; }
  12% { opacity: 1; }
  45%, 60% { transform: scale(1); opacity: 1; }
  66% { opacity: 0; }
  70%, 100% { opacity: 0; transform: scale(1); }
}
@keyframes cx {
  0%, 10% { transform: translate(30px, 60px); }
  45%, 60% { transform: translate(126px, 122px); }
  70% { transform: translate(60px, 80px); }
  100% { transform: translate(30px, 60px); }
}
@keyframes hl {
  0%, 66% { opacity: 0; }
  72%, 94% { opacity: 1; }
  100% { opacity: 0; }
}
.ng-fig { --diagram-loop: 6s; --diagram-pause: -3.2s; }
</style>
