// 功能演示场景：先用真实笔刷画一笔手势，再演示执行结果。
// 场景画面是固定的 HTML 片段（没有外部输入），样式在 home.css 的 .scn 下。
// 离开视口或被暂停时停在原处，回来接着播；destroy 之后脚本在下一次等待时退出。
import { gesture, type FeatureId, type HomeTranslate, type TrailSpec } from './data'
import { TrailStage, showHint } from './trail'

interface SceneCopy {
  t: HomeTranslate
  docUrl: string
}

interface Ctx extends SceneCopy {
  $: (s: string) => HTMLElement
  $$: (s: string) => HTMLElement[]
  wait: (ms: number) => Promise<void>
  draw: (key: string, box: { x: number; y: number; w: number; h: number }) => Promise<void>
  hint: (key: string, name: string) => void
  mouse: (on: boolean) => void
}

interface SceneDef {
  trail: TrailSpec | null
  /** 浅色页面上的轨迹配色（白色高光在浅底上看不见） */
  light?: Partial<TrailSpec>
  html: (copy: SceneCopy) => string
  run: (c: Ctx) => Promise<void>
}

/* ---------------- 共用小部件 ---------------- */
const FAV = ['#6f9bff', '#f472b6', '#fb923c', '#3ccf74', '#a78bfa']
const tabs = (names: string[], on: number) =>
  `<div class="bw-tabs">${names.map((n, i) => `<span class="bw-tab${i === on ? ' on' : ''}"><i style="--f:${FAV[i % 5]}"></i>${n}</span>`).join('')}<span class="bw-plus">+</span></div>`
const sk = (...w: number[]) => w.map((x) => `<div class="sk" style="width:${x}%"></div>`).join('')
const PAGES = [
  `<div class="pg-h"><i></i>${sk(30)}</div>${sk(92, 84, 60)}<div class="pg-row"><div class="blk"></div><div class="blk"></div><div class="blk"></div></div>`,
  `${sk(46)}<div class="pg-gap"></div>${sk(96, 90, 94, 70)}<div class="pg-gap"></div>${sk(88, 62)}`,
  `<div class="vid"><b></b></div>${sk(70, 40)}`,
  [0, 1, 2, 3].map(() => `<div class="mail"><i></i><div>${sk(40, 85)}</div></div>`).join(''),
]
const URLS = ['github.com/DoerrDev/NextGestures', '', 'youtube.com/watch?v=…', 'mail.google.com']
const browserTabs = (t: HomeTranslate) => ['GitHub', t('使用文档', 'Guide', '使用指南'), t('视频', 'Video', '影片'), t('邮件', 'Mail', '郵件')]
const win = (title: string, body: string, cls = '') =>
  `<div class="win ${cls}"><div class="win-bar"><span>${title}</span><em><i></i><i></i><i></i></em></div><div class="win-body">${body}</div></div>`
const CURSOR = '<svg class="mcur" viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.6L10 19z"/></svg>'
const chart = () => `<div class="chart">${[46, 70, 38, 88, 60, 76, 52].map((h) => `<i style="height:${h}%"></i>`).join('')}</div>`

