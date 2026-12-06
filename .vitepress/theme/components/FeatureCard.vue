<script setup lang="ts">
// 首页功能卡片（应用风格的白色圆角卡片）
// 用法：
//   <FeatureCard icon="corner" title="边角触发" link="/guide/triggers/edge">
//     <template #stage><DemoStage grid>…动画 svg…</DemoStage></template>   ← 可选
//     鼠标顶到屏幕边角……                                                   ← 描述
//     <template #eg>左边 · 滚轮 → <Keys k="Ctrl+Tab" /></template>          ← 可选，底部示例
//   </FeatureCard>
import { withBase } from 'vitepress'
import ActIcon from './ActIcon.vue'
import type { IconName, Kind } from './icons'

withDefaults(defineProps<{ icon: IconName; kind?: Kind; title: string; tag?: string; link?: string }>(), {
  kind: 'trigger',
})
</script>

<template>
  <component :is="link ? 'a' : 'div'" class="ng-card" :href="link ? withBase(link) : undefined">
    <div v-if="$slots.stage" class="stage"><slot name="stage" /></div>
    <div class="head">
      <ActIcon :icon="icon" :kind="kind" />
      <span v-if="tag" class="tag">{{ tag }}</span>
    </div>
    <h3>{{ title }}</h3>
    <p><slot /></p>
    <div v-if="$slots.eg" class="eg"><slot name="eg" /></div>
  </component>
</template>

<style scoped>
.ng-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  background: var(--surface);
  box-shadow: var(--shadow);
  color: var(--text);
  text-decoration: none;
  transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s;
}

a.ng-card:hover {
  border-color: var(--accent-line);
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

a.ng-card:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.stage {
  margin: -6px -6px 16px;
}

.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.tag {
  color: var(--text-3);
  font-size: 12px;
}

h3 {
  margin: 14px 0 4px;
  font-size: 15.5px;
  font-weight: 650;
}

p {
  margin: 0;
  color: var(--text-2);
  font-size: 13.5px;
  line-height: 1.7;
}

p :deep(code) {
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--subtle);
  font: 12px var(--mono);
}

.eg {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px dashed var(--line);
  color: var(--text-3);
  font-size: 12px;
}

p {
  flex: 1;
}
</style>
