// 首页数据：皮肤（取自应用 src/skins/presets.ts）、笔刷目录（取自 src/skins/prompt.ts）、演示手势、功能文案。
import type { BrushId } from './brushes'

export interface TrailSpec {
  brush: BrushId
  color: string
  accent?: string
  width?: number
  lifetime?: number
  glow?: string
  glowBlur?: number
}

export interface Skin {
  id: string
  name: string
  en: string
  brushName: string
  desc: string
  /** 应用窗口缩略用的界面令牌 */
  t: Record<'bg' | 'surface' | 'surface2' | 'line' | 'text' | 'text2' | 'text3' | 'accent' | 'accentSoft' | 'onAccent' | 'micaA' | 'micaB' | 'r', string>
  c: Record<'key' | 'url' | 'app' | 'ai' | 'tool', string>
  trail: TrailSpec
  hint: { bg: string; fg: string; border: string; font: string }
}

const C_LIGHT = { key: '#2f6fec', url: '#0891b2', app: '#7c3aed', ai: '#db2777', tool: '#ea580c' }
const C_DARK = { key: '#6f9bff', url: '#2cc4dc', app: '#a78bfa', ai: '#f472b6', tool: '#fb923c' }
const SERIF = 'Georgia, "Songti SC", SimSun, serif'

