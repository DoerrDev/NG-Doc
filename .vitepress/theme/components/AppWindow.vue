<script setup lang="ts">
// 应用主窗口缩略图（左侧导航 + 手势列表），用 HTML 还原而不是截图，深浅色自动跟随。
// 行数据和应用 preview.png 里的手势一致；要改展示内容只改 groups。
import ActIcon from './ActIcon.vue'
import Keys from './Keys.vue'
import type { IconName, Kind } from './icons'

interface Row {
  name: string
  glyph: string // 24×24 path，画手势轨迹缩略
  tags: string[] // 触发标签；带 dir: 前缀的显示为等宽方向箭头
  icon: IconName
  kind: Kind
  keys?: string
  text?: string
  mono?: boolean
  on?: boolean
}

const groups: { title: string; rows: Row[] }[] = [
  {
    title: '按键与快捷键',
    rows: [
      { name: '关闭标签', glyph: 'M7 4v14h11M15 15l3 3-3 3', tags: ['右键 dir:↓→'], icon: 'key', kind: 'key', keys: 'ctrl+w', on: true },
      { name: '上一个桌面', glyph: 'M20 12H4M8 8l-4 4 4 4', tags: ['中键 dir:←'], icon: 'key', kind: 'key', keys: 'ctrl+win+left' },
    ],
  },
  {
    title: '网址与程序',
    rows: [
      { name: '搜索', glyph: 'M12 4v16M8 16l4 4 4-4', tags: ['右键 dir:↑↓'], icon: 'url', kind: 'url', text: 'google.com/search?q={selection}', mono: true },
      { name: '打开语雀', glyph: 'M8 5h8v14H8zM4 4h3M4 4v3', tags: ['↖ 左上角', '滚轮↓'], icon: 'app', kind: 'app', text: '语雀' },
    ],
  },
  {
    title: '截图与 AI',
    rows: [
      { name: '截图', glyph: 'M5 5h8v14H5zM19 4v16', tags: ['→ 右边', '滚轮↑'], icon: 'cut', kind: 'tool', text: '区域截图' },
      { name: 'translate', glyph: 'M5 5h14L10 20', tags: ['右键 dir:→↓'], icon: 'ai', kind: 'ai', text: 'AI 翻译' },
    ],
  },
]

const nav = [
  { text: '全局', n: 21, on: true, indent: true },
  { cap: '程序专属配置' },
  { text: 'chrome', n: 2, indent: true },
  { text: '语雀', n: 1, indent: true },
]

function splitTag(tag: string) {
  const i = tag.indexOf('dir:')
  return i < 0 ? { label: tag, dir: '' } : { label: tag.slice(0, i).trim(), dir: tag.slice(i + 4) }
}
</script>

<template>
  <div class="ng-win" role="img" aria-label="NextGestures 主窗口：左侧是配置组导航，右侧是全局手势列表">
    <aside class="nav">
      <span class="logo">NextGestures</span>
      <span class="nv"><ActIcon icon="gesture" size="sm" class="bare" />手势</span>
      <template v-for="(item, i) in nav" :key="i">
        <span v-if="item.cap" class="cap">{{ item.cap }}</span>
        <span v-else class="nv" :class="{ on: item.on, indent: item.indent }">{{ item.text }}<em>{{ item.n }}</em></span>
      </template>
      <span class="nv"><ActIcon icon="ai" size="sm" class="bare" />AI 动作<em>5</em></span>
      <span class="nv"><ActIcon icon="gear" size="sm" class="bare" />设置</span>
    </aside>

    <div class="main">
      <div class="bar">
        <b>全局手势</b><small>21 个 · 已启用</small>
        <span class="add">＋ 新增手势</span>
      </div>
      <template v-for="g in groups" :key="g.title">
        <div class="grp">{{ g.title }}</div>
        <div v-for="r in g.rows" :key="r.name" class="row" :class="{ on: r.on }">
          <span class="glyph">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path :d="r.glyph" /></svg>
          </span>
          <b class="name">{{ r.name }}</b>
          <span class="trig">
            <span v-for="t in r.tags" :key="t" class="tag">
              {{ splitTag(t).label }}<span v-if="splitTag(t).dir" class="dir">{{ splitTag(t).dir }}</span>
            </span>
          </span>
          <span class="act">
            <ActIcon :icon="r.icon" :kind="r.kind" size="sm" />
            <Keys v-if="r.keys" :k="r.keys" size="sm" />
            <span v-else :class="{ mono: r.mono }">{{ r.text }}</span>
          </span>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.ng-win {
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr);
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  background: radial-gradient(500px 300px at -10% -20%, var(--mica-a), transparent 65%), var(--mica);
  box-shadow: var(--shadow-lg);
  color: var(--text);
  font: 12px/1.5 var(--sans);
  text-align: left;
  user-select: none;
}

.nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 8px;
}

.logo {
  padding: 2px 6px 10px;
  font: 700 18px/1 var(--hand);
}

.nv {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 8px;
  border-radius: 6px;
  color: var(--text-2);
}

.nv.indent {
  margin-left: 10px;
}

.nv.on {
  background: var(--subtle-2);
  color: var(--text);
  font-weight: 600;
}

.nv.on::before {
  content: '';
  position: absolute;
  top: 9px;
  bottom: 9px;
  left: -4px;
  width: 3px;
  border-radius: 3px;
  background: var(--accent);
}

.nv em {
  margin-left: auto;
  color: var(--text-3);
  font: 10px var(--mono);
  font-style: normal;
}

.nv :deep(.bare) {
  background: none;
  color: var(--text-3);
}

.cap {
  padding: 8px 8px 2px;
  color: var(--text-3);
  font-size: 10.5px;
}

.main {
  min-width: 0;
  margin-top: 6px;
  padding: 10px;
  border-left: 1px solid var(--line);
  border-top: 1px solid var(--line);
  border-radius: 10px 0 0 0;
  background: var(--bg);
}

.bar {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.bar b {
  font-size: 14px;
  font-weight: 650;
}

.bar small {
  color: var(--text-3);
  font-size: 11px;
}

.add {
  display: inline-flex;
  align-items: center;
  height: 24px;
  margin-left: auto;
  padding: 0 10px;
  border-radius: 6px;
  background: var(--accent);
  color: var(--on-accent);
  font-size: 11px;
  font-weight: 600;
}

.grp {
  padding: 6px 6px 2px;
  color: var(--text-3);
  font-size: 10.5px;
}

.row {
  display: grid;
  grid-template-columns: 34px minmax(60px, 1fr) minmax(70px, 0.9fr) minmax(80px, 1.15fr);
  align-items: center;
  gap: 10px;
  padding: 5px 6px;
  border-radius: 8px;
}

.row.on {
  background: var(--surface);
  box-shadow: var(--shadow), inset 0 0 0 1px var(--accent-line);
}

.glyph {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: var(--surface-2);
  color: var(--accent);
}

.row.on .glyph {
  border-color: var(--accent-line);
  background: var(--accent-soft);
}

.glyph svg {
  width: 20px;
  height: 20px;
}

.name {
  overflow: hidden;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trig {
  display: flex;
  gap: 4px;
  min-width: 0;
  overflow: hidden;
}

.tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 6px;
  border: 1px solid var(--line);
  border-radius: 5px;
  background: var(--surface);
  color: var(--text-2);
  font-size: 10.5px;
  white-space: nowrap;
}

.dir {
  color: var(--text);
  font: 600 11px var(--mono);
  letter-spacing: 1px;
}

.act {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  overflow: hidden;
  color: var(--text-2);
  white-space: nowrap;
}

.act > span:last-child {
  overflow: hidden;
  text-overflow: ellipsis;
}

.mono {
  font: 11px var(--mono);
}

@media (max-width: 640px) {
  .ng-win {
    grid-template-columns: minmax(0, 1fr);
  }

  .nav {
    display: none;
  }

  .main {
    margin-top: 0;
    border: 0;
    border-radius: 0;
  }

  .row {
    grid-template-columns: 34px minmax(60px, 1fr) minmax(80px, 1fr);
  }

  .trig {
    display: none;
  }
}
</style>
