import { defineConfig, type DefaultTheme } from 'vitepress'

const releases = 'https://github.com/DoerrDev/NextGestures/releases'
const base = '/NG-Doc/'

type Labels = readonly [simplified: string, english: string, traditional: string]
type LocaleIndex = 0 | 1 | 2

const groups: { title: Labels; pages: [path: string, title: Labels][] }[] = [
  {
    title: ['开始', 'Get started', '開始'],
    pages: [
      ['', ['快速上手', 'Quick start', '快速上手']],
      ['interface', ['界面导览', 'Interface overview', '介面導覽']],
    ],
  },
  {
    title: ['触发方式', 'Triggers', '觸發方式'],
    pages: [
      ['triggers/gesture', ['手势触发', 'Mouse gestures', '手勢觸發']],
      ['triggers/wheel', ['滚轮触发', 'Mouse wheel', '滾輪觸發']],
      ['triggers/middle-button', ['中键与侧键触发', 'Middle and side buttons', '中鍵與側鍵觸發']],
      ['triggers/edge', ['边角触发', 'Screen edges and corners', '邊角觸發']],
      ['triggers/hotkey', ['快捷键触发', 'Hotkey triggers', '快速鍵觸發']],
    ],
  },
  {
    title: ['动作', 'Actions', '動作'],
    pages: [
      ['actions/hotkey', ['发送按键', 'Send keys', '傳送按鍵']],
      ['actions/key-sequence', ['按键序列', 'Key sequence', '按鍵序列']],
      ['actions/lua', ['Lua 脚本', 'Lua scripts', 'Lua 腳本']],
      ['actions/launch-app', ['启动程序', 'Launch app', '啟動程式']],
      ['actions/open-url', ['打开网址', 'Open URL', '開啟網址']],
      ['actions/http-request', ['HTTP 请求', 'HTTP request', 'HTTP 請求']],
      ['actions/screenshot', ['区域截图', 'Region screenshot', '區域截圖']],
      ['actions/pin', ['贴图', 'Pin', '貼圖']],
      ['actions/record', ['区域录屏', 'Region recording', '區域螢幕錄影']],
    ],
  },
  {
    title: ['AI 动作', 'AI actions', 'AI 動作'],
    pages: [
      ['ai/', ['配置与使用', 'Setup and usage', '設定與使用']],
      ['ai/presets', ['内置预设', 'Built-in presets', '內建預設']],
      ['ai/custom', ['自定义 AI 动作', 'Custom AI actions', '自訂 AI 動作']],
    ],
  },
  {
    title: ['执行时机与配置组', 'Timing and profiles', '執行時機與設定組'],
    pages: [
      ['timing/on-release', ['松手执行', 'On release', '放開執行']],
      ['timing/immediate', ['马上执行', 'Run when drawn', '畫到即執行']],
      ['profiles/global', ['Global 配置组', 'Global profile', 'Global 設定組']],
      ['profiles/apps', ['程序配置组', 'App profiles', '程式設定組']],
      ['profiles/passthrough', ['交给程序自带手势', 'Use the app’s own gestures', '交給程式內建手勢']],
      ['profiles/import-export', ['导入与导出配置', 'Import and export', '匯入與匯出設定']],
    ],
  },
  {
    title: ['设置', 'Settings', '設定'],
    pages: [
      ['settings/toggle', ['开关手势与快捷键', 'Toggle gestures and hotkeys', '開關手勢與快速鍵']],
      ['settings/skins', ['皮肤与自定义皮肤', 'Skins and custom skins', '佈景主題與自訂佈景主題']],
      ['settings/appearance', ['轨迹与提示外观', 'Trail and hint appearance', '軌跡與提示外觀']],
      ['settings/update', ['版本与更新', 'Versions and updates', '版本與更新']],
      ['settings/feedback', ['快速反馈', 'Send feedback', '快速回饋']],
    ],
  },
]

const searchTranslations = (i: LocaleIndex) => {
  const search = ['搜索文档', 'Search docs', '搜尋文件'][i]
  return {
    button: { buttonText: search, buttonAriaLabel: search },
    modal: {
      displayDetails: ['显示详情', 'Show details', '顯示詳細資料'][i],
      resetButtonTitle: ['清除搜索', 'Clear search', '清除搜尋'][i],
      backButtonTitle: ['返回', 'Go back', '返回'][i],
      noResultsText: ['没有找到相关文档', 'No matching documents', '找不到相關文件'][i],
      footer: {
        selectText: ['选择', 'Select', '選取'][i],
        navigateText: ['切换', 'Navigate', '切換'][i],
        closeText: ['关闭', 'Close', '關閉'][i],
      },
    },
  }
}

