<script setup lang="ts">
// 皮肤走马灯：两份卡片首尾相接，匀速向左滚。
// 鼠标移上去缓缓停下，方便在卡片窗口上画一笔；也可以按住卡片空白处拖动。
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useLocale } from '../locale'
import { SKINS, brushName, skinStyle } from './data'
import { TrailStage, prefersReduced, showHint } from './trail'
import SkinWindow from './SkinWindow.vue'

const { t, language, localPath } = useLocale()
const SPEED = 88 // px/s
const rail = ref<HTMLElement>()
const track = ref<HTMLElement>()
const still = ref(false)
const stages = new Map<HTMLElement, TrailStage>()
let raf = 0
let io: IntersectionObserver | undefined
let cardObserver: IntersectionObserver | undefined

onMounted(() => {
  const root = rail.value!
  still.value = prefersReduced()
  const byId = new Map(SKINS.map((skin, index) => [skin.id, { skin, index }]))
  // 只在卡片靠近视口时创建画布舞台，离开后释放其动画和监听。
  cardObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const card = entry.target as HTMLElement
      if (!entry.isIntersecting) {
        stages.get(card)?.destroy()
        stages.delete(card)
      } else if (!stages.has(card)) {
        const { skin, index } = byId.get(card.dataset.skin!)!
        const win = card.querySelector<HTMLElement>('.win')!
        stages.set(card, new TrailStage(card.querySelector('canvas')!, {
          trail: skin.trail, interactive: true, startIndex: index, size: 0.5, gap: 1600,
          onHit: (g) => showHint(win, g.key, t(...g.name)),
        }))
      }
    }
  }, { rootMargin: '100px' })
  root.querySelectorAll('[data-skin]').forEach((card) => cardObserver!.observe(card))
  if (still.value) return
  let off = 0
  let v = SPEED
  let target = SPEED
  let last = performance.now()
  let visible = true
  let drag: { x: number; off: number } | null = null
  root.addEventListener('mouseenter', () => (target = 0))
  root.addEventListener('mouseleave', () => (target = SPEED))
  root.addEventListener('pointerdown', (e) => {
    if ((e.target as HTMLElement).closest('canvas,a')) return
    drag = { x: e.clientX, off }
    root.setPointerCapture(e.pointerId)
  })
  root.addEventListener('pointermove', (e) => {
    if (drag) off = drag.off - (e.clientX - drag.x)
  })
  root.addEventListener('pointerup', () => (drag = null))
  root.addEventListener('pointercancel', () => (drag = null))
  io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
  io.observe(root)
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    if (visible && !document.hidden) {
      v += (target - v) * Math.min(1, dt * 3)
      if (!drag) off += v * dt
      const half = track.value!.scrollWidth / 2
      if (half > 0) off = ((off % half) + half) % half
      track.value!.style.transform = `translate3d(${-off}px,0,0)`
    }
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  io?.disconnect()
  cardObserver?.disconnect()
  stages.forEach((s) => s.destroy())
  stages.clear()
})
</script>

<template>
  <div ref="rail" class="rail" :class="{ still }">
    <div ref="track" class="track">
      <template v-for="copy in 2" :key="copy">
        <article v-for="s in SKINS" :key="`${copy}-${s.id}`" class="card" :data-skin="s.id" :style="skinStyle(s)" :aria-hidden="copy === 2 ? 'true' : undefined">
          <div class="win"><SkinWindow /><canvas :aria-label="t(`${s.name[0]}皮肤的手势轨迹，可以按住鼠标画`, `${s.name[1]} gesture preview. Hold a mouse button to draw.`, `${s.name[2]}的手勢軌跡。按住滑鼠按鍵即可繪製。`)" /></div>
          <div class="meta">
            <b>{{ t(...s.name) }}</b><span v-if="language !== 'en'">{{ s.name[1] }}</span><em>{{ t('笔刷', 'Brush', '筆刷') }} · {{ t(...brushName(s.trail.brush)) }}</em>
          </div>
          <p>{{ t(...s.desc) }}</p>
        </article>
        <article class="card make" :aria-hidden="copy === 2 ? 'true' : undefined">
          <b>{{ t('还不够？自己做一套', 'Make your own skin', '還想要更多？做一套自己的主題') }}</b>
          <span>{{ t('皮肤就是一个 CSS 文件，', 'Skins are CSS files.', '佈景主題就是一份 CSS 檔。') }}<br>{{ t('也可以描述想要的风格，让 AI 来写。', 'Describe the look you want and let AI write one.', '你也可以描述想要的風格，交給 AI 撰寫。') }}</span>
          <a :href="localPath('/guide/settings/skins.html')" :tabindex="copy === 2 ? -1 : undefined">{{ t('查看皮肤使用指南 →', 'Read the skin guide →', '查看佈景主題指南 →') }}</a>
        </article>
      </template>
    </div>
  </div>
</template>

<style scoped>
.rail {
  position: relative;
  overflow: hidden;
  padding: 36px 0 30px;
  mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent);
}

.rail.still {
  overflow-x: auto;
}

.still .track > [aria-hidden='true'] {
  display: none;
}

.track {
  display: flex;
  width: max-content;
  will-change: transform;
}

.card {
  position: relative;
  flex: none;
  width: min(600px, 86vw);
  margin-right: 24px;
  padding: 26px 26px 24px;
  border: 1px solid var(--line);
  border-radius: 24px;
  background:
    radial-gradient(80% 60% at 20% 0%, var(--mica-a), transparent 70%),
    radial-gradient(70% 60% at 100% 100%, var(--mica-b), transparent 70%),
    var(--bg);
  color: var(--text);
  transition: transform 0.3s;
}

.card:hover {
  transform: translateY(-4px);
}

.win {
  position: relative;
}

.win canvas {
  position: absolute;
  inset: -18px;
  z-index: 2;
  width: calc(100% + 36px);
  height: calc(100% + 36px);
  cursor: crosshair;
  touch-action: none;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  margin-top: 22px;
}

.meta b {
  font-size: 26px;
}

.meta span {
  color: var(--text-3);
  font-size: 14px;
}

.meta em {
  margin-left: auto;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 13px;
  font-style: normal;
  white-space: nowrap;
}

.card p {
  margin: 8px 0 0;
  color: var(--text-2);
  font-size: 15px;
  line-height: 1.6;
}

.card.make {
  display: grid;
  place-content: center;
  gap: 12px;
  width: min(380px, 70vw);
  border: 1px dashed var(--h-line-2);
  background: none;
  color: var(--h-text-2);
  text-align: center;
  line-height: 1.7;
}

.card.make b {
  color: var(--h-text);
  font-size: 22px;
}

.card.make a {
  color: var(--h-accent);
  font-weight: 600;
}
</style>
