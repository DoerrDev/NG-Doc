<script setup lang="ts">
// 首页 · 方案 A（Mica 原生）
// 结构：首屏（文案 + 应用窗口缩略） → 六张功能卡片 → 更多入口 → 页脚
import { withBase } from 'vitepress'
import { site } from './site'
import AppWindow from './components/AppWindow.vue'
import FeatureCard from './components/FeatureCard.vue'
import Keys from './components/Keys.vue'
import EdgeDemo from './components/demos/EdgeDemo.vue'
import WheelDemo from './components/demos/WheelDemo.vue'
import ScreenshotDemo from './components/demos/ScreenshotDemo.vue'
import AiDemo from './components/demos/AiDemo.vue'
import SearchDemo from './components/demos/SearchDemo.vue'
import RecordDemo from './components/demos/RecordDemo.vue'
import { icons } from './components/icons'

const more = [
  { text: '快捷键触发', link: '/guide/triggers/hotkey' },
  { text: '启动程序', link: '/guide/actions/launch-app' },
  { text: '发送按键', link: '/guide/actions/hotkey' },
  { text: '按键序列', link: '/guide/actions/key-sequence' },
  { text: '贴图', link: '/guide/actions/pin' },
  { text: 'HTTP 请求', link: '/guide/actions/http-request' },
  { text: '自定义 AI 动作', link: '/guide/ai/custom' },
  { text: '马上执行 / 松手执行', link: '/guide/timing/immediate' },
  { text: '按程序配置', link: '/guide/profiles/apps' },
  { text: '交给程序自带手势', link: '/guide/profiles/passthrough' },
  { text: '导入与导出配置', link: '/guide/profiles/import-export' },
  { text: '开关手势与快捷键', link: '/guide/settings/toggle' },
]
</script>

<template>
  <main class="ng-home">
    <div class="shell">
      <!-- ========== 首屏 ========== -->
      <section class="hero">
        <div class="intro">
          <span class="state"><i />v{{ site.version }} · 支持简体 / 繁體 / English</span>
          <h1>画一笔，<br><em>事就办了。</em></h1>
          <p class="lede">
            按住右键画一段轨迹、在屏幕边角滚一下滚轮，或者按一个快捷键，就能关闭标签页、打开程序、截图贴图，或者把选中的文字交给 AI 处理。
          </p>
          <div class="acts">
            <a class="btn pri" :href="site.releases">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="下载" v-html="icons.download" />
              下载 Windows 版
            </a>
            <a class="btn" :href="withBase('/guide/')">五分钟上手 →</a>
          </div>
          <p class="meta"><span>开源</span><span>Windows 10 / 11</span><span>通过 GitHub Releases 发布</span></p>
        </div>
        <div class="shot">
          <AppWindow />
        </div>
      </section>

      <!-- ========== 功能卡片 ========== -->
      <section class="feat" aria-labelledby="ng-feat-title">
        <div class="sect-h">
          <h2 id="ng-feat-title">不止画一笔</h2>
          <p>和应用里一样的五类动作，每一种都能绑定到任意触发方式。</p>
        </div>
        <div class="cards">
          <FeatureCard icon="corner" title="边角触发" tag="触发方式" link="/guide/triggers/edge">
            <template #stage><EdgeDemo /></template>
            鼠标顶到屏幕边角，滚一下滚轮、单击或停一会儿就能执行，不用按住任何键。
            <template #eg>左边 · 滚轮 → <Keys k="Ctrl+Tab" size="sm" /></template>
          </FeatureCard>
          <FeatureCard icon="wheel" title="滚轮触发" tag="触发方式" link="/guide/triggers/wheel">
            <template #stage><WheelDemo /></template>
            按住触发键再滚动滚轮。上滚、下滚、先上后下，各是一个手势，也能和轨迹组合。
            <template #eg>右键 + 下滚 → <Keys k="Win+↓" size="sm" /></template>
          </FeatureCard>
          <FeatureCard icon="cut" kind="tool" title="截图与贴图" tag="工具" link="/guide/actions/screenshot">
            <template #stage><ScreenshotDemo /></template>
            拖选或单击吸附一块区域，标注后复制、保存，或贴成浮在所有窗口上方的贴图。
            <template #eg>→ 右边 · 滚轮↑ → 区域截图</template>
          </FeatureCard>
          <FeatureCard icon="ai" kind="ai" title="AI 处理选中文字" tag="AI 动作" link="/guide/ai/">
            <template #stage><AiDemo /></template>
            选中文字画个手势，交给 AI 翻译、润色或标注粤拼；还能写自己的 Prompt，做成专属动作。
            <template #eg>右键 →↓ → AI 翻译</template>
          </FeatureCard>
          <FeatureCard icon="url" kind="url" title="选中就搜" tag="网址" link="/guide/actions/open-url">
            <template #stage><SearchDemo /></template>
            网址里写上 <code>{selection}</code>，选中的文字会被自动带进去，一笔打开搜索结果。
            <template #eg>右键 ↑↓ → google.com</template>
          </FeatureCard>
          <FeatureCard icon="rec" kind="tool" title="区域录屏" tag="工具" link="/guide/actions/record">
            <template #stage><RecordDemo /></template>
            框选区域就能录，结束后导出 MP4 或 GIF。不用另装 ffmpeg，只录画面不录声音。
            <template #eg>→ 右边 · 滚轮↓ 或 <Keys k="F4" size="sm" /></template>
          </FeatureCard>
        </div>
      </section>

      <!-- ========== 更多入口 ========== -->
      <section class="more" aria-labelledby="ng-more-title">
        <h2 id="ng-more-title">还可以</h2>
        <div class="chips">
          <a v-for="item in more" :key="item.link" class="chip" :href="withBase(item.link)">{{ item.text }}</a>
        </div>
      </section>

      <footer class="foot">
        <span class="logo">NextGestures</span>
        <span class="links">
          <a :href="withBase('/guide/')">使用文档</a>
          <a :href="site.changelog">更新日志</a>
          <a :href="site.repo">GitHub ↗</a>
        </span>
      </footer>
    </div>
  </main>
