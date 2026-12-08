<script setup lang="ts">
// 首屏：整块都是画布。手势轮流用不同笔刷画过标题，底部笔刷栏可以选定笔刷后自己画。
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData, withBase } from 'vitepress'
import { site } from '../site'
import { icons } from '../components/icons'
import { HERO_BRUSHES } from './data'
import { TrailStage, showHint } from './trail'

const hero = ref<HTMLElement>()
const cv = ref<HTMLCanvasElement>()
const chips = ref<HTMLElement>()
const cur = ref(0)
const locked = ref(false)
let stage: TrailStage | undefined
let timer = 0
const { isDark } = useData()

// 当前笔刷在当前深浅色下的 [主色, 高光]。模板里的颜色两套都给、交给 CSS 按 .dark 选，
// 避免服务端渲染（不知道深浅色）和浏览器端不一致
const colorsOf = (i: number): [string, string] => {
  const b = HERO_BRUSHES[i]
  return isDark.value ? [b.color, b.accent] : b.light
}
const trailOf = (i: number) => {
  const [color, accent] = colorsOf(i)
  return { brush: HERO_BRUSHES[i].id, color, accent, width: 8 }
}
watch(isDark, () => stage?.setTrail(trailOf(cur.value)))

function select(i: number, byUser = false) {
  cur.value = i
  stage?.setTrail(trailOf(i))
  if (byUser) {
    locked.value = true
    ;(chips.value?.children[i] as HTMLElement | undefined)?.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' })
  }
}

onMounted(() => {
  stage = new TrailStage(cv.value!, {
    trail: trailOf(0), interactive: true, size: 0.72, gap: 1100, speed: 0.55,
    onHit: (g, s) => {
      const p = s.lastPoint()
      showHint(hero.value!, g.key, g.name, p && { x: Math.min(Math.max(p.x, 120), s.w - 120), y: Math.min(p.y + 36, s.h - 170) })
      if (!locked.value) timer = window.setTimeout(() => select((cur.value + 1) % HERO_BRUSHES.length), 600)
    },
  })
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  stage?.destroy()
})
</script>

<template>
  <section ref="hero" class="hero">
    <canvas ref="cv" aria-label="手势轨迹画布，可以按住鼠标在这里画" />
    <div class="copy">
      <div class="kicker">WINDOWS 鼠标手势 · v{{ site.version }}</div>
      <h1>
        画一笔，事就办了。<br>
        <em :style="{ '--g1': HERO_BRUSHES[cur].color, '--g2': HERO_BRUSHES[cur].accent, '--g1l': HERO_BRUSHES[cur].light[0], '--g2l': HERO_BRUSHES[cur].light[1] }">这一笔，也要好看。</em>
      </h1>
      <p class="lede">
        按住右键画一段轨迹，就能关标签、开程序、截图，或把选中的文字交给 AI。轨迹画成彗星、落樱还是电弧，界面穿哪套皮肤，你自己挑。
      </p>
      <div class="acts">
        <a class="btn pri" :href="site.releases">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="icons.download" />
          下载 Windows 版
        </a>
        <a class="btn" :href="withBase('/guide/')">五分钟上手 →</a>
      </div>
    </div>
    <div class="tip">在空白处按住鼠标画一笔试试 · 软件里是按住 <kbd>右键</kbd></div>
    <div class="dock">
      <div class="cur"><span>当前笔刷</span><b>{{ HERO_BRUSHES[cur].name }}</b></div>
      <div ref="chips" class="list" role="group" aria-label="选择笔刷">
        <button
          v-for="(b, i) in HERO_BRUSHES"
          :key="b.id"
          class="chip"
          :style="{ '--cd': b.color, '--cl': b.light[0] }"
          :title="b.desc"
          :aria-pressed="i === cur"
          @click="select(i, true)"
        >
          <i />{{ b.name }}
        </button>
      </div>
      <div class="lock">{{ locked ? '已选定 · 画一笔看看' : '自动轮换中' }}</div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  height: clamp(600px, calc(100vh - var(--vp-nav-height)), 860px);
  overflow: hidden;
  background:
    radial-gradient(70% 60% at 50% 38%, var(--h-glow) 0%, transparent 70%),
    radial-gradient(circle at center, var(--h-dot) 1px, transparent 1.4px) 0 0 / 26px 26px,
    var(--h-bg);
}

