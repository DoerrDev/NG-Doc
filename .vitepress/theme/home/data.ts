// 首页数据：皮肤（取自应用 src/skins/presets.ts）、笔刷目录（取自 src/skins/prompt.ts）、演示手势、功能文案。
import { BRUSH_IDS, isBrush, RETIRED_BRUSHES, type BrushId } from './brushes'
import gallery from './preset-gallery.json'
import { galleryTranslations } from './skin-copy'

export type HomeText = [simplified: string, english: string, traditional: string]
export type HomeTranslate = (...text: HomeText) => string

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
  name: HomeText
  desc: HomeText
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
const CLASSIC_SKINS: Skin[] = [
  {
    id: 'default', name: ['云母', 'Mica', '雲母'], desc: ['Windows 原生的云母质感，干净利落。', 'The clean look of native Windows Mica.', '乾淨俐落的 Windows 原生雲母質感。'],
    t: { bg: '#f5f6f8', surface: '#ffffff', surface2: '#fafbfc', line: '#e6e8ec', text: '#1b1f27', text2: '#5b6472', text3: '#9aa2ae', accent: '#2f6fec', accentSoft: '#eaf1fe', onAccent: '#fff', micaA: 'rgba(166,196,242,.5)', micaB: 'rgba(218,204,238,.42)', r: '8px' },
    c: C_LIGHT,
    trail: { brush: 'solid', color: '#2f6fec', width: 4, lifetime: 500, glow: '#7aa5ff', glowBlur: 10 },
    hint: { bg: '#ffffffee', fg: '#1b1f27', border: '#d4d8df', font: 'inherit' },
  },
  {
    id: 'kintsugi', name: ['金缮', 'Kintsugi', '金繕'], desc: ['黑釉与金线，金线只出现在被修补的地方。', 'Black glaze and gold seams. The gold appears only where the piece was mended.', '黑釉與金線，金線只在修補過的地方出現。'],
    t: { bg: '#151614', surface: '#1c1d1a', surface2: '#222320', line: '#2f302b', text: '#ece8dc', text2: '#aaa698', text3: '#7d7a6b', accent: '#d8b255', accentSoft: '#2c2714', onAccent: '#1b1505', micaA: 'rgba(216,178,85,.13)', micaB: 'rgba(70,96,84,.2)', r: '6px' },
    c: C_DARK,
    trail: { brush: 'fiber', color: '#b8891a', accent: '#fff0bd', width: 4, lifetime: 900 },
    hint: { bg: '#1c1d1aee', fg: '#f3e6bd', border: '#b8891a', font: SERIF },
  },
  {
    id: 'cyanotype', name: ['蓝晒', 'Cyanotype', '藍曬'], desc: ['蓝晒相纸上的白色植物标本。', 'White botanical specimens on cyanotype paper.', '藍曬相紙上的白色植物標本。'],
    t: { bg: '#0b2545', surface: '#0f2e55', surface2: '#133662', line: '#1f4877', text: '#eaf3fc', text2: '#a9c3e0', text3: '#7fa0c4', accent: '#a8d4ff', accentSoft: '#17406f', onAccent: '#082040', micaA: 'rgba(120,180,255,.16)', micaB: 'rgba(10,70,140,.45)', r: '3px' },
    c: C_DARK,
    trail: { brush: 'vine', color: '#3f8fe0', accent: '#f4fbff', width: 4, lifetime: 1600 },
    hint: { bg: '#0b2545f0', fg: '#eaf3fc', border: '#a8d4ff', font: SERIF },
  },
  {
    id: 'darkroom', name: ['暗房', 'Darkroom', '暗房'], desc: ['红色安全灯下显影，轨迹像长曝光照片。', 'A red safelight and trails like long-exposure photographs.', '紅色安全燈下顯影，軌跡像長曝光照片。'],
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

/** 浅色和深色页面使用不同配色，笔刷名称与桌面版一致。 */
const HERO_BRUSH_INFO: Record<BrushId, {
  name: HomeText
  desc: HomeText
  color: string
  accent: string
  light: [string, string]
}> = {
  solid: { name: ['实线', 'Solid', '實線'], desc: ['普通实线', 'A plain solid line', '一般實線'], color: '#79a9ff', accent: '#b7d3ff', light: ['#295eb7', '#7399e3'] },
  comet: { name: ['彗星', 'Comet', '彗星'], desc: ['发光的彗核带着逐渐收细的尾迹', 'A glowing nucleus with a tapering tail', '發光的彗核拖著逐漸收細的尾跡'], color: '#6f9bff', accent: '#ffffff', light: ['#2f6fec', '#7aa5ff'] },
  blade: { name: ['刀光', 'Blade', '刀光'], desc: ['月牙刀刃，松手后锋口扫过一道白光', 'A crescent blade flashes when you release', '鬆開按鍵後，月牙形的刀鋒閃過一道白光'], color: '#9fb4d8', accent: '#f4f8ff', light: ['#4f6488', '#8a9cc0'] },
  branch: { name: ['樱枝', 'Blossom Branch', '櫻枝'], desc: ['枝条开出樱花，松手后花瓣飘落', 'Cherry blossoms bloom and shed their petals on release', '枝條開出櫻花，鬆開按鍵後花瓣飄落'], color: '#ff7aa2', accent: '#ffe3a4', light: ['#e0457a', '#f2a33a'] },
  petalstorm: { name: ['花吹雪', 'Petal Storm', '花吹雪'], desc: ['樱花瓣顺着划动方向翻飞', 'Cherry petals scatter in the direction you draw', '櫻花瓣順著繪製方向飛散'], color: '#f697ce', accent: '#ffe3a4', light: ['#ac4278', '#d88627'] },
  brush: { name: ['毛笔', 'Ink Brush', '毛筆'], desc: ['笔速改变墨线粗细，收笔带锋', 'Stroke thickness follows your speed and tapers at the tip', '墨線粗細隨筆速變化，收筆帶鋒'], color: '#eadfcf', accent: '#fff0d9', light: ['#47372f', '#8d6654'] },
  wash: { name: ['晕染', 'Ink Wash', '暈染'], desc: ['墨线沿纸纹渐渐晕开', 'Ink spreads along the grain of the paper', '墨線沿著紙紋慢慢暈開'], color: '#beafd9', accent: '#eee0ff', light: ['#604e81', '#9b75ba'] },
  nib: { name: ['硬笔', 'Pen Nib', '硬筆'], desc: ['斜切笔尖写出横细竖粗的笔画', 'An angled nib draws thin horizontal and thick vertical lines', '斜切筆尖畫出橫細豎粗的筆畫'], color: '#b5d8ff', accent: '#e2f4ff', light: ['#274981', '#627db1'] },
  drybrush: { name: ['飞白', 'Dry Brush', '飛白'], desc: ['干笔鬃丝留下断续的飞白', 'Dry bristles leave gaps in the ink', '乾筆鬃絲留下斷續的飛白'], color: '#e9e4da', accent: '#ffffff', light: ['#2a2622', '#6b6358'] },
  ember: { name: ['余烬', 'Embers', '餘燼'], desc: ['笔迹逐渐冷却，火星上浮熄灭', 'The trail cools as sparks rise and fade', '筆跡逐漸冷卻，火星向上飄散熄滅'], color: '#ff6a2b', accent: '#ffd36b', light: ['#e0521f', '#f2a33a'] },
  lightning: { name: ['电弧', 'Lightning', '電弧'], desc: ['电弧分叉放电，笔尖闪烁', 'Branching arcs flicker at the tip', '電弧分岔放電，筆尖閃爍'], color: '#8f7bff', accent: '#ffffff', light: ['#6a4cf0', '#a78bfa'] },
  resonance: { name: ['共振', 'Resonance', '共振'], desc: ['双波沿轨迹展开，松手后光点循原路返回', 'Twin waves unfold and light retraces the stroke on release', '雙波沿軌跡展開，放開後光點循原路返回'], color: '#988aff', accent: '#75f6ff', light: ['#5636c6', '#087d99'] },
  echo: { name: ['残影', 'Afterimage', '殘影'], desc: ['两道错位残影追随主线', 'Two offset echoes follow the main stroke', '兩道錯開的殘影跟隨主線'], color: '#ff4fd8', accent: '#ffffff', light: ['#d22fb0', '#8f5bff'] },
  wake: { name: ['航迹', 'Wake', '航跡'], desc: ['划出向两侧散开的尾浪', 'A wake spreads to either side of the stroke', '筆跡兩側散開尾浪'], color: '#2cc4dc', accent: '#ffffff', light: ['#0e9ab3', '#5b8ff9'] },
  galaxy: { name: ['星河', 'Galaxy', '星河'], desc: ['星尘汇成光带，再慢慢散开', 'Stardust forms a glowing band and slowly disperses', '星塵匯成光帶，再慢慢散開'], color: '#d8b255', accent: '#ffe9a8', light: ['#b8892a', '#e0b040'] },
  constellation: { name: ['星座', 'Constellation', '星座'], desc: ['亮星沿笔迹点亮，连成星座', 'Stars light up and connect along the trail', '亮星沿著筆跡點亮，連成星座'], color: '#cfd8ff', accent: '#f2c94c', light: ['#455c9e', '#ae740f'] },
  tube: { name: ['霓虹', 'Neon', '霓虹'], desc: ['玻璃灯管在通电与断电时闪烁', 'A glass tube flickers on and off', '玻璃燈管在通電和斷電時閃爍'], color: '#00e0d0', accent: '#ffffff', light: ['#00a99c', '#2cc4dc'] },
  dual: { name: ['双管霓虹', 'Dual Neon', '雙管霓虹'], desc: ['两根平行灯管沿笔迹依次点亮', 'Two parallel tubes light up along the stroke', '兩根平行燈管沿筆跡依序點亮'], color: '#ff81d9', accent: '#38ebda', light: ['#aa2478', '#138e84'] },
  fiber: { name: ['流光', 'Fiber Optic', '流光'], desc: ['缠绕的光纤把亮光送向笔尖', 'Twisted fibers carry pulses of light toward the tip', '纏繞的光纖將亮光送向筆尖'], color: '#e0b040', accent: '#fff0bd', light: ['#c8901a', '#e8711a'] },
  aurora: { name: ['极光', 'Aurora', '極光'], desc: ['色彩渐变的光幕轻轻起伏', 'A shifting curtain of light ripples gently', '漸層色的光幕輕輕起伏'], color: '#5ef2b0', accent: '#b07cff', light: ['#137658', '#8547ad'] },
  cutter: { name: ['激光', 'Laser', '雷射'], desc: ['白热笔尖喷出火花，切口逐渐冷却', 'The tip throws sparks as the cut cools behind it', '白熱筆尖噴出火花，切口逐漸冷卻'], color: '#3cffa0', accent: '#ffffff', light: ['#119b5c', '#2f6fec'] },
  holo: { name: ['全息', 'Hologram', '全像'], desc: ['扫描线、色差和断续的故障切片', 'Scan lines, color fringing, and intermittent glitches', '掃描線、色差和斷續的故障切片'], color: '#3fe0ff', accent: '#ff4f9a', light: ['#007b9d', '#c73e7e'] },
  pixel: { name: ['像素', 'Pixel', '像素'], desc: ['笔迹落在像素格上，三色交替', 'A pixel grid in three alternating colors', '筆跡落在像素格上，三色交替'], color: '#4f7bff', accent: '#ffe14f', light: ['#3b63e8', '#e8a800'] },
  blocks: { name: ['积木', 'Blocks', '積木'], desc: ['立体方块弹出，松手后逐个掉落', '3D blocks pop up and fall away on release', '立體方塊彈出，鬆開按鍵後逐個掉落'], color: '#4fc3ff', accent: '#ffe14f', light: ['#276eb8', '#b27a14'] },
  ribbon: { name: ['丝带', 'Ribbon', '絲帶'], desc: ['翻转的丝带交替露出两面', 'A twisting ribbon flips from side to side', '翻轉的絲帶交替露出兩面'], color: '#e0577f', accent: '#ffd27f', light: ['#d23f6c', '#e89a2e'] },
  lightpaint: { name: ['光绘', 'Light Painting', '光繪'], desc: ['发光的长曝光轨迹绕着三股光丝', 'Three strands curl around a long-exposure light trail', '三股光絲繞著長曝光的發光軌跡'], color: '#ff4b33', accent: '#ffd9a0', light: ['#e8351c', '#f29a2e'] },
  mist: { name: ['晨雾', 'Mist', '晨霧'], desc: ['雾气向两侧扩散，松手后消散', 'Mist spreads out and fades on release', '霧氣向兩側擴散，放開後消散'], color: '#d4e4fc', accent: '#ffffff', light: ['#5673a2', '#ffffff'] },
  haze: { name: ['风雾', 'Haze', '風霧'], desc: ['微风将雾气吹向右上方', 'A breeze carries the haze up and to the right', '微風將霧氣吹向右上方'], color: '#dbedfc', accent: '#ffffff', light: ['#477c9c', '#ffffff'] },
  dawn: { name: ['晨光雾', 'Dawn mist', '晨光霧'], desc: ['晨光照亮升起的薄雾', 'Warm light brightens the rising mist', '晨光照亮升起的薄霧'], color: '#afd1ff', accent: '#ffd9a0', light: ['#526fab', '#db8a30'] },
  sketch: { name: ['素描', 'Sketch', '素描'], desc: ['抖动的铅笔细线配斜向排线', 'Fine pencil strokes with diagonal shading', '微微抖動的鉛筆細線搭配斜排線'], color: '#cfd8e8', accent: '#9fb6d8', light: ['#4a5568', '#7b8aa3'] },
  dust: { name: ['流沙', 'Sand', '流沙'], desc: ['松手后笔迹化成细沙，向外吹散', 'The trail scatters into fine sand on release', '鬆開按鍵後，筆跡化成細沙向外吹散'], color: '#e0a85a', accent: '#fff3d6', light: ['#b77a2e', '#d8a85a'] },
  vine: { name: ['藤蔓', 'Vine', '藤蔓'], desc: ['茎上长出叶片、卷须和小花', 'Leaves, tendrils, and flowers grow along the stem', '莖上長出葉片、卷鬚和小花'], color: '#6fd08c', accent: '#ff9ec7', light: ['#2f9e55', '#e0457a'] },
  firefly: { name: ['萤火', 'Fireflies', '螢火'], desc: ['明灭的萤火虫从笔迹上飞出', 'Flickering fireflies fly off the trail', '忽明忽滅的螢火蟲從筆跡飛出'], color: '#9be37a', accent: '#fffbe0', light: ['#4c9e2c', '#c8a21a'] },
  flame: { name: ['火焰', 'Flame', '火焰'], desc: ['笔迹燃起摇曳的火焰', 'Flickering flames follow the stroke', '筆跡燃起搖曳的火焰'], color: '#ff5a1f', accent: '#ffd36b', light: ['#e8481a', '#f2a33a'] },
  smoke: { name: ['轻烟', 'Smoke', '輕煙'], desc: ['一缕缕轻烟上浮散开', 'Wisps of smoke rise and disperse', '一縷縷輕煙上浮散開'], color: '#b8c0d0', accent: '#ffffff', light: ['#6b7488', '#9aa3b5'] },
  bubble: { name: ['气泡', 'Bubbles', '氣泡'], desc: ['气泡摇摆上浮，随后破裂', 'Bubbles wobble upward and pop', '氣泡搖晃著往上浮，然後破裂'], color: '#5ab8ff', accent: '#ffffff', light: ['#2a8ae0', '#7ab8f5'] },
  raindrop: { name: ['雨珠', 'Raindrop', '雨珠'], desc: ['笔尖带出水痕，松手后水珠下滑', 'Water beads slide down when you release', '筆尖帶出水痕，鬆開按鍵後水珠向下滑'], color: '#a8d7ff', accent: '#ffffff', light: ['#4e8cae', '#77a8c7'] },
  waterfilm: { name: ['水膜', 'Water Film', '水膜'], desc: ['水膜收缩为水珠，较大的水珠向下滑', 'The film beads into drops and the larger ones slide down', '水膜收縮成水珠，較大的水珠向下滑'], color: '#9de5e5', accent: '#ecffff', light: ['#438e9c', '#76aebb'] },
}

// 首屏从彗星开始演示，其余笔刷随绘制模块的目录顺序排列。
export const brushName = (id: BrushId) => HERO_BRUSH_INFO[id].name

export const HERO_BRUSHES = (['comet', ...BRUSH_IDS.filter((id) => id !== 'comet')] as const)
  .map((id) => ({ id, ...HERO_BRUSH_INFO[id] }))

export const SKINS: Skin[] = [...CLASSIC_SKINS, ...gallery.map((skin): Skin => {
  const base = CLASSIC_SKINS[skin.tone === 'dark' ? 3 : 0]
  const id = skin.trail.brush
  const brush = isBrush(id) ? id : (id && RETIRED_BRUSHES[id]) || 'solid'
  const translated = galleryTranslations[skin.id]
  const englishName = translated?.englishName ?? skin.id
    .split('-')
    .map((word) => word === 'y2k' ? 'Y2K' : word[0].toUpperCase() + word.slice(1))
    .join(' ')
  return {
    id: skin.id,
    name: [skin.name, englishName, translated?.traditionalName ?? skin.name],
    desc: [skin.desc, translated?.englishDesc ?? skin.desc, translated?.traditionalDesc ?? skin.desc],
    t: { ...base.t, ...skin.t },
    c: { ...base.c, ...skin.c },
    trail: { color: skin.t.accent, ...skin.trail, brush },
    hint: { ...base.hint, ...skin.hint },
  }
})]

/* ---------------- 演示手势：归一化坐标（0..1） ---------------- */
export interface Gesture {
  key: string
  name: HomeText
  kind: 'key' | 'url' | 'app' | 'ai' | 'tool'
  act: HomeText
  pts: [number, number][]
}

const circle = (n = 28): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = -Math.PI / 2 - (i / n) * Math.PI * 2 * 0.96
    return [0.5 + 0.38 * Math.cos(a), 0.5 + 0.38 * Math.sin(a)]
  })
