<script setup lang="ts">
// 功能教学视频（由 NextGestures/video 项目生成，放在 public/videos/<语言>/<id>.mp4，海报为同名 .jpg）
// 用法：<FeatureVideo id="triggers-edge" />
// 进入视口才加载；静音循环自动播放，离开视口暂停；开启「减少动态效果」时不自动播放。
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { useLocale } from '../locale'

const props = defineProps<{ id: string }>()
const { language, t } = useLocale()

const dir = computed(() => (language.value === 'root' ? 'zh-CN' : language.value))
const src = computed(() => withBase(`/videos/${dir.value}/${props.id}.mp4`))
const poster = computed(() => withBase(`/videos/${dir.value}/${props.id}.jpg`))

const box = ref<HTMLElement | null>(null)
const video = ref<HTMLVideoElement | null>(null)
const loaded = ref(false)
const reduced = ref(false)
let io: IntersectionObserver | null = null

onMounted(() => {
  reduced.value = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  if (!('IntersectionObserver' in window)) {
    loaded.value = true
    return
  }
  io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) loaded.value = true
      const v = video.value
      if (!v || reduced.value) return
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    },
    { rootMargin: '200px 0px', threshold: 0.25 },
  )
  if (box.value) io.observe(box.value)
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <figure ref="box" class="ng-video">
    <video
      ref="video"
      :src="loaded ? src : undefined"
      :poster="poster"
      :autoplay="!reduced"
      muted
      loop
      playsinline
      controls
      preload="none"
      :aria-label="t('功能演示视频', 'Feature demo video', '功能示範影片')"
    />
  </figure>
</template>

<style scoped>
.ng-video {
  margin: 20px 0 24px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  background: var(--surface);
  box-shadow: var(--shadow);
  aspect-ratio: 16 / 9;
}

.ng-video video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