</template>

<style scoped>
.ng-home {
  color: var(--text);
}

.ng-home a {
  text-decoration: none;
}

.shell {
  width: min(100% - 64px, 1180px);
  margin-inline: auto;
}

/* ---------- 首屏 ---------- */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  align-items: center;
  gap: 48px;
  padding: clamp(40px, 7vw, 80px) 0 clamp(48px, 6vw, 72px);
}

.state {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--subtle);
  color: var(--text-2);
  font-size: 12px;
}

.state i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ok);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--ok) 22%, transparent);
}

h1 {
  margin: 16px 0 0;
  font: 650 clamp(40px, 5.2vw, 58px) / 1.12 var(--display);
  letter-spacing: -0.025em;
}

h1 em {
  color: var(--accent);
  font-style: normal;
}

.lede {
  max-width: 440px;
  margin: 18px 0 0;
  color: var(--text-2);
  font-size: 16px;
  line-height: 1.8;
}

.acts {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 20px;
  border: 1px solid var(--line-strong);
  border-radius: var(--r);
  background: var(--surface);
  color: var(--text);
  font-size: 15px;
  font-weight: 600;
  transition: background 0.12s, filter 0.12s;
}

.btn:hover {
  background: var(--hover);
}

.btn.pri {
  border-color: var(--accent);
  background: var(--accent);
  color: var(--on-accent);
}

.btn.pri:hover {
  filter: brightness(1.08);
}

.btn svg {
  width: 16px;
  height: 16px;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin: 18px 0 0;
  color: var(--text-3);
  font-size: 12.5px;
}

/* ---------- 功能卡片 ---------- */
.feat {
  padding-bottom: 56px;
}

.sect-h h2,
.more h2 {
  margin: 0;
  padding: 0;
  border: 0;
  font: 650 24px var(--display);
  letter-spacing: -0.01em;
}

.sect-h p {
  margin: 4px 0 22px;
  color: var(--text-2);
}

.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

/* ---------- 更多入口 ---------- */
.more {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 22px;
  padding: 28px 0 56px;
  border-top: 1px solid var(--line);
}

.more h2 {
  font-size: 18px;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  height: 30px;
  padding: 0 12px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--text-2);
  font-size: 13px;
  line-height: 28px;
  transition: border-color 0.12s, color 0.12s;
}

.chip:hover {
  border-color: var(--accent-line);
  color: var(--accent);
}

/* ---------- 页脚 ---------- */
.foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 0 28px;
  border-top: 1px solid var(--line);
  color: var(--text-3);
  font-size: 13px;
}

.foot .logo {
  color: var(--text-2);
  font: 700 20px var(--hand);
}

.foot .links {
  display: flex;
  gap: 18px;
}

.foot a {
  color: var(--text-2);
}

.foot a:hover {
  color: var(--accent);
}

.ng-home a:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

/* ---------- 响应式 ---------- */
@media (max-width: 1080px) {
  .cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 640px) {
  .shell {
    width: calc(100% - 32px);
  }

  .cards {
    grid-template-columns: minmax(0, 1fr);
  }

  .foot {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