const wave = (n = 30): [number, number][] => Array.from({ length: n + 1 }, (_, i) => [0.08 + 0.84 * (i / n), 0.5 - 0.26 * Math.sin((i / n) * Math.PI * 2)])

export const GESTURES: Gesture[] = [
  { key: '↓→', name: ['关闭标签页', 'Close tab', '關閉分頁'], kind: 'key', act: ['Ctrl+W', 'Ctrl+W', 'Ctrl+W'], pts: [[0.22, 0.12], [0.22, 0.82], [0.88, 0.82]] },
  { key: '→↓', name: ['AI 翻译', 'AI Translate', 'AI 翻譯'], kind: 'ai', act: ['AI', 'AI', 'AI'], pts: [[0.12, 0.22], [0.8, 0.22], [0.8, 0.88]] },
  { key: '○', name: ['区域截图', 'Region capture', '區域擷取'], kind: 'tool', act: ['截图', 'Capture', '擷取'], pts: circle() },
  { key: '↑↓', name: ['选中就搜', 'Search selection', '搜尋選取文字'], kind: 'url', act: ['网址', 'URL', '網址'], pts: [[0.42, 0.85], [0.46, 0.12], [0.58, 0.88]] },
  { key: '✓', name: ['打开 VS Code', 'Open VS Code', '開啟 VS Code'], kind: 'app', act: ['程序', 'App', '程式'], pts: [[0.12, 0.5], [0.38, 0.8], [0.9, 0.14]] },
  { key: '∿', name: ['贴到屏幕上', 'Pin to screen', '釘選到螢幕'], kind: 'tool', act: ['贴图', 'Pin', '釘選'], pts: wave() },
  { key: 'Z', name: ['撤销', 'Undo', '復原'], kind: 'key', act: ['Ctrl+Z', 'Ctrl+Z', 'Ctrl+Z'], pts: [[0.14, 0.18], [0.86, 0.18], [0.14, 0.82], [0.86, 0.82]] },
  { key: '<', name: ['后退', 'Back', '返回'], kind: 'key', act: ['Alt+←', 'Alt+←', 'Alt+←'], pts: [[0.82, 0.12], [0.2, 0.5], [0.82, 0.88]] },
]
export const gesture = (key: string) => GESTURES.find((g) => g.key === key)!

