<script setup lang="ts">
import { useDownload } from '../download'
const { primary, mac } = useDownload()
// 顶栏右侧的下载按钮（挂在 nav-bar-content-after 插槽）
import { useLocale } from '../locale'
import { icons } from './icons'

const { t } = useLocale()
</script>

<template>
  <a class="ng-nav-dl" :href="primary" target="_blank" rel="noopener">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="icons.download" />
    {{ t('下载', 'Download', '下載') }} {{ mac ? 'macOS' : 'Windows' }}
  </a>
</template>

<style scoped>
.ng-nav-dl {
  display: none;
  align-items: center;
  gap: 6px;
  height: 32px;
  margin-left: 12px;
  padding: 0 14px;
  border: 1px solid var(--accent);
  border-radius: var(--r);
  background: var(--accent);
  color: var(--on-accent);
  font-size: 13.5px;
  font-weight: 600;
  white-space: nowrap;
  transition: filter 0.12s;
}

.ng-nav-dl:hover {
  filter: brightness(1.08);
}

.ng-nav-dl svg {
  width: 14px;
  height: 14px;
}

@media (min-width: 768px) {
  .ng-nav-dl {
    display: inline-flex;
  }
}
</style>
