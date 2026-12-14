<script setup lang="ts">
import { useDownload } from './download'
const { primary, other, mac } = useDownload()
// 首页 · 方案 B2（深色整屏画布）
// 结构：首屏画布 → 功能滚动讲解 → 皮肤走马灯 → 下载 → 页脚
// 深浅色跟随站点开关，首页自己的配色令牌在 home/home.css 顶部（.ng-home / .dark .ng-home）。
// 轨迹由应用同一套笔刷代码绘制（home/brushes.ts），皮肤配色取自应用内置皮肤。
import { useLocale } from './locale'
import { site } from './site'
import { icons } from './components/icons'
import { MORE_LINKS, SKINS } from './home/data'
import HeroCanvas from './home/HeroCanvas.vue'
import FeatureTour from './home/FeatureTour.vue'
import SkinMarquee from './home/SkinMarquee.vue'
import './home/home.css'

const { t, localPath } = useLocale()
</script>

<template>
  <main class="ng-home">
    <HeroCanvas />

    <section class="sect shell" aria-labelledby="ng-feat-title">
      <div class="sect-h center">
        <span class="eyebrow">WHAT IT DOES</span>
        <h2 id="ng-feat-title">{{ t("一笔，能办这些事", "What you can do with a gesture", "一筆，能做這些事") }}</h2>
      </div>
      <FeatureTour />
      <div class="more">
        <h3>{{ t("还可以", "More features", "還能做這些") }}</h3>
        <div class="chips">
          <a v-for="m in MORE_LINKS" :key="m.link" :href="localPath(m.link)">{{ t(...m.text) }}</a>
          <a :href="localPath('/topics/')">{{ t("使用场景", "Use cases", "使用情境") }} →</a>
          <span class="chip-note">简体 / 繁體 / English</span>
        </div>
      </div>
    </section>

    <section class="sect" aria-labelledby="ng-skin-title">
      <div class="sect-h shell">
        <span class="eyebrow">SKINS · {{ SKINS.length }}</span>
        <h2 id="ng-skin-title">{{ t("能干，也要好看", "Make it yours", "好用，也要好看") }}</h2>
      </div>
      <SkinMarquee />
      <p class="note">{{ t("鼠标移到卡片上会停下，可以直接在窗口上画一笔", "Hover over a card to pause the gallery, then draw right on the window.", "滑鼠移到卡片上就會暫停，你可以直接在視窗上畫一筆。") }}</p>
    </section>

    <div class="shell">
      <section class="cta" aria-labelledby="ng-cta-title">
        <h2 id="ng-cta-title">{{ t("挑好皮肤，开始画第一笔", "Pick a skin and draw your first gesture", "挑好佈景主題，畫出第一筆") }}</h2>
        <p>{{ t("免费、开源，支持 Windows 10 / 11 和 macOS 12 及以上。", "Free and open source. Works on Windows 10 and 11, and macOS 12 or later.", "免費、開放原始碼，支援 Windows 10 和 11，以及 macOS 12 以上版本。") }}</p>
        <a class="btn pri" :href="primary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="icons.download" />
          {{ t("下载", "Download", "下載") }} {{ mac ? 'macOS' : 'Windows' }}
        </a>
        <a class="btn" :href="other">{{ mac ? 'Windows' : 'macOS' }}</a>
      </section>

      <footer class="foot">
        <span class="logo">NextGestures</span>
        <span class="links">
          <a :href="localPath('/guide/')">{{ t("使用文档", "User guide", "使用指南") }}</a>
          <a :href="localPath('/topics/')">{{ t("使用场景", "Use cases", "使用情境") }}</a>
          <a :href="localPath('/topics/faq.html')">{{ t("常见问题", "FAQ", "常見問題") }}</a>
          <a :href="site.releases">{{ t("备用下载", "GitHub downloads", "備用下載") }}</a>
          <a :href="site.changelog">{{ t("更新日志", "Changelog", "更新紀錄") }}</a>
          <a :href="site.repo">GitHub ↗</a>
        </span>
      </footer>
    </div>
  </main>
</template>

<style scoped>
.ng-home {
  background: var(--h-bg);
  color: var(--h-text);
}

.ng-home a {
  text-decoration: none;
}

.shell {
  width: min(100% - 48px, 1180px);
  margin-inline: auto;
}

.sect {
  padding: 104px 0 40px;
}

.eyebrow {
  display: inline-block;
  margin-bottom: 14px;
  color: var(--h-accent);
  font: 600 12px / 1 var(--mono);
  letter-spacing: 0.16em;
}

.sect-h h2 {
  margin: 0;
  padding: 0;
  border: 0;
  color: var(--h-text);
  font: 800 clamp(28px, 3.6vw, 44px) / 1.15 var(--display);
  letter-spacing: -0.02em;
}

.sect-h.center {
  text-align: center;
}

.more {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 14px 22px;
  margin-top: 24px;
}

.more h3 {
  margin: 0;
  color: var(--h-text-2);
  font-size: 16px;
  font-weight: 600;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.chips a,
.chip-note {
  height: 32px;
  padding: 0 13px;
  border: 1px solid var(--h-line);
  border-radius: 999px;
  color: var(--h-text-2);
  font-size: 13px;
  line-height: 30px;
  transition: border-color 0.15s, color 0.15s;
}

.chips a:hover {
  border-color: var(--h-accent);
  color: var(--h-text);
}

.chip-note {
  border-style: dashed;
}

.note {
  margin: 0;
  color: var(--h-text-3);
  font-size: 12.5px;
  text-align: center;
}

.cta {
  margin-top: 96px;
  padding: 56px 24px;
  border: 1px solid var(--h-line);
  border-radius: 24px;
  background: radial-gradient(60% 100% at 50% 0%, var(--h-cta-glow), transparent 75%), var(--h-panel);
  text-align: center;
}

.cta h2 {
  margin: 0;
  padding: 0;
  border: 0;
  color: var(--h-text);
  font: 800 clamp(24px, 3vw, 36px) var(--display);
}

.cta p {
  margin: 10px 0 24px;
  color: var(--h-text-2);
}

.foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 64px;
  padding: 24px 0 40px;
  border-top: 1px solid var(--h-line);
  color: var(--h-text-3);
  font-size: 13px;
}

.foot .logo {
  color: var(--h-text-2);
  font: 700 20px var(--hand);
}

.foot .links {
  flex-wrap: wrap;
  display: flex;
  gap: 18px;
}

.foot a {
  color: var(--h-text-2);
}

.foot a:hover {
  color: var(--h-accent);
}

@media (max-width: 640px) {
  .shell {
    width: calc(100% - 32px);
  }

  .sect {
    padding-top: 72px;
  }

  .foot {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
