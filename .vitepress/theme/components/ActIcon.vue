<script setup lang="ts">
// 应用里的动作图标块：分类色淡底 + 同色线性图标
// 用法：<ActIcon icon="cut" kind="tool" />  <ActIcon icon="ai" kind="ai" size="sm" />
import { computed } from 'vue'
import { icons, kindColor, type IconName, type Kind } from './icons'

const props = withDefaults(defineProps<{ icon: IconName; kind?: Kind; size?: 'sm' | 'md' | 'lg' }>(), {
  kind: 'trigger',
  size: 'md',
})

const color = computed(() => kindColor[props.kind] ?? kindColor.trigger)
</script>

<template>
  <span class="ng-ico" :class="size" :style="{ '--c': color }" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="icons[icon]" />
  </span>
</template>

<style scoped>
.ng-ico {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--c) 12%, transparent);
  color: var(--c);
  vertical-align: middle;
}

.ng-ico svg {
  width: 17px;
  height: 17px;
}

.ng-ico.sm {
  width: 22px;
  height: 22px;
  border-radius: 6px;
}

.ng-ico.sm svg {
  width: 13px;
  height: 13px;
}

.ng-ico.lg {
  width: 40px;
  height: 40px;
  border-radius: 10px;
}

.ng-ico.lg svg {
  width: 20px;
  height: 20px;
}
</style>