canvas {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  cursor: crosshair;
  touch-action: pan-y;
}

.copy {
  position: absolute;
  z-index: 2;
  left: 50%;
  top: 17%;
  width: min(100% - 32px, 800px);
  transform: translateX(-50%);
  text-align: center;
  pointer-events: none;
}

.copy a {
  pointer-events: auto;
}

.kicker {
  color: var(--h-text-3);
  font-size: 13px;
  letter-spacing: 0.14em;
}

h1 {
  margin: 16px 0 0;
  padding: 0;
  border: 0;
  color: var(--h-text);
  font: 800 clamp(36px, 6.4vw, 76px) / 1.1 var(--display);
  letter-spacing: -0.03em;
  text-shadow: 0 2px 30px var(--h-halo);
}

h1 em {
  background: linear-gradient(90deg, var(--g1l), var(--g2l));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-style: normal;
}

html.dark h1 em {
  background-image: linear-gradient(90deg, var(--g1), var(--g2));
}

.lede {
  max-width: 580px;
  margin: 20px auto 0;
  color: var(--h-text-2);
  font-size: 16.5px;
  line-height: 1.8;
  text-shadow: 0 1px 12px var(--h-halo);
}

.acts {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 30px;
}

.tip {
  position: absolute;
  z-index: 2;
  left: 50%;
  bottom: 120px;
  transform: translateX(-50%);
  color: var(--h-text-3);
  font-size: 13px;
  white-space: nowrap;
  pointer-events: none;
}

.tip kbd {
  padding: 1px 6px;
  border: 1px solid var(--h-line);
  border-radius: 4px;
  color: var(--h-text-2);
  font: inherit;
}

.dock {
  position: absolute;
  z-index: 3;
  left: 50%;
  bottom: 28px;
  display: flex;
  align-items: center;
  gap: 12px;
  width: min(100% - 32px, 980px);
  padding: 8px 8px 8px 16px;
  border: 1px solid var(--h-line);
  border-radius: 16px;
  background: var(--h-dock);
  box-shadow: 0 10px 30px -16px rgba(20, 30, 60, 0.25);
  transform: translateX(-50%);
  backdrop-filter: blur(12px);
}

.cur {
  flex: none;
  min-width: 104px;
  color: var(--h-text-3);
  font-size: 12px;
}

.cur b {
  display: block;
  color: var(--h-text);
  font-size: 15px;
}

.list {
  display: flex;
  gap: 6px;
  padding: 0 12px;
  overflow-x: auto;
  scrollbar-width: none;
  mask-image: linear-gradient(90deg, transparent, #000 16px, #000 calc(100% - 16px), transparent);
}

.list::-webkit-scrollbar {
  display: none;
}

.chip {
  --c: var(--cl);
  display: flex;
  flex: none;
  align-items: center;
  gap: 7px;
  height: 34px;
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: var(--h-fill);
  color: var(--h-text-2);
  font-size: 13px;
  cursor: pointer;
}

html.dark .chip {
  --c: var(--cd);
}

.chip i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--c);
  box-shadow: 0 0 8px var(--c);
}

.chip:hover {
  background: var(--h-fill-2);
  color: var(--h-text);
}

.chip[aria-pressed='true'] {
  border-color: var(--c);
  background: color-mix(in srgb, var(--c) 16%, transparent);
  color: var(--h-text);
}

.lock {
  flex: none;
  padding-right: 8px;
  color: var(--h-text-3);
  font-size: 12px;
  white-space: nowrap;
}

@media (max-width: 760px) {
  .lock {
    display: none;
  }

  .cur {
    min-width: 76px;
  }

  .tip {
    bottom: 104px;
  }
}
</style>
