<script setup lang="ts">
// 组合键键帽，和应用手势列表里的一样
// 用法：<Keys k="Ctrl+W" />  <Keys k="Ctrl+Win+Left" />  加号键写成 <Keys :keys="['Ctrl', '+']" />
import { computed } from 'vue'

const props = defineProps<{ k?: string; keys?: string[]; size?: 'sm' }>()

const list = computed(() => props.keys ?? (props.k ?? '').split('+').map((s) => s.trim()).filter(Boolean))
</script>

<template>
  <span class="ng-keys" :class="size">
    <template v-for="(key, i) in list" :key="i">
      <i v-if="i > 0">+</i><kbd>{{ key }}</kbd>
    </template>
  </span>
</template>

<style scoped>
.ng-keys {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  vertical-align: 1px;
  white-space: nowrap;
}

.ng-keys i {
  margin: 0 1px;
  color: var(--text-3);
  font-size: 10px;
  font-style: normal;
}

.ng-keys kbd {
  display: inline-block;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border: 1px solid var(--line-strong);
  border-bottom-width: 2px;
  border-radius: 4px;
  background: var(--surface);
  color: var(--text);
  font: 500 12px/19px var(--mono);
  text-align: center;
}

.ng-keys.sm kbd {
  min-width: 0;
  height: 18px;
  padding: 0 4px;
  font-size: 10.5px;
  line-height: 15px;
}
</style>