// 双明暗皮肤（金缮、蓝晒、暗房）取深色那一套，在深色首页上更出彩
export const SKINS: Skin[] = [
  {
    id: 'default', name: '云母', en: 'Mica', brushName: '实线', desc: 'Windows 原生的云母质感，干净利落。',
    t: { bg: '#f5f6f8', surface: '#ffffff', surface2: '#fafbfc', line: '#e6e8ec', text: '#1b1f27', text2: '#5b6472', text3: '#9aa2ae', accent: '#2f6fec', accentSoft: '#eaf1fe', onAccent: '#fff', micaA: 'rgba(166,196,242,.5)', micaB: 'rgba(218,204,238,.42)', r: '8px' },
    c: C_LIGHT,
    trail: { brush: 'solid', color: '#2f6fec', width: 4, lifetime: 500, glow: '#7aa5ff', glowBlur: 10 },
    hint: { bg: '#ffffffee', fg: '#1b1f27', border: '#d4d8df', font: 'inherit' },
  },
  {
    id: 'paper', name: '纸墨', en: 'Paper', brushName: '飞白', desc: '米白纸面配赭石墨色，提示用衬线字。',
    t: { bg: '#f6f1e7', surface: '#fffcf5', surface2: '#f9f4ea', line: '#e6dccb', text: '#2b2620', text2: '#6b5f50', text3: '#a39684', accent: '#b5532f', accentSoft: '#f6e4d8', onAccent: '#fff', micaA: 'rgba(214,170,120,.35)', micaB: 'rgba(190,150,110,.28)', r: '4px' },
    c: C_LIGHT,
    trail: { brush: 'ink', color: '#934b33', width: 4 },
    hint: { bg: '#fff8e9', fg: '#30251b', border: '#cdbda6', font: SERIF },
  },
  {
    id: 'sakura', name: '樱', en: 'Sakura', brushName: '落樱', desc: '粉白花瓣，背景里有缓缓上浮的气泡。',
    t: { bg: '#fbf3f5', surface: '#ffffff', surface2: '#fdf7f9', line: '#f1dde4', text: '#2d1f25', text2: '#7a5866', text3: '#b394a1', accent: '#e0577f', accentSoft: '#fde6ee', onAccent: '#fff', micaA: 'rgba(244,170,196,.45)', micaB: 'rgba(210,180,240,.35)', r: '12px' },
    c: C_LIGHT,
    trail: { brush: 'petal', color: '#e0577f', accent: '#ffe3a4', width: 4 },
    hint: { bg: '#fffffff0', fg: '#2d1f25', border: '#f4b5c9', font: 'inherit' },
  },
  {
    id: 'forest', name: '松林', en: 'Forest', brushName: '萤火', desc: '深林夜色，星点闪烁，萤火虫飞过。',
    t: { bg: '#121a16', surface: '#18221d', surface2: '#1d2923', line: '#2a3a32', text: '#e3ece6', text2: '#9fb5a8', text3: '#6a8276', accent: '#4fbf86', accentSoft: '#1c3a2b', onAccent: '#0c1a12', micaA: 'rgba(40,110,70,.3)', micaB: 'rgba(30,80,90,.26)', r: '8px' },
    c: C_DARK,
    trail: { brush: 'firefly', color: '#9be37a', accent: '#fffbe0', width: 4 },
    hint: { bg: '#18221df0', fg: '#e3ece6', border: '#2f6a4c', font: 'inherit' },
  },
  {
    id: 'neon', name: '霓虹', en: 'Neon', brushName: '霓虹灯管', desc: '赛博夜景，点击有涟漪，背景飘着粒子。',
    t: { bg: '#0b0a14', surface: '#13111f', surface2: '#181528', line: '#2a2444', text: '#ecebff', text2: '#a8a4d6', text3: '#6c679a', accent: '#00e0d0', accentSoft: '#0f2c35', onAccent: '#05121a', micaA: 'rgba(0,200,210,.2)', micaB: 'rgba(255,60,200,.18)', r: '8px' },
    c: { ...C_DARK, ai: '#ff4fd8', key: '#7c6cff' },
    trail: { brush: 'neon', color: '#00e0d0', accent: '#ffffff', width: 4 },
    hint: { bg: '#141024', fg: '#ecebff', border: '#00e0d0', font: 'inherit' },
  },
  {
    id: 'kintsugi', name: '金缮', en: 'Kintsugi', brushName: '流光', desc: '黑釉与金线，金线只出现在被修补的地方。',
    t: { bg: '#151614', surface: '#1c1d1a', surface2: '#222320', line: '#2f302b', text: '#ece8dc', text2: '#aaa698', text3: '#7d7a6b', accent: '#d8b255', accentSoft: '#2c2714', onAccent: '#1b1505', micaA: 'rgba(216,178,85,.13)', micaB: 'rgba(70,96,84,.2)', r: '6px' },
    c: C_DARK,
    trail: { brush: 'flow', color: '#b8891a', accent: '#fff0bd', width: 4, lifetime: 900 },
    hint: { bg: '#1c1d1aee', fg: '#f3e6bd', border: '#b8891a', font: SERIF },
  },
  {
    id: 'cyanotype', name: '蓝晒', en: 'Cyanotype', brushName: '藤蔓', desc: '蓝晒相纸上的白色植物标本。',
    t: { bg: '#0b2545', surface: '#0f2e55', surface2: '#133662', line: '#1f4877', text: '#eaf3fc', text2: '#a9c3e0', text3: '#7fa0c4', accent: '#a8d4ff', accentSoft: '#17406f', onAccent: '#082040', micaA: 'rgba(120,180,255,.16)', micaB: 'rgba(10,70,140,.45)', r: '3px' },
    c: C_DARK,
    trail: { brush: 'vine', color: '#3f8fe0', accent: '#f4fbff', width: 4, lifetime: 1600 },
    hint: { bg: '#0b2545f0', fg: '#eaf3fc', border: '#a8d4ff', font: SERIF },
  },
  {
    id: 'darkroom', name: '暗房', en: 'Darkroom', brushName: '光绘', desc: '红色安全灯下显影，轨迹像长曝光照片。',
    t: { bg: '#120a0a', surface: '#1a0f0e', surface2: '#211413', line: '#3a2220', text: '#f2ddd6', text2: '#bf9f96', text3: '#86675f', accent: '#ff4b33', accentSoft: '#3a1712', onAccent: '#1a0503', micaA: 'rgba(255,75,51,.14)', micaB: 'rgba(80,20,14,.4)', r: '2px' },
    c: C_DARK,
    trail: { brush: 'lightpaint', color: '#ff4b33', accent: '#ffd9a0', width: 4, lifetime: 1400 },
    hint: { bg: '#160a09f0', fg: '#f2ddd6', border: '#ff4b33', font: 'Consolas, "Cascadia Code", monospace' },
  },
]

