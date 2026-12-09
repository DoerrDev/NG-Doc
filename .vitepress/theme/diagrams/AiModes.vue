<script setup lang="ts">
import { useLocale } from '../locale'

const { language, t } = useLocale()
</script>

<template>
  <figure class="ng-fig" data-animated>
    <svg viewBox="0 0 680 270" role="img" :aria-label="t('AI 动作的两种结果处理：替换选中文字会直接改写原文并弹出说明；气泡显示把结果放在选区旁的卡片里', 'Two AI result modes. Replace selection edits the original and can show notes. Show in bubble displays a card next to the selection.', 'AI 動作的兩種結果處理：取代選取文字會直接修改原文並顯示說明；氣泡顯示會將結果放在選取範圍旁的卡片中。')">
      <!-- 左：替换选中文字 -->
      <text class="title" x="20" y="28">{{ t('替换选中文字', 'Replace selection', '取代選取文字') }}</text>
      <text class="sub" :x="language === 'en' ? 173 : 140" y="28">{{ t('如「AI 润色」', 'e.g. AI Polish', '如「AI 潤飾」') }}</text>
      <rect class="editor" x="20" y="42" width="310" height="96" rx="5" />
      <rect class="editor-bar" x="20" y="42" width="310" height="16" rx="5" />
      <g class="src-r">
        <rect class="hl" x="34" y="74" width="282" height="24" rx="4" />
        <text class="txt" x="40" y="91">{{ t('i want to ask u about the 会议', 'i want to ask u about the mtg', 'i want to ask u about the 會議') }}</text>
      </g>
      <text class="txt new" x="40" y="91">I want to ask you about the meeting</text>
      <rect class="caret" x="282" y="76" width="2" height="20" />
      <g class="notes">
        <rect x="70" y="150" width="260" height="96" rx="6" />
        <text class="ntitle" x="84" y="172">{{ t('修改说明', 'Edit notes', '修改說明') }}</text>
        <text class="nline" x="84" y="194">{{ t('「u」→「you」：正式书写用完整拼写', '“u” → “you”: use the full spelling', '「u」→「you」：正式書寫使用完整拼法') }}</text>
        <text class="nline" x="84" y="214">{{ t('「会议」→「meeting」', '“mtg” → “meeting”', '「會議」→「meeting」') }}</text>
        <text class="nline" x="84" y="234">{{ t('「to ask u」→「to ask you」', '“i” → “I”', '「to ask u」→「to ask you」') }}</text>
      </g>

      <!-- 右：气泡显示 -->
      <text class="title" x="360" y="28">{{ t('气泡显示', 'Show in bubble', '氣泡顯示') }}</text>
      <text class="sub" :x="language === 'en' ? 490 : 444" y="28">{{ t('如「AI 翻译」', 'e.g. AI Translate', '如「AI 翻譯」') }}</text>
      <rect class="editor" x="360" y="42" width="300" height="96" rx="5" />
      <rect class="editor-bar" x="360" y="42" width="300" height="16" rx="5" />
      <rect class="hl" x="374" y="74" width="270" height="24" rx="4" />
      <text class="txt" x="380" y="91">{{ t('Where is the nearest station?', '¿Dónde está la estación más cercana?', 'Where is the nearest station?') }}</text>
      <g class="bubble">
        <path d="M410 150 h250 a6 6 0 0 1 6 6 v84 a6 6 0 0 1 -6 6 h-250 a6 6 0 0 1 -6 -6 v-84 a6 6 0 0 1 6 -6 z M440 150 l10 -10 l10 10" />
        <text class="ntitle" x="420" y="172">{{ t('AI 翻译', 'AI Translate', 'AI 翻譯') }}<tspan class="hint">{{ t(' · 点击复制', ' · Click to copy', ' · 點擊複製') }}</tspan></text>
        <text class="nline type" x="420" y="198">{{ t('最近的车站在哪里？', 'Where is the nearest station?', '最近的車站在哪裡？') }}</text>
        <text class="nfoot" x="420" y="236">{{ t('点击卡片复制 · Esc 或点外面关闭', 'Click card to copy · Esc or click outside', '點擊卡片複製 · 按 Esc 或點擊外部關閉') }}</text>
      </g>
    </svg>
    <figcaption>{{ t('「替换选中文字」会修改原文，并可另显示修改说明。「气泡显示」会把结果放在卡片里。选区无法写入时，替换也会改为卡片显示。', 'Replace selection updates the original and can display edit notes. Show in bubble displays the result in a card. If the selection is read-only, the replacement also appears in a card.', '「取代選取文字」會修改原文，也可以顯示修改說明。「氣泡顯示」會將結果放在卡片裡。選取範圍不可寫入時，取代結果也會顯示在卡片中。') }}</figcaption>
  </figure>
</template>

<style scoped>
.title { font: 700 16px var(--sans); fill: var(--text); }
.sub { font: 13px var(--sans); fill: var(--text-2); }
.editor { fill: var(--surface); stroke: var(--line-strong); }
.editor-bar { fill: var(--subtle); }
.hl { fill: color-mix(in srgb, var(--c-ai) 15%, var(--surface)); }
.txt { font: 14px var(--sans); fill: var(--text); }
.src-r { animation: src var(--diagram-loop) ease infinite; }
.new { opacity: 0; animation: newt var(--diagram-loop) ease infinite; }
.caret { fill: var(--text); opacity: 0; animation: newt var(--diagram-loop) steps(1) infinite; }
.notes rect, .bubble path { fill: var(--surface); stroke: color-mix(in srgb, var(--c-ai) 36%, var(--line-strong)); }
.ntitle { font: 600 12px var(--sans); fill: var(--text-2); }
.hint { font-weight: 400; }
.nline { font: 13px var(--sans); fill: var(--text); }
.nfoot { font: 12px var(--sans); fill: var(--text-2); }
.notes, .bubble { opacity: 0; }
.notes { animation: card var(--diagram-loop) ease infinite; }
.bubble { animation: card var(--diagram-loop) ease infinite; }
@keyframes src { 0%, 38% { opacity: 1; } 42%, 92% { opacity: 0; } 100% { opacity: 1; } }
@keyframes newt { 0%, 40% { opacity: 0; } 44%, 92% { opacity: 1; } 100% { opacity: 0; } }
@keyframes card {
  0%, 42% { opacity: 0; transform: translateY(8px); }
  48%, 90% { opacity: 1; transform: none; }
  97%, 100% { opacity: 0; }
}
.ng-fig { --diagram-loop: 6.5s; --diagram-pause: -5s; }
</style>