/* ---------------- 六个场景 ---------------- */
const SCENES: Record<FeatureId, SceneDef> = {
  gesture: {
    trail: { brush: 'comet', color: '#6f9bff', accent: '#ffffff', width: 5 },
    light: { color: '#2f6fec', accent: '#7aa5ff' },
    html: ({ t }) => `<div class="bw">${tabs(browserTabs(t), 2)}<div class="bw-url"><span>${URLS[2]}</span></div><div class="bw-page">${PAGES[2]}</div></div>`,
    async run(c) {
      const { t } = c
      await c.wait(700)
      c.mouse(true)
      await c.draw('↓→', { x: 0.3, y: 0.3, w: 0.38, h: 0.5 })
      c.mouse(false)
      c.hint('↓→', t('关闭标签页', 'Close tab', '關閉分頁'))
      const tabElements = c.$$('.bw-tab')
      tabElements[2].classList.add('closing')
      tabElements[3].classList.add('on')
      c.$('.bw-url span').textContent = URLS[3]
      c.$('.bw-page').innerHTML = PAGES[3]
      await c.wait(2600)
    },
  },
  edge: {
    trail: null,
    html: ({ t }) =>
      `<div class="bw">${tabs(browserTabs(t), 0)}<div class="bw-url"><span>${URLS[0]}</span></div><div class="bw-page">${PAGES[0]}</div></div>
       <div class="edge"></div>${CURSOR}<div class="wheel"><svg viewBox="0 0 24 36"><rect x="2" y="2" width="20" height="32" rx="10"/><rect class="w" x="10" y="8" width="4" height="8" rx="2"/></svg><b>↓</b></div>`,
    async run(c) {
      const { t } = c
      const cur = c.$('.mcur')
      await c.wait(700)
      Object.assign(cur.style, { left: '0.4%', top: '46%' })
      await c.wait(1000)
      c.$('.edge').classList.add('on')
      c.$('.wheel').classList.add('on')
      await c.wait(500)
      const tabElements = c.$$('.bw-tab')
      for (let i = 1; i <= 3; i++) {
        const w = c.$('.wheel')
        w.classList.remove('tick')
        void w.offsetWidth
        w.classList.add('tick')
        tabElements.forEach((x, k) => x.classList.toggle('on', k === i))
        c.$('.bw-page').innerHTML = PAGES[i]
        c.$('.bw-url span').textContent = i === 1 ? c.docUrl : URLS[i]
        if (i === 1) c.hint(t('左边 · 滚轮', 'Left edge · Scroll', '左側邊緣 · 滾輪'), t('切换标签页', 'Switch tabs', '切換分頁'))
        await c.wait(750)
      }
      await c.wait(1000)
      c.$('.edge').classList.remove('on')
      c.$('.wheel').classList.remove('on')
      Object.assign(cur.style, { left: '58%', top: '58%' })
      await c.wait(900)
    },
  },
  ai: {
    trail: { brush: 'tube', color: '#ff4fd8', accent: '#ffffff', width: 5 },
    light: { color: '#d62fb0', accent: '#ff8be6' },
    html: ({ t }) =>
      win(t('消息', 'Messages', '訊息'), `<div class="msg"><i></i><div><p class="en"><mark class="sel">${t('Where is the nearest subway station?', 'Où est la station de métro la plus proche ?', 'Where is the nearest metro station?')}</mark></p>${sk(60)}</div></div>${sk(50, 34)}`) +
      `<div class="card"><div class="card-h"><i class="dot"></i>${t('AI 翻译', 'AI Translate', 'AI 翻譯')}<span class="done">· ${t('点击复制', 'Click to copy', '點按即可複製')}</span></div><div class="skel">${sk(80, 52)}</div><p class="out"></p></div>`,
    async run(c) {
      const { t } = c
      await c.wait(500)
      c.$('.sel').classList.add('on')
      await c.wait(900)
      c.mouse(true)
      await c.draw('→↓', { x: 0.6, y: 0.12, w: 0.28, h: 0.36 })
      c.mouse(false)
      c.hint('→↓', t('AI 翻译', 'AI Translate', 'AI 翻譯'))
      c.$('.card').classList.add('on')
      await c.wait(900)
      c.$('.skel').remove()
      const out = c.$('.out')
      for (const ch of t('最近的地铁站在哪里？', 'Where’s the nearest subway station?', '最近的捷運站在哪裡？')) {
        out.textContent += ch
        await c.wait(70)
      }
      c.$('.card').classList.add('ok')
      await c.wait(2400)
    },
  },
  screenshot: {
    trail: { brush: 'fiber', color: '#fb923c', accent: '#ffe0a0', width: 5 },
    light: { color: '#e8711a', accent: '#f4b400' },
    html: ({ t }) =>
      win(t('销售报表.xlsx', 'Sales.xlsx', '銷售報表.xlsx'), `${sk(30)}${chart()}${sk(80, 66)}`, 'wide') +
      `<div class="snap"><div class="ann"></div></div>
       <div class="tb"><i>▭</i><i>↗</i><i>T</i><span></span><i class="pin-btn">${t('贴图', 'Pin', '釘選')}</i><i>${t('复制', 'Copy', '複製')}</i><i>${t('保存', 'Save', '儲存')}</i></div>
       <div class="pin">${chart()}<div class="ann"></div></div>`,
    async run(c) {
      const { t } = c
      await c.wait(600)
      c.mouse(true)
      await c.draw('○', { x: 0.62, y: 0.16, w: 0.3, h: 0.48 })
      c.mouse(false)
      c.hint('○', t('区域截图', 'Region capture', '區域擷取'))
      c.$('.snap').classList.add('on')
      await c.wait(900)
      c.$('.snap .ann').classList.add('on')
      await c.wait(500)
      c.$('.tb').classList.add('on')
      await c.wait(800)
      c.$('.pin-btn').classList.add('hot')
      await c.wait(450)
      c.$('.snap').classList.add('off')
      c.$('.tb').classList.remove('on')
      c.$('.pin').classList.add('on')
      await c.wait(2600)
    },
  },
  search: {
    trail: { brush: 'lightning', color: '#2cc4dc', accent: '#ffffff', width: 5 },
    light: { color: '#0e9ab3', accent: '#5b8ff9' },
    html: ({ t }) =>
      win(t('笔记', 'Notes', '筆記'), `<p class="zh">${t('最近在用 ', 'Lately I’ve been using ', '最近在用 ')}<mark class="sel">NextGestures</mark>${t('，手势真顺手。', ' for mouse gestures.', '，用手勢操作很順手。')}</p>${sk(92, 70, 84, 40)}`) +
      `<div class="bw pop">${tabs([t('笔记', 'Notes', '筆記'), t('NextGestures - 搜索', 'NextGestures · Search', 'NextGestures · 搜尋')], 1)}<div class="bw-url"><span class="typed"></span><b class="caret"></b></div>
        <div class="bw-page res">${[0, 1, 2].map(() => `<div class="r"><div class="sk t" style="width:46%"></div>${sk(90, 64)}</div>`).join('')}</div></div>`,
    async run(c) {
      const { t } = c
      await c.wait(500)
      c.$('.sel').classList.add('on')
      await c.wait(900)
      c.mouse(true)
      await c.draw('↑↓', { x: 0.68, y: 0.12, w: 0.2, h: 0.56 })
      c.mouse(false)
      c.hint('↑↓', t('选中就搜', 'Search selection', '搜尋選取文字'))
      c.$('.pop').classList.add('on')
      await c.wait(500)
      const typed = c.$('.typed')
      for (const ch of 'google.com/search?q=NextGestures') {
        typed.textContent += ch
        await c.wait(28)
      }
      for (const r of c.$$('.r')) {
        r.classList.add('on')
        await c.wait(260)
      }
      await c.wait(2400)
    },
  },
  record: {
    trail: null,
    html: ({ t }) =>
      win(t('动画预览', 'Animation preview', '動畫預覽'), `<div class="anim"><i></i><i></i><i></i></div>${sk(60, 40)}`, 'wide') +
      `<div class="key">F4</div><div class="rec"><span class="rec-size">640 × 360</span></div>
       <div class="rbar"><i class="dot"></i><span class="time">00:00</span><span class="q">${t('原始', 'Original', '原始')} · 30 FPS</span><b>${t('停止录制', 'Stop', '停止錄製')}</b></div>
       <div class="toast"><i>✓</i>${t('录屏已保存', 'Recording saved', '錄影已儲存')}<span>demo.gif · 1.2 MB</span></div>`,
    async run(c) {
      const { t } = c
      await c.wait(700)
      c.$('.key').classList.add('down')
      c.hint('F4', t('区域录屏', 'Region recording', '區域錄影'))
      await c.wait(250)
      c.$('.key').classList.remove('down')
      await c.wait(300)
      c.$('.rec').classList.add('on')
      await c.wait(900)
      c.$('.rbar').classList.add('on')
      await c.wait(500)
      c.$('.rec').classList.add('live')
      c.$('.rbar').classList.add('live')
      for (let s = 1; s <= 4; s++) {
        await c.wait(550)
        c.$('.time').textContent = `00:0${s}`
      }
      c.$('.rbar b').classList.add('hot')
      await c.wait(400)
      c.$('.rec').classList.remove('on', 'live')
      c.$('.rbar').classList.remove('on')
      c.$('.toast').classList.add('on')
      await c.wait(2400)
    },
  },
}

