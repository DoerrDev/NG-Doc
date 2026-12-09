<script setup lang="ts">
// 皮肤卡片里的应用窗口缩略：颜色全部读外层设置的皮肤变量（--bg、--accent…）
import { useLocale } from '../locale'
import { GESTURES, type Gesture, type HomeText } from './data'
import { humanize } from './trail'

const { t } = useLocale()
const rows = [0, 1, 3, 2, 4].map((i) => GESTURES[i])
const nav: HomeText[] = [
  ['手势', 'Gestures', '手勢'],
  ['AI 动作', 'AI Actions', 'AI 動作'],
  ['截图与录屏', 'Capture & Record', '擷取與錄影'],
  ['外观', 'Appearance', '外觀'],
  ['设置', 'Settings', '設定'],
]
const profiles: [HomeText, number][] = [
  [['全局', 'Global', '全域'], 12],
  [['Chrome', 'Chrome', 'Chrome'], 5],
  [['VS Code', 'VS Code', 'VS Code'], 3],
]

function glyph(g: Gesture) {
  const p = humanize(g.pts, 5).map(([x, y]) => [2 + x * 20, 2 + y * 20])
  return { points: p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' '), end: p[p.length - 1] }
}
const glyphs = rows.map(glyph)
</script>

<template>
  <div class="ngw" aria-hidden="true">
    <div class="bar"><span class="title">NextGestures</span><span class="ctl"><i /><i /><i /></span></div>
    <div class="body">
      <aside class="side">
        <div v-for="(n, i) in nav" :key="n[1]" class="nav" :class="{ on: i === 0 }">{{ t(...n) }}</div>
        <div class="sep">{{ t('配置组', 'Profiles', '設定組') }}</div>
        <div v-for="([n, c], i) in profiles" :key="n[1]" class="prof" :class="{ on: i === 0 }">{{ t(...n) }}<b>{{ c }}</b></div>
      </aside>
      <main class="main">
        <div class="h"><span>{{ t('全局手势', 'Global gestures', '全域手勢') }}</span><span class="new">+ {{ t('新建手势', 'New gesture', '新增手勢') }}</span></div>
        <div v-for="(g, i) in rows" :key="g.key" class="row" :class="{ sel: i === 1 }">
          <svg viewBox="0 0 24 24" class="glyph"><polyline :points="glyphs[i].points" /><circle :cx="glyphs[i].end[0]" :cy="glyphs[i].end[1]" r="1.8" /></svg>
          <span class="name">{{ t(...g.name) }}</span>
          <span class="key">{{ g.key }}</span>
          <span class="act" :style="{ '--k': `var(--c-${g.kind})` }">{{ t(...g.act) }}</span>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.ngw {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: min(calc(var(--r) + 4px), 24px);
  background: var(--bg);
  color: var(--text);
  font-size: 12.5px;
  line-height: 1.4;
  box-shadow: 0 30px 70px -24px rgba(0, 0, 0, 0.6), 0 2px 6px rgba(0, 0, 0, 0.12);
}

.bar {
  display: flex;
  align-items: center;
  height: 32px;
  padding-left: 14px;
  border-bottom: 1px solid var(--line);
  background: linear-gradient(110deg, var(--mica-a), var(--mica-b));
}

.title {
  color: var(--text-2);
  font-size: 12px;
  font-weight: 600;
}

.ctl {
  display: flex;
  height: 100%;
  margin-left: auto;
}

.ctl i {
  position: relative;
  width: 40px;
}

.ctl i::after {
  content: '';
  position: absolute;
  left: 15px;
  top: 15px;
  width: 10px;
  height: 1px;
  background: var(--text-2);
}

.ctl i:nth-child(2)::after {
  top: 11px;
  width: 9px;
  height: 9px;
  border: 1px solid var(--text-2);
  background: none;
}

.ctl i:nth-child(3)::after {
  left: 14px;
  width: 12px;
  transform: rotate(45deg);
}

.body {
  display: grid;
  grid-template-columns: 148px minmax(0, 1fr);
}

.side {
  padding: 10px 8px;
  border-right: 1px solid var(--line);
  background: linear-gradient(180deg, var(--mica-a), transparent 70%), var(--bg);
}

.nav,
.prof {
  display: flex;
  align-items: center;
  height: 30px;
  padding: 0 10px;
  border-radius: var(--r);
  color: var(--text-2);
  white-space: nowrap;
}

.nav.on {
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 600;
}

.sep {
  margin: 12px 10px 4px;
  color: var(--text-3);
  font-size: 11px;
}

.prof b {
  margin-left: auto;
  color: var(--text-3);
  font-size: 11px;
  font-weight: 500;
}

.prof.on {
  background: color-mix(in srgb, var(--text) 6%, transparent);
  color: var(--text);
}

.main {
  min-width: 0;
  padding: 12px 14px;
  background: var(--surface);
}

.h {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 650;
}

.new {
  padding: 5px 10px;
  border-radius: var(--r);
  background: var(--accent);
  color: var(--on-accent);
  font-size: 11.5px;
  font-weight: 600;
}

.row {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 10px;
  border: 1px solid transparent;
  border-radius: var(--r);
  white-space: nowrap;
}

.row + .row {
  margin-top: 3px;
}

.row.sel {
  border-color: color-mix(in srgb, var(--accent) 45%, transparent);
  background: var(--accent-soft);
}

.glyph {
  flex: none;
  width: 24px;
  height: 24px;
  padding: 2px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--surface-2);
}

.glyph polyline {
  fill: none;
  stroke: var(--accent);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.glyph circle {
  fill: var(--accent);
}

.name {
  overflow: hidden;
  font-weight: 550;
  text-overflow: ellipsis;
}

.key {
  color: var(--text-3);
  font-size: 11.5px;
}

.act {
  margin-left: auto;
  padding: 2px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--k) 14%, transparent);
  color: var(--k);
  font-size: 11px;
  font-weight: 600;
}

@media (max-width: 560px) {
  .body {
    grid-template-columns: minmax(0, 1fr);
  }

  .side,
  .key {
    display: none;
  }
}
</style>