export function skinStyle(s: Skin): Record<string, string> {
  const { t, c, hint } = s
  return {
    '--bg': t.bg, '--surface': t.surface, '--surface-2': t.surface2, '--line': t.line, '--text': t.text, '--text-2': t.text2, '--text-3': t.text3,
    '--accent': t.accent, '--accent-soft': t.accentSoft, '--on-accent': t.onAccent, '--mica-a': t.micaA, '--mica-b': t.micaB, '--r': t.r,
    '--c-key': c.key, '--c-url': c.url, '--c-app': c.app, '--c-ai': c.ai, '--c-tool': c.tool,
    '--hint-bg': hint.bg, '--hint-fg': hint.fg, '--hint-border': hint.border, '--hint-font': hint.font,
  }
}

/** 首屏笔刷栏：深色底上好看的顺序；墨色类笔刷换成亮色 */
/** light：浅色页面用的 [主色, 高光]（深色版的白色高光在浅底上看不见） */
export const HERO_BRUSHES: { id: BrushId; name: string; desc: string; color: string; accent: string; light: [string, string] }[] = [
  { id: 'comet', name: '彗星', desc: '尾部随时间收细，亮点追随笔尖', color: '#6f9bff', accent: '#ffffff', light: ['#2f6fec', '#7aa5ff'] },
  { id: 'petal', name: '落樱', desc: '五瓣小花沿轨迹绽开、缓缓飘落', color: '#ff7aa2', accent: '#ffe3a4', light: ['#e0457a', '#f2a33a'] },
  { id: 'lightning', name: '电弧', desc: '不断重新放电，随机分叉', color: '#8f7bff', accent: '#ffffff', light: ['#6a4cf0', '#a78bfa'] },
  { id: 'neon', name: '霓虹灯管', desc: '多层光晕包着灯芯，偶尔抖闪', color: '#00e0d0', accent: '#ffffff', light: ['#00a99c', '#2cc4dc'] },
  { id: 'flow', name: '流光', desc: '双色沿线流动，亮光往复扫过', color: '#e0b040', accent: '#fff0bd', light: ['#c8901a', '#e8711a'] },
  { id: 'lightpaint', name: '光绘', desc: '五根光丝，像长曝光照片', color: '#ff4b33', accent: '#ffd9a0', light: ['#e8351c', '#f29a2e'] },
  { id: 'vine', name: '藤蔓', desc: '长出叶片、卷须，偶尔开花', color: '#6fd08c', accent: '#ff9ec7', light: ['#2f9e55', '#e0457a'] },
  { id: 'firefly', name: '萤火', desc: '明灭的萤火虫从路径上飞出', color: '#9be37a', accent: '#fffbe0', light: ['#4c9e2c', '#c8a21a'] },
  { id: 'flame', name: '火焰', desc: '一路燃起摇曳的火舌', color: '#ff5a1f', accent: '#ffd36b', light: ['#e8481a', '#f2a33a'] },
  { id: 'ember', name: '余烬', desc: '火线带出上浮的火星', color: '#ff6a2b', accent: '#ffd36b', light: ['#e0521f', '#f2a33a'] },
  { id: 'stars', name: '星尘', desc: '细金线散出四角星芒', color: '#d8b255', accent: '#ffe9a8', light: ['#b8892a', '#e0b040'] },
  { id: 'ribbon', name: '丝带', desc: '缓缓翻转的立体丝带', color: '#e0577f', accent: '#ffd27f', light: ['#d23f6c', '#e89a2e'] },
  { id: 'pearl', name: '珠链', desc: '大小珍珠交替串起', color: '#e8d9c4', accent: '#ffffff', light: ['#a08a6a', '#c8b08a'] },
  { id: 'ripple', name: '水波', desc: '经过后留下扩散的圆环', color: '#2cc4dc', accent: '#ffffff', light: ['#0e9ab3', '#5b8ff9'] },
  { id: 'laser', name: '激光扫描', desc: '虚线、刻度、准星和坐标读数', color: '#3cffa0', accent: '#ffffff', light: ['#119b5c', '#2f6fec'] },
  { id: 'pixel', name: '像素', desc: '落在像素格上，三色轮替', color: '#4f7bff', accent: '#ffe14f', light: ['#3b63e8', '#e8a800'] },
  { id: 'dust', name: '流沙', desc: '松手后碎成沙粒被风吹走', color: '#e0a85a', accent: '#fff3d6', light: ['#b77a2e', '#d8a85a'] },
  { id: 'bubble', name: '气泡', desc: '上浮摇摆并破裂的泡泡', color: '#5ab8ff', accent: '#ffffff', light: ['#2a8ae0', '#7ab8f5'] },
  { id: 'echo', name: '残影', desc: '两道逐层变淡的错位弧线', color: '#ff4fd8', accent: '#ffffff', light: ['#d22fb0', '#8f5bff'] },
  { id: 'blade', name: '银刃', desc: '中段宽两端收尖，带内侧锋线', color: '#9fb4d8', accent: '#f4f8ff', light: ['#4f6488', '#8a9cc0'] },
  { id: 'smoke', name: '烟雾', desc: '一缕缕上升膨胀的轻烟', color: '#b8c0d0', accent: '#ffffff', light: ['#6b7488', '#9aa3b5'] },
  { id: 'inkbleed', name: '墨晕', desc: '水彩般向外晕开的色块', color: '#5b8ff9', accent: '#c8d8ff', light: ['#2f6fec', '#7aa5ff'] },
  { id: 'sketch', name: '素描', desc: '抖动的铅笔线加斜向排线', color: '#cfd8e8', accent: '#9fb6d8', light: ['#4a5568', '#7b8aa3'] },
  { id: 'ink', name: '飞白', desc: '几道墨丝随转折起伏，留出飞白', color: '#e9e4da', accent: '#ffffff', light: ['#2a2622', '#6b6358'] },
]

