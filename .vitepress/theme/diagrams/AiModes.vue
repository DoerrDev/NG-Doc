<template>
  <figure class="ng-fig" data-animated>
    <svg viewBox="0 0 680 270" role="img" aria-label="AI 动作的两种结果处理：替换选中文字会直接改写原文并弹出说明；气泡显示把结果放在选区旁的卡片里">
      <!-- 左：替换选中文字 -->
      <text class="title" x="20" y="28">替换选中文字</text>
      <text class="sub" x="140" y="28">如「AI 润色」</text>
      <rect class="editor" x="20" y="42" width="310" height="96" rx="5" />
      <rect class="editor-bar" x="20" y="42" width="310" height="16" rx="5" />
      <g class="src-r">
        <rect class="hl" x="34" y="74" width="282" height="24" rx="4" />
        <text class="txt" x="40" y="91">i want to ask u about the 会议</text>
      </g>
      <text class="txt new" x="40" y="91">I want to ask you about the meeting</text>
      <rect class="caret" x="282" y="76" width="2" height="20" />
      <g class="notes">
        <rect x="70" y="150" width="260" height="96" rx="6" />
        <text class="ntitle" x="84" y="172">修改说明</text>
        <text class="nline" x="84" y="194">「u」→「you」：正式书写用完整拼写</text>
        <text class="nline" x="84" y="214">「会议」→「meeting」</text>
        <text class="nline" x="84" y="234">「to ask u」→「to ask you」</text>
      </g>

      <!-- 右：气泡显示 -->
      <text class="title" x="360" y="28">气泡显示</text>
      <text class="sub" x="444" y="28">如「AI 翻译」</text>
      <rect class="editor" x="360" y="42" width="300" height="96" rx="5" />
      <rect class="editor-bar" x="360" y="42" width="300" height="16" rx="5" />
      <rect class="hl" x="374" y="74" width="270" height="24" rx="4" />
      <text class="txt" x="380" y="91">Where is the nearest station?</text>
      <g class="bubble">
        <path d="M410 150 h250 a6 6 0 0 1 6 6 v84 a6 6 0 0 1 -6 6 h-250 a6 6 0 0 1 -6 -6 v-84 a6 6 0 0 1 6 -6 z M440 150 l10 -10 l10 10" />
        <text class="ntitle" x="420" y="172">AI 翻译<tspan class="hint"> · 点击复制</tspan></text>
        <text class="nline type" x="420" y="198">最近的车站在哪里？</text>
        <text class="nfoot" x="420" y="236">点击卡片复制 · Esc 或点外面关闭</text>
      </g>
    </svg>
    <figcaption>「替换选中文字」会修改原文，并可另显示修改说明。「气泡显示」会把结果放在卡片里。选区无法写入时，替换也会改为卡片显示。</figcaption>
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