/* ---------------- 功能文案：内容对照 guide/ 下的文档 ---------------- */
export type FeatureId = 'gesture' | 'edge' | 'ai' | 'screenshot' | 'search' | 'record'

export interface Feature {
  id: FeatureId
  no: string
  kind: Gesture['kind']
  title: HomeText
  sub: HomeText
  /** 可含 <code>，由组件用 v-html 渲染，内容只来自这里 */
  body: HomeText
  points: HomeText[]
  eg: HomeText
  link: string
}

export const FEATURES: Feature[] = [
  {
id: 'gesture', no: '01', kind: 'key',
    title: ['鼠标手势', 'Mouse gestures', '滑鼠手勢'],
    sub: ['按住右键，画一笔', 'Hold right-click and draw', '按住右鍵畫一筆'],
    body: [
      '按住右键（也可以是中键或侧键）画一段轨迹，松手就执行。识别的是你画的形状，画歪一点也没关系。',
      'Hold the right mouse button (or a middle or side button) and draw. Release to run the action. A slightly uneven stroke still matches if the shape is right.',
      '按住滑鼠右鍵（也可以是中鍵或側鍵）畫出軌跡，鬆開按鍵就會執行。程式辨識的是形狀，畫得稍微歪一點也沒關係。',
    ],
    points: [
      ['轻点右键照常弹出菜单，原有功能不受影响', 'A quick right-click still opens the context menu.', '輕按右鍵照常開啟選單。'],
      ['每个程序可以有专属的一套，同一笔在不同程序里做不同的事', 'Assign different actions to the same gesture in different apps.', '各程式可以有專屬設定，同一個手勢在不同程式裡能執行不同動作。'],
      ['「画到即执行」：画到一半就触发，不必等松手', 'Run a gesture as soon as it matches, even before you release the button.', '辨識到手勢就能立即執行，不必等到放開按鍵。'],
    ],
    eg: ['右键 ↓→　→　Ctrl+W 关闭标签页', 'Right-click ↓→ → Ctrl+W closes the tab', '右鍵 ↓→ → Ctrl+W 關閉分頁'],
    link: '/guide/triggers/gesture.html',
  },
  {
id: 'edge', no: '02', kind: 'key',
    title: ['边角与滚轮', 'Edges and wheel', '邊角與滾輪'],
    sub: ['不用画，也能触发', 'Trigger actions without drawing', '不用畫，也能觸發'],
    body: [
      '鼠标顶到屏幕边角，滚一下、点一下或停一会儿就执行；也可以按住右键滚滚轮。',
      'Move the pointer to a screen edge or corner, then scroll, click, or pause to trigger an action. You can also hold right-click and scroll.',
      '將滑鼠移到螢幕邊角，再捲動滾輪、點一下或停留片刻，就能執行動作。你也可以按住右鍵捲動滾輪。',
    ],
    points: [
      ['4 条边加 4 个角，多显示器各自判断', 'Four edges and four corners work separately on each monitor.', '四條邊與四個角會按各螢幕分別判斷。'],
      ['滚轮记录方向：↑、↓、↑↓ 各是一个手势', 'Scroll direction matters: ↑, ↓, and ↑↓ are distinct gestures.', '滾輪會記錄方向：↑、↓、↑↓ 是不同的手勢。'],
      ['轨迹和滚轮还能组合成一笔', 'Combine a drawn stroke with scrolling in a single gesture.', '可以將軌跡與滾輪捲動組合成一個手勢。'],
    ],
    eg: ['左边 · 滚轮　→　切换标签页', 'Left edge + scroll → switch tabs', '左側邊緣 · 滾輪 → 切換分頁'],
    link: '/guide/triggers/edge.html',
  },
  {
id: 'ai', no: '03', kind: 'ai',
    title: ['AI 处理选中文字', 'AI for selected text', '用 AI 處理選取文字'],
    sub: ['选中，画一笔，交给 AI', 'Select text and draw a gesture', '選取文字，畫一筆交給 AI'],
    body: [
      '在任意程序里选中文字画个手势，交给 AI 翻译、润色或改写。结果显示在选区旁的卡片里，也可以直接替换原文。',
      'Select text in any app, then draw a gesture to translate, polish, or rewrite it with AI. The result appears beside the selection and can replace the original.',
      '在任意程式中選取文字並畫手勢，讓 AI 翻譯、潤色或改寫。結果會顯示在選取範圍旁的卡片裡，也能直接取代原文。',
    ],
    points: [
      ['内置翻译、润色等常用动作，也能写自己的 Prompt', 'Use built-in actions like translation and polishing, or write your own prompt.', '內建翻譯、潤色等常用動作，也能自行撰寫提示詞。'],
      ['支持任何 OpenAI 兼容接口，本地模型也可以', 'Works with OpenAI-compatible endpoints, including local models.', '支援 OpenAI 相容端點，也能使用本機模型。'],
      ['AI 给出多个版本时，点一下就粘贴回原窗口', 'If AI offers several versions, click one to paste into the original window.', 'AI 提供多個版本時，點選其中一個就能貼回原視窗。'],
    ],
    eg: ['右键 →↓　→　AI 翻译', 'Right-click →↓ → AI Translate', '右鍵 →↓ → AI 翻譯'],
    link: '/guide/ai/',
  },
  {
id: 'screenshot', no: '04', kind: 'tool',
    title: ['截图与贴图', 'Capture and pin', '擷取畫面與釘選'],
    sub: ['框一下，贴在最上层', 'Capture a region and keep it on top', '框選區域，釘選到最上層'],
    body: [
      '拖选或单击吸附窗口、按钮等界面元素，标注后复制、保存，或者贴成浮在所有窗口上方的贴图。',
      'Drag to select a region or click to snap to a window, button, or another UI element. Annotate it, then copy, save, or pin it above other windows.',
      '拖曳選取區域，或點一下貼齊視窗、按鈕等介面元素。加上標註後，可以複製、儲存，或釘選在其他視窗上方。',
    ],
    points: [
      ['触发瞬间冻结画面，约 0.12 秒弹出选区', 'The screen freezes immediately and the selection appears in about 0.12 seconds.', '觸發時畫面立即凍結，約 0.12 秒後就會顯示選取工具。'],
      ['贴图可以缩放、折叠，对照着看资料很方便', 'Resize or collapse pinned images while you refer to them.', '釘選圖片可以縮放或收合，方便對照資料。'],
      ['剪贴板里的文字也能排版成贴图', 'Format text from the clipboard as a pinned image.', '也能把剪貼簿中的文字排版成釘選圖片。'],
    ],
    eg: ['右键 ○　→　区域截图，Ctrl+T 贴到屏幕', 'Right-click ○ → capture, Ctrl+T to pin', '右鍵 ○ → 擷取畫面，再按 Ctrl+T 釘選'],
    link: '/guide/actions/screenshot.html',
  },
  {
id: 'search', no: '05', kind: 'url',
    title: ['选中就搜', 'Search selected text', '搜尋選取文字'],
    sub: ['一笔打开搜索结果', 'Open search results with a gesture', '畫一筆開啟搜尋結果'],
    body: [
      '网址里写上 <code>{selection}</code>，选中的文字会被自动带进去，用默认浏览器打开。',
      'Add <code>{selection}</code> to a URL. NextGestures substitutes the selected text and opens the URL in your default browser.',
      '在網址中加入 <code>{selection}</code>。NextGestures 會自動帶入選取的文字，並用預設瀏覽器開啟網址。',
    ],
    points: [
      ['自动网址编码，中文、空格、& 都能直接搜', 'Automatic URL encoding handles Chinese characters, spaces, and ampersands.', '自動進行網址編碼，中文、空格與 & 都能直接搜尋。'],
      ['取词后剪贴板原样还原', 'Your clipboard is restored after reading the selection.', '讀取選取文字後，剪貼簿會恢復原狀。'],
      ['Google、百度、Bing 或任意站内搜索，随你配', 'Use Google, Baidu, Bing, or any site’s search.', '可以使用 Google、百度、Bing 或任意網站的站內搜尋。'],
    ],
    eg: ['右键 ↑↓　→　google.com/search?q={selection}', 'Right-click ↑↓ → google.com/search?q={selection}', '右鍵 ↑↓ → google.com/search?q={selection}'],
    link: '/guide/actions/open-url.html',
  },
  {
id: 'record', no: '06', kind: 'tool',
    title: ['区域录屏', 'Region recording', '區域錄影'],
    sub: ['框一下，录成 GIF', 'Record a selection as a GIF', '框選區域，錄製成 GIF'],
    body: [
      '框选后录成 MP4 或 GIF。可选择是否录入鼠标指针，Windows 还可显示按键、为 MP4 录入系统声音。',
      'Record a region as MP4 or GIF, with or without the cursor. Windows can also show keystrokes and capture system audio in MP4.',
      '框選後錄成 MP4 或 GIF。可選擇是否錄入滑鼠游標，Windows 還能顯示按鍵、為 MP4 錄入系統聲音。',
    ],
    points: [
      ['720p、1080p 或原始分辨率，15 到 120 FPS', 'Choose 720p, 1080p, or the original resolution and 15 to 120 FPS.', '可選擇 720p、1080p 或原始解析度，並設定 15 至 120 FPS。'],
      ['单击吸附窗口，直接录一个窗口', 'Click to snap to a single window before recording.', '點一下即可貼齊視窗，直接錄製單一視窗。'],
      ['录制中边框变红，一眼看清录到哪', 'A red border shows exactly what is being recorded.', '錄製時邊框會變紅，讓你辨識錄製的範圍。'],
    ],
    eg: ['F4　→　区域录屏', 'F4 → region recording', 'F4 → 區域錄影'],
    link: '/guide/actions/record.html',
  },
]

export const MORE_LINKS = [
  { text: ['快捷键触发', 'Keyboard shortcut triggers', '快捷鍵觸發'] as HomeText, link: '/guide/triggers/hotkey.html' },
  { text: ['Lua 脚本', 'Lua scripts', 'Lua 腳本'] as HomeText, link: '/guide/actions/lua.html' },
  { text: ['启动程序与窗口控制', 'Launch apps and control windows', '啟動程式與視窗控制'] as HomeText, link: '/guide/actions/launch-app.html' },
  { text: ['按键序列', 'Key sequence', '按鍵序列'] as HomeText, link: '/guide/actions/key-sequence.html' },
  { text: ['HTTP 请求', 'HTTP request', 'HTTP 請求'] as HomeText, link: '/guide/actions/http-request.html' },
  { text: ['自定义 AI 动作', 'Custom AI actions', '自訂 AI 動作'] as HomeText, link: '/guide/ai/custom.html' },
  { text: ['交给程序自带手势', 'Use native app gestures', '使用程式內建手勢'] as HomeText, link: '/guide/profiles/passthrough.html' },
  { text: ['导入与导出配置', 'Import and export profiles', '匯入與匯出設定'] as HomeText, link: '/guide/profiles/import-export.html' },
]
