<script setup lang="ts">
import { useLocale } from '../locale'

const { language, t } = useLocale()
</script>

<template>
  <figure class="ng-fig" data-animated>
    <svg viewBox="0 0 640 300" role="img" :aria-label="t('屏幕的 8 个边角区域示意，鼠标移到右上角停留 600 毫秒后执行显示桌面', 'Eight edge and corner zones. Hold the pointer at the top-right corner for 600 ms to show the desktop.', '螢幕的 8 個邊角區域示意圖。將滑鼠移到右上角並停留 600 毫秒，即可顯示桌面。')">
      <!-- 显示器 -->
      <rect class="bezel" x="80" y="30" width="480" height="226" rx="10" />
      <rect class="screen" x="92" y="42" width="456" height="196" />
      <rect class="stand" x="290" y="256" width="60" height="14" />
      <rect class="stand" x="256" y="270" width="128" height="6" rx="3" />

      <!-- 四条边 -->
      <rect class="edge" x="132" y="42" width="376" height="6" />
      <rect class="edge" x="132" y="232" width="376" height="6" />
      <rect class="edge" x="92" y="82" width="6" height="116" />
      <rect class="edge" x="542" y="82" width="6" height="116" />
      <!-- 四个角 -->
      <path class="corner" d="M95 82 V45 H132" />
      <path class="corner c-tr" d="M508 45 H545 V82" />
      <path class="corner" d="M545 198 V235 H508" />
      <path class="corner" d="M132 235 H95 V198" />

      <!-- 标签 -->
      <text class="lbl" x="70" y="28" text-anchor="end">{{ t('左上角', 'Top left', '左上角') }}</text>
      <text class="lbl" x="320" y="22" text-anchor="middle">{{ t('上边', 'Top edge', '上邊') }}</text>
      <text class="lbl hot" x="572" y="28">{{ t('右上角', 'Top right', '右上角') }}</text>
      <text class="lbl" :x="language === 'en' ? 562 : 572" y="146">{{ t('右边', 'Right edge', '右邊') }}</text>
      <text class="lbl" :x="language === 'en' ? 552 : 572" y="256">{{ t('右下角', 'Bottom right', '右下角') }}</text>
      <text class="lbl" x="200" y="292" text-anchor="middle">{{ t('下边', 'Bottom edge', '下邊') }}</text>
      <text class="lbl" :x="language === 'en' ? 88 : 70" y="256" text-anchor="end">{{ t('左下角', 'Bottom left', '左下角') }}</text>
      <text class="lbl" x="70" y="146" text-anchor="end">{{ t('左边', 'Left edge', '左邊') }}</text>

      <!-- 尺寸注释 -->
      <text class="note" x="320" y="70" text-anchor="middle">{{ t('边：最外侧约 ', 'Edge: about ', '邊：最外側約 ') }}<tspan class="measure">3</tspan>{{ t(' 像素的细线', ' px wide', ' 像素寬的細線') }}</text>
      <text class="note" x="320" y="92" text-anchor="middle">{{ t('角：沿两条边各延伸约 ', 'Corner: extends about ', '角：沿兩條邊各延伸約 ') }}<tspan class="measure">32</tspan>{{ t(' 像素', ' px along each edge', ' 像素') }}</text>

      <!-- 鼠标移到右上角并停留 -->
      <g class="cur">
        <path d="M0 0 L0 17 L4.5 13 L8 20 L11 18.5 L7.5 12 L13 12 Z" />
      </g>
      <circle class="ring" cx="538" cy="52" r="15" />
      <g class="toast">
        <rect x="372" y="118" width="164" height="34" rx="6" />
        <text x="454" y="140" text-anchor="middle">{{ t('停留 ', '', '停留 ') }}<tspan class="measure">600 ms</tspan>{{ t(' → 显示桌面', ' → Show desktop', ' → 顯示桌面') }}</text>
      </g>
    </svg>
    <figcaption>{{ t('8 个边角区域（蓝色）。动画演示：鼠标顶到右上角停住，满 600 毫秒后触发。', 'The eight edge and corner zones are marked in blue. In the animation, leaving the pointer in the top-right corner for 600 ms triggers the action.', '8 個邊角區域以藍色標示。動畫中，滑鼠移至右上角並停留 600 毫秒後觸發動作。') }}</figcaption>
  </figure>
</template>

<style scoped>
.bezel { fill: var(--surface); stroke: var(--line-strong); }
.screen { fill: var(--surface-2); }
.stand { fill: var(--surface-2); stroke: var(--line-strong); }
.edge { fill: var(--accent); opacity: .55; }
.corner { fill: none; stroke: var(--accent); stroke-width: 7; stroke-linecap: round; }
.lbl { font: 600 14px var(--sans); fill: var(--text); }
.lbl.hot { fill: var(--accent); }
.note { font: 15px var(--sans); fill: var(--text-2); }
.cur path { fill: var(--surface); stroke: var(--text); stroke-width: 1.4; stroke-linejoin: round; }
.cur { animation: cur var(--diagram-loop) ease-in-out infinite; }
.ring {
  fill: none; stroke: var(--accent); stroke-width: 3;
  stroke-dasharray: 95; stroke-dashoffset: 95;
  transform-origin: 538px 52px; transform: rotate(-90deg);
  animation: ring var(--diagram-loop) linear infinite;
}
.toast rect { fill: var(--accent-soft); stroke: var(--accent-line); }
.toast text { font: 13px var(--sans); fill: var(--text); }
.measure { font-family: var(--mono); }
.toast { opacity: 0; animation: toast var(--diagram-loop) ease infinite; }
.c-tr { animation: glow var(--diagram-loop) ease infinite; }
@keyframes cur {
  0%, 8% { transform: translate(300px, 160px); }
  35%, 90% { transform: translate(538px, 46px); }
  100% { transform: translate(300px, 160px); }
}
@keyframes ring {
  0%, 38% { stroke-dashoffset: 95; opacity: 1; }
  48% { stroke-dashoffset: 0; opacity: 1; }
  56%, 100% { stroke-dashoffset: 0; opacity: 0; }
}
@keyframes toast {
  0%, 48% { opacity: 0; transform: translateY(6px); }
  53%, 88% { opacity: 1; transform: none; }
  95%, 100% { opacity: 0; }
}
@keyframes glow {
  0%, 56% { stroke-width: 7; }
  60%, 85% { stroke-width: 11; }
  100% { stroke-width: 7; }
}
.ng-fig { --diagram-loop: 6s; --diagram-pause: -4.4s; }
</style>
