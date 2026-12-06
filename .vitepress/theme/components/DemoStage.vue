<script setup lang="ts">
// 动画演示舞台：首页功能卡片和文档配图共用的画框。
// 里面放一个 viewBox 固定的 <svg>，动画用 CSS keyframes，循环时长读 var(--demo-loop)。
// 用法：
//   <DemoStage grid label="演示：……">
//     <svg viewBox="0 0 320 200">…</svg>
//   </DemoStage>
// grid  = 应用轨迹画布的 96/16 网格背景
// dots  = 点阵背景
// loop  = 动画循环时长（秒），子元素可用 animation-duration: var(--demo-loop)
withDefaults(defineProps<{ grid?: boolean; dots?: boolean; loop?: number; label?: string; ratio?: string }>(), {
  loop: 6.4,
  ratio: '16 / 10',
})
</script>

<template>
  <div
    class="ng-stage"
    :class="{ grid, dots }"
    :style="{ '--demo-loop': `${loop}s`, aspectRatio: ratio }"
    :role="label ? 'img' : undefined"
    :aria-label="label"
  >
    <slot />
  </div>
</template>

<style scoped>
.ng-stage {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--r);
  background-color: var(--bg);
}

.ng-stage.grid {
  background-image:
    linear-gradient(var(--grid-2) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid-2) 1px, transparent 1px),
    linear-gradient(var(--grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid) 1px, transparent 1px);
  background-size: 96px 96px, 96px 96px, 16px 16px, 16px 16px;
  background-position: -1px -1px;
}

.ng-stage.dots {
  background-image: radial-gradient(var(--line-strong) 1px, transparent 1.2px);
  background-size: 18px 18px;
}

.ng-stage :slotted(svg) {
  display: block;
  width: 100%;
  height: 100%;
}

@media (prefers-reduced-motion: reduce) {
  .ng-stage :deep(svg *) {
    animation-play-state: paused !important;
    animation-delay: calc(var(--demo-loop) * -0.85) !important;
    animation-duration: var(--demo-loop) !important;
  }
}
</style>