/* ---------------- 演示手势：归一化坐标（0..1） ---------------- */
export interface Gesture {
  key: string
  name: string
  kind: 'key' | 'url' | 'app' | 'ai' | 'tool'
  act: string
  pts: [number, number][]
}

const circle = (n = 28): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = -Math.PI / 2 - (i / n) * Math.PI * 2 * 0.96
    return [0.5 + 0.38 * Math.cos(a), 0.5 + 0.38 * Math.sin(a)]
  })
const wave = (n = 30): [number, number][] => Array.from({ length: n + 1 }, (_, i) => [0.08 + 0.84 * (i / n), 0.5 - 0.26 * Math.sin((i / n) * Math.PI * 2)])

export const GESTURES: Gesture[] = [
  { key: '↓→', name: '关闭标签页', kind: 'key', act: 'Ctrl+W', pts: [[0.22, 0.12], [0.22, 0.82], [0.88, 0.82]] },
  { key: '→↓', name: 'AI 翻译', kind: 'ai', act: 'AI', pts: [[0.12, 0.22], [0.8, 0.22], [0.8, 0.88]] },
  { key: '○', name: '区域截图', kind: 'tool', act: '截图', pts: circle() },
  { key: '↑↓', name: '选中就搜', kind: 'url', act: '网址', pts: [[0.42, 0.85], [0.46, 0.12], [0.58, 0.88]] },
  { key: '✓', name: '打开 VS Code', kind: 'app', act: '程序', pts: [[0.12, 0.5], [0.38, 0.8], [0.9, 0.14]] },
  { key: '∿', name: '贴到屏幕上', kind: 'tool', act: '贴图', pts: wave() },
  { key: 'Z', name: '撤销', kind: 'key', act: 'Ctrl+Z', pts: [[0.14, 0.18], [0.86, 0.18], [0.14, 0.82], [0.86, 0.82]] },
  { key: '<', name: '后退', kind: 'key', act: 'Alt+←', pts: [[0.82, 0.12], [0.2, 0.5], [0.82, 0.88]] },
]
export const gesture = (key: string) => GESTURES.find((g) => g.key === key)!

/* ---------------- 功能文案：内容对照 guide/ 下的文档 ---------------- */
export type FeatureId = 'gesture' | 'edge' | 'ai' | 'screenshot' | 'search' | 'record'

