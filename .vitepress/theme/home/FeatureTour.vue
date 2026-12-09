<script setup lang="ts">
// 功能区（滚动讲解）：左边文字逐段滚过，右边演示台固定在视野中央，跟着切换场景。
// 窄屏没有演示台，每段文字下面自带一个小场景。
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { useLocale } from '../locale'
import { FEATURES } from './data'
import { mountScene, type SceneHandle } from './scenes'

// v-for 里的 ref 数组不保证顺序，按下标存
const steps: HTMLElement[] = []
const bigs: HTMLElement[] = []
const minis: HTMLElement[] = []
const active = ref(0)
let big: SceneHandle[] = []
let small: SceneHandle[] = []
let io: IntersectionObserver | undefined
const { isDark } = useData()
const { t, localPath } = useLocale()

function activate(i: number) {
  if (i === active.value && big[i]) return
  active.value = i
  big.forEach((s, j) => (j === i ? s.restart() : s.pause()))
}

function jump(i: number) {
  steps[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

onMounted(() => {
  // 演示台的场景平时都暂停，只播当前那个；小场景只在窄屏可见时才会播
  const dark = isDark.value
  big = FEATURES.map((f, i) => mountScene(bigs[i], f.id, { paused: true, dark, t, localPath }))
  small = FEATURES.map((f, i) => mountScene(minis[i], f.id, { dark, t, localPath }))
  io = new IntersectionObserver(
    (es) => {
      for (const e of es) if (e.isIntersecting) activate(steps.indexOf(e.target as HTMLElement))
    },
    { rootMargin: '-45% 0px -45% 0px' },
  )
  steps.forEach((s) => io!.observe(s))
  big[0].restart()
})

watch(isDark, (d) => [...big, ...small].forEach((s) => s.setDark(d)))

onBeforeUnmount(() => {
  io?.disconnect()
  ;[...big, ...small].forEach((s) => s.destroy())
})
</script>

<template>
  <div class="tour">
    <div class="steps">
      <article
        v-for="(f, i) in FEATURES"
        :key="f.id"
        :ref="(el) => (steps[i] = el as HTMLElement)"
        class="step"
        :class="{ on: i === active }"
        :style="{ '--k': `var(--c-${f.kind})` }"
      >
        <div class="head"><span class="no">{{ f.no }}</span><span class="bar" /><span class="sub">{{ t(...f.sub) }}</span></div>
        <h3>{{ t(...f.title) }}</h3>
        <p class="body" v-html="t(...f.body)" />
        <ul class="points">
          <li v-for="p in f.points" :key="p[0]">{{ t(...p) }}</li>
        </ul>
        <div class="foot">
          <span class="eg">{{ t(...f.eg) }}</span>
          <a class="link" :href="localPath(f.link)">{{ t('详细说明 →', 'Read the guide →', '詳細說明 →') }}</a>
        </div>
        <div :ref="(el) => (minis[i] = el as HTMLElement)" class="mini" role="img" :aria-label="t(`演示：${f.title[0]}`, `Demo: ${f.title[1]}`, `示範：${f.title[2]}`)" />
      </article>
    </div>
    <div class="console" :style="{ '--k': `var(--c-${FEATURES[active].kind})` }">
      <div class="screen">
        <div
          v-for="(f, i) in FEATURES"
          :key="f.id"
          :ref="(el) => (bigs[i] = el as HTMLElement)"
          class="slot"
          :class="{ on: i === active }"
          role="img"
          :aria-label="t(`演示：${f.title[0]}`, `Demo: ${f.title[1]}`, `示範：${f.title[2]}`)"
          :aria-hidden="i !== active"
        />
      </div>
      <div class="tabs">
        <button
          v-for="(f, i) in FEATURES"
          :key="f.id"
          :class="{ on: i === active }"
          :style="{ '--k': `var(--c-${f.kind})` }"
          @click="jump(i)"
        >
          <b>{{ f.no }}</b>{{ t(...f.title) }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tour {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: 64px;
  margin-top: 40px;
}

.steps {
  padding: 18vh 0 22vh;
}

.step {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 62vh;
  opacity: 0.28;
  transition: opacity 0.4s;
}

.step.on {
  opacity: 1;
}

.head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.no {
  color: var(--k);
  font: 700 13px var(--mono);
}

.bar {
  width: 36px;
  height: 3px;
  border-radius: 2px;
  background: var(--k);
}

.sub {
  color: var(--k);
  font-size: 14px;
  font-weight: 600;
}

h3 {
  margin: 6px 0 0;
  color: var(--h-text);
  font: 800 clamp(24px, 2.6vw, 32px) / 1.2 var(--display);
  letter-spacing: -0.01em;
}

.body {
  margin: 14px 0 0;
  color: var(--h-text-2);
  font-size: 15.5px;
  line-height: 1.8;
}

.body :deep(code) {
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--h-fill-2);
  color: var(--h-text);
  font: 13px var(--mono);
}

.points {
  display: grid;
  gap: 10px;
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
}

.points li {
  position: relative;
  margin: 0;
  padding-left: 22px;
  color: var(--h-text);
  font-size: 14.5px;
  line-height: 1.6;
}

.points li::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 0.55em;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--k);
  box-shadow: 0 0 10px var(--k);
}

.foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 16px;
  margin-top: 20px;
}

.eg {
  padding: 7px 12px;
  border: 1px solid var(--h-line);
  border-radius: 8px;
  background: var(--h-fill);
  color: var(--h-text-2);
  font: 13px var(--mono);
  white-space: pre;
}

.link {
  color: var(--k);
  font-size: 14px;
  font-weight: 600;
}

.mini {
  display: none;
  margin-top: 20px;
}

.console {
  position: sticky;
  top: calc(50vh - min(19vw, 250px) + var(--vp-nav-height) / 2);
  align-self: start;
  margin-top: 18vh;
}

.screen {
  position: relative;
  aspect-ratio: 16 / 10;
}

.screen::before {
  content: '';
  position: absolute;
  inset: -10% -6%;
  z-index: -1;
  background: radial-gradient(50% 50% at 50% 50%, color-mix(in srgb, var(--k) 24%, transparent), transparent 70%);
  filter: blur(12px);
}

.slot {
  position: absolute;
  inset: 0;
  opacity: 0;
  transform: scale(0.98);
  transition: opacity 0.45s, transform 0.45s;
}

.slot.on {
  opacity: 1;
  transform: none;
}

.tabs {
  display: flex;
  gap: 6px;
  margin-top: 18px;
}

.tabs button {
  flex: 1;
  padding: 10px 6px 8px;
  border-top: 2px solid var(--h-line);
  color: var(--h-text-3);
  font-size: 12.5px;
  text-align: left;
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s;
}

.tabs button b {
  display: block;
  margin-bottom: 2px;
  font: 700 11px var(--mono);
}

.tabs button.on {
  border-color: var(--k);
  color: var(--h-text);
}

.tabs button.on b {
  color: var(--k);
}

@media (max-width: 900px) {
  .tour {
    grid-template-columns: minmax(0, 1fr);
  }

  .console {
    display: none;
  }

  .steps {
    padding: 0;
  }

  .step {
    min-height: 0;
    padding: 40px 0;
    opacity: 1;
  }

  .mini {
    display: block;
  }
}
</style>