const mouse = (t: HomeTranslate) => `<div class="scn-mouse" aria-hidden="true"><i class="l"></i><i class="r"></i><b>${t('右键', 'Right-click', '右鍵')}</b></div>`
const ABORT = Symbol('abort')

export interface SceneHandle {
  pause(): void
  /** 跟随页面深浅色换轨迹配色 */
  setDark(dark: boolean): void
  /** 从头播放（切换到这个场景时用） */
  restart(): void
  destroy(): void
}

export function mountScene(host: HTMLElement, id: FeatureId, opt: { t: HomeTranslate; localPath: (path: string) => string; paused?: boolean; dark?: boolean }): SceneHandle {
  const S = SCENES[id]
  const copy: SceneCopy = { t: opt.t, docUrl: `doerrdev.github.io${opt.localPath('/guide/')}` }
  // 场景挂在自己建的子元素上：宿主的 class 归 Vue 管，Vue 更新 :class 时会整个覆盖掉脚本加的 class
  const el = document.createElement('div')
  el.className = 'scn'
  el.innerHTML = `<div class="scn-desk"></div><canvas class="scn-cv"></canvas>${S.trail ? mouse(copy.t) : ''}`
  host.replaceChildren(el)
  const desk = el.querySelector<HTMLElement>('.scn-desk')!
  const trailFor = (dark: boolean) => (S.trail && (dark ? S.trail : { ...S.trail, ...S.light }))!
  const stage = S.trail ? new TrailStage(el.querySelector('canvas')!, { autoplay: false, trail: trailFor(opt.dark ?? true), speed: 0.32 }) : null
  let visible = false
  let paused = !!opt.paused
  let gen = 0
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.25 })
  io.observe(el)
  const live = () => visible && !paused && !document.hidden

  // 每轮循环一个代号：restart / destroy 之后，旧脚本在下一次 wait / draw 时抛出 ABORT 退出
  const ctx = (my: number): Ctx => {
    const alive = () => {
      if (my !== gen) throw ABORT
    }
    const wait = async (ms: number) => {
      let left = ms
      while (left > 0) {
        const t = performance.now()
        await new Promise((r) => setTimeout(r, Math.min(left, 80)))
        alive()
        if (live()) left -= performance.now() - t
      }
    }
    return {
      ...copy,
      $: (s) => desk.querySelector<HTMLElement>(s)!,
      $$: (s) => [...desk.querySelectorAll<HTMLElement>(s)],
      wait,
      draw: async (k, box) => {
        await stage!.drawGesture(gesture(k), box)
        alive()
      },
      hint: (key, name) => showHint(el, key, name),
      mouse: (on) => el.classList.toggle('rmb', on),
    }
  }

  async function loop() {
    const my = ++gen
    const c = ctx(my)
    try {
      for (;;) {
        el.classList.remove('rmb')
        desk.innerHTML = S.html(copy)
        el.querySelectorAll('.ng-hint').forEach((h) => h.remove())
        await c.wait(250)
        await S.run(c)
        desk.classList.add('fade')
        await c.wait(350)
        desk.classList.remove('fade')
      }
    } catch (e) {
      if (e !== ABORT) throw e
      desk.classList.remove('fade')
    }
  }
  loop()

  return {
    pause: () => (paused = true),
    setDark: (dark) => stage?.setTrail(trailFor(dark)),
    restart() {
      paused = false
      loop()
    },
    destroy() {
      gen++
      io.disconnect()
      stage?.destroy()
    },
  }
}