export interface Feature {
  id: FeatureId
  no: string
  kind: Gesture['kind']
  title: string
  sub: string
  /** 可含 <code>，由组件用 v-html 渲染，内容只来自这里 */
  body: string
  points: string[]
  eg: string
  link: string
}

export const FEATURES: Feature[] = [
  {
    id: 'gesture', no: '01', kind: 'key', title: '鼠标手势', sub: '按住右键，画一笔',
    body: '按住右键（也可以是中键或侧键）画一段轨迹，松手就执行。识别的是你画的形状，画歪一点也没关系。',
    points: ['轻点右键照常弹出菜单，原有功能不受影响', '每个程序可以有专属的一套，同一笔在不同程序里做不同的事', '「画到即执行」：画到一半就触发，不必等松手'],
    eg: '右键 ↓→　→　Ctrl+W 关闭标签页', link: '/guide/triggers/gesture',
  },
  {
    id: 'edge', no: '02', kind: 'key', title: '边角与滚轮', sub: '不用画，也能触发',
    body: '鼠标顶到屏幕边角，滚一下、点一下或停一会儿就执行；也可以按住右键滚滚轮。',
    points: ['4 条边加 4 个角，多显示器各自判断', '滚轮记录方向：↑、↓、↑↓ 各是一个手势', '轨迹和滚轮还能组合成一笔'],
    eg: '左边 · 滚轮　→　切换标签页', link: '/guide/triggers/edge',
  },
  {
    id: 'ai', no: '03', kind: 'ai', title: 'AI 处理选中文字', sub: '选中，画一笔，交给 AI',
    body: '在任意程序里选中文字画个手势，交给 AI 翻译、润色或改写。结果显示在选区旁的卡片里，也可以直接替换原文。',
    points: ['内置翻译、润色等常用动作，也能写自己的 Prompt', '支持任何 OpenAI 兼容接口，本地模型也可以', 'AI 给出多个版本时，点一下就粘贴回原窗口'],
    eg: '右键 →↓　→　AI 翻译', link: '/guide/ai/',
  },
  {
    id: 'screenshot', no: '04', kind: 'tool', title: '截图与贴图', sub: '框一下，贴在最上层',
    body: '拖选或单击吸附窗口、按钮等界面元素，标注后复制、保存，或者贴成浮在所有窗口上方的贴图。',
    points: ['触发瞬间冻结画面，约 0.12 秒弹出选区', '贴图可以缩放、折叠，对照着看资料很方便', '剪贴板里的文字也能排版成贴图'],
    eg: '右键 ○　→　区域截图，Ctrl+T 贴到屏幕', link: '/guide/actions/screenshot',
  },
  {
    id: 'search', no: '05', kind: 'url', title: '选中就搜', sub: '一笔打开搜索结果',
    body: '网址里写上 <code>{selection}</code>，选中的文字会被自动带进去，用默认浏览器打开。',
    points: ['自动网址编码，中文、空格、& 都能直接搜', '取词后剪贴板原样还原', 'Google、百度、Bing 或任意站内搜索，随你配'],
    eg: '右键 ↑↓　→　google.com/search?q={selection}', link: '/guide/actions/open-url',
  },
  {
    id: 'record', no: '06', kind: 'tool', title: '区域录屏', sub: '框一下，录成 GIF',
    body: '框选区域就能录，结束后导出 MP4 或 GIF。不用另装 ffmpeg，只录画面不录声音。',
    points: ['720p、1080p 或原始分辨率，15 到 120 FPS', '单击吸附窗口，直接录一个窗口', '录制中边框变红，一眼看清录到哪'],
    eg: 'F4　→　区域录屏', link: '/guide/actions/record',
  },
]

export const MORE_LINKS = [
  { text: '快捷键触发', link: '/guide/triggers/hotkey' },
  { text: '启动程序', link: '/guide/actions/launch-app' },
  { text: '按键序列', link: '/guide/actions/key-sequence' },
  { text: 'HTTP 请求', link: '/guide/actions/http-request' },
  { text: '自定义 AI 动作', link: '/guide/ai/custom' },
  { text: '交给程序自带手势', link: '/guide/profiles/passthrough' },
  { text: '导入与导出配置', link: '/guide/profiles/import-export' },
]
