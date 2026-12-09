<script setup lang="ts">
import { useLocale } from '../locale'

const { t } = useLocale()
</script>

<template>
  <figure class="ng-fig">
    <svg viewBox="0 0 640 330" role="img" :aria-label="t('NextGestures 选择手势的顺序：先看前台程序是否交给程序自带手势，再找程序配置组，最后找 Global', 'NextGestures checks whether the active app handles its own gestures, then looks for a match in the app profile and finally in Global.', 'NextGestures 會先檢查前景程式是否使用內建手勢，再到程式設定群組尋找，再到 Global 尋找。')">
      <defs>
        <marker id="ng-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill="var(--text-2)" />
        </marker>
      </defs>

      <g class="box start"><rect x="190" y="10" width="260" height="40" rx="8" /><text x="320" y="36">{{ t('画出手势 / 按下快捷键', 'Draw a gesture / press a hotkey', '畫出手勢／按下快速鍵') }}</text></g>
      <text class="hint" x="470" y="36">{{ t('以当时的前台程序为准', 'Use the active app', '依當時的前景程式判斷') }}</text>

      <g class="box q"><rect x="150" y="80" width="340" height="42" rx="6" /><text x="320" y="107">{{ t('这个程序设为「交给程序自带手势」？', 'Use the app’s own gestures?', '已設為「交給程式內建手勢」？') }}</text></g>
      <g class="box q"><rect x="150" y="162" width="340" height="42" rx="6" /><text x="320" y="189">{{ t('它的程序配置组里有匹配的手势？', 'Match in the app profile?', '程式設定群組中有符合的手勢？') }}</text></g>
      <g class="box q"><rect x="150" y="244" width="340" height="42" rx="6" /><text x="320" y="271">{{ t('Global 里有匹配的手势？', 'Match in Global?', 'Global 中有符合的手勢？') }}</text></g>

      <g class="box out off"><rect x="520" y="80" width="110" height="42" rx="6" /><text x="575" y="107">{{ t('原样交给程序', 'Pass through', '原樣交給程式') }}</text></g>
      <g class="box out ok"><rect x="520" y="162" width="110" height="42" rx="6" /><text x="575" y="189">{{ t('执行它', 'Run it', '執行手勢') }}</text></g>
      <g class="box out ok"><rect x="520" y="244" width="110" height="42" rx="6" /><text x="575" y="271">{{ t('执行它', 'Run it', '執行手勢') }}</text></g>
      <g class="box out none"><rect x="10" y="244" width="110" height="42" rx="6" /><text x="65" y="266">{{ t('什么都不做', 'Do nothing', '不執行動作') }}</text><text class="tiny" x="65" y="280">{{ t('（短按会补发点击）', '(tap sends click)', '（短按會補送點擊）') }}</text></g>

      <path class="arr" d="M320 50 V78" marker-end="url(#ng-arrow)" />
      <path class="arr" d="M320 122 V160" marker-end="url(#ng-arrow)" />
      <path class="arr" d="M320 204 V242" marker-end="url(#ng-arrow)" />
      <path class="arr" d="M490 101 H518" marker-end="url(#ng-arrow)" />
      <path class="arr" d="M490 183 H518" marker-end="url(#ng-arrow)" />
      <path class="arr" d="M490 265 H518" marker-end="url(#ng-arrow)" />
      <path class="arr" d="M150 265 H122" marker-end="url(#ng-arrow)" />

      <text class="yn" x="326" y="146">{{ t('否', 'No', '否') }}</text>
      <text class="yn" x="326" y="228">{{ t('否', 'No', '否') }}</text>
      <text class="yn" x="496" y="95">{{ t('是', 'Yes', '是') }}</text>
      <text class="yn" x="496" y="177">{{ t('是', 'Yes', '是') }}</text>
      <text class="yn" x="496" y="259">{{ t('是', 'Yes', '是') }}</text>
      <text class="yn" x="130" y="259">{{ t('否', 'No', '否') }}</text>

      <text class="hint" x="20" y="318">{{ t('程序配置组一旦匹配，就不会再看 Global；两边的手势不会合并比较。', 'A match in the app profile takes precedence. NextGestures evaluates each profile on its own.', '程式設定群組有符合的手勢時，會直接執行。兩個群組會分開比對。') }}</text>
    </svg>
    <figcaption>{{ t('优先判断前台程序，再回退到全局配置。', 'Check the active app first, then fall back to Global.', '優先檢查前景程式，再使用全域設定。') }}</figcaption>
  </figure>
</template>

<style scoped>
.box rect { fill: var(--surface-2); stroke: var(--line-strong); }
.box text { font: 600 14px var(--sans); fill: var(--text); text-anchor: middle; }
.box .tiny { font: 11px var(--sans); fill: var(--text-2); }
.start rect { fill: var(--accent-soft); stroke: var(--accent-line); }
.start text { fill: var(--text); }
.ok rect { fill: color-mix(in srgb, var(--ok) 12%, var(--surface)); stroke: var(--ok); }
.off rect { fill: color-mix(in srgb, var(--c-app) 10%, var(--surface)); stroke: var(--c-app); }
.none rect { fill: var(--surface-2); stroke: var(--line-strong); }
.arr { fill: none; stroke: var(--text-2); stroke-width: 1.4; }
.yn { font: 15px var(--sans); fill: var(--accent); }
.hint { font: 15px var(--sans); fill: var(--text-2); }
</style>