function localizedTheme(prefix: string, i: LocaleIndex): DefaultTheme.Config {
  const home = `${prefix}/`
  const guide = `${home}guide/`
  return {
    nav: [
      { text: ['首页', 'Home', '首頁'][i], link: home, activeMatch: `^${home}$` },
      { text: ['使用指南', 'Guide', '使用指南'][i], link: guide, activeMatch: `^${guide}(?!ai/)` },
      { text: ['AI 动作', 'AI actions', 'AI 動作'][i], link: `${guide}ai/`, activeMatch: `^${guide}ai/` },
      { text: ['更新日志', 'Changelog', '更新日誌'][i], link: releases },
    ],
    sidebar: {
      [guide]: groups.map(({ title, pages }) => ({
        text: title[i],
        items: pages.map(([path, label]) => ({ text: label[i], link: guide + path })),
      })),
    },
    outline: { level: [2, 3], label: ['本页目录', 'On this page', '本頁目錄'][i] },
    docFooter: {
      prev: ['上一篇', 'Previous page', '上一篇'][i],
      next: ['下一篇', 'Next page', '下一篇'][i],
    },
    returnToTopLabel: ['返回顶部', 'Back to top', '返回頂端'][i],
    darkModeSwitchLabel: ['外观', 'Appearance', '外觀'][i],
    lightModeSwitchTitle: ['切换到浅色', 'Switch to light theme', '切換為淺色'][i],
    darkModeSwitchTitle: ['切换到深色', 'Switch to dark theme', '切換為深色'][i],
    sidebarMenuLabel: ['文档目录', 'Docs menu', '文件目錄'][i],
    langMenuLabel: ['切换语言', 'Change language', '切換語言'][i],
    skipToContentLabel: ['跳到正文', 'Skip to content', '跳至正文'][i],
    notFound: {
      title: ['页面未找到', 'Page not found', '找不到頁面'][i],
      quote: ['这个地址没有对应的文档。', 'There is no page at this address.', '這個網址沒有對應的文件。'][i],
      linkLabel: ['返回首页', 'Back to home', '返回首頁'][i],
      linkText: ['返回首页', 'Back to home', '返回首頁'][i],
    },
  }
}

export default defineConfig({
  base,
  srcExclude: ['README.md'],
  lang: 'zh-CN',
  title: 'NextGestures',
  description: '轻量、可自由定制的鼠标手势工具，支持 Windows 和 macOS',
  // 与应用一致支持深色，默认跟随系统
  appearance: true,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: `${base}icon.png` }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=JetBrains+Mono:wght@400;500;600&display=swap' }],
  ],
  markdown: {
    config(md) {
      md.core.ruler.after('anchor', 'localized-heading-permalinks', ({ tokens, env }) => {
        const path = env.relativePath ?? ''
        for (const token of tokens) {
          for (const child of token.children ?? []) {
            if (child.attrGet('class') !== 'header-anchor') continue

            const original = child.attrGet('aria-label')
            const title = original?.match(/^Permalink to "(.*)"$/)?.[1]
            if (!title) continue

            const heading = title.replace(/\s+\{#[^}]+\}$/, '')
            const label = path.startsWith('en/')
              ? `Permalink to "${heading}"`
              : path.startsWith('zh-TW/')
                ? `「${heading}」的永久連結`
                : `「${heading}」的永久链接`
            child.attrSet('aria-label', label)
          }
        }
      })
    },
  },
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      themeConfig: localizedTheme('', 0),
    },
    en: {
      label: 'English',
      lang: 'en-US',
      description: 'A lightweight, customizable mouse gesture tool for Windows and macOS',
      themeConfig: localizedTheme('/en', 1),
    },
    'zh-TW': {
      label: '繁體中文',
      lang: 'zh-TW',
      description: '輕量、可自由自訂的滑鼠手勢工具，支援 Windows 和 macOS',
      themeConfig: localizedTheme('/zh-TW', 2),
    },
  },
  themeConfig: {
    logo: '/icon.png',
    siteTitle: 'NextGestures',
    socialLinks: [{ icon: 'github', link: 'https://github.com/DoerrDev/NextGestures' }],
    search: {
      provider: 'local',
      options: {
        translations: searchTranslations(0),
        locales: {
          en: { translations: searchTranslations(1) },
          'zh-TW': { translations: searchTranslations(2) },
        },
      },
    },
  },
})
