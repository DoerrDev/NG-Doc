// 手势轨迹舞台：一块 canvas，自动演示手势，也可以按住鼠标自己画。
// 只能在浏览器里创建（组件的 onMounted 里），模块本身不碰 window，SSR 安全。
import { BRUSH_DEFAULTS, StrokeStack, drawStroke, type BrushStyle, type Stroke } from './brushes'
import { GESTURES, type Gesture, type TrailSpec } from './data'

export const prefersReduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** Chaikin 圆角 + 少量抖动，看起来像手画的；点数多的曲线原样返回 */
export function humanize(pts: [number, number][], seed = 1): [number, number][] {
  let p = pts.map((q) => [q[0], q[1]] as [number, number])
  if (p.length > 4) return p
  for (let k = 0; k < 2; k++) {
    const out: [number, number][] = [p[0]]
    for (let i = 0; i < p.length - 1; i++) {
      const [a, b] = [p[i], p[i + 1]]
      out.push([a[0] * 0.8 + b[0] * 0.2, a[1] * 0.8 + b[1] * 0.2], [a[0] * 0.2 + b[0] * 0.8, a[1] * 0.2 + b[1] * 0.8])
    }
    out.push(p[p.length - 1])
    p = out
  }
  let r = seed
  const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647 - 0.5) * 0.02
  return p.map(([x, y]) => [x + rnd(), y + rnd()])
}

interface Box { x: number; y: number; w: number; h: number }
interface Timed { x: number; y: number; dt: number }
interface Timing { min: number; max: number; cornerSlowdown: number }

/** 取前后约 18px 的方向，让急转弯前后都有一小段减速。 */
function turnAt(points: number[][], i: number) {
  const a = points[Math.max(0, i - 6)]
  const p = points[i]
  const b = points[Math.min(points.length - 1, i + 6)]
  const ax = p[0] - a[0], ay = p[1] - a[1]
  const bx = b[0] - p[0], by = b[1] - p[1]
  const length = Math.hypot(ax, ay) * Math.hypot(bx, by)
  return length ? Math.max(0, 1 - (ax * bx + ay * by) / length) : 0
}

/** 把归一化路径放进像素方框，按「起笔慢、行笔快、收笔慢」给每个点排时间。speed 的单位是 px/ms。 */
function layout(norm: [number, number][], box: Box, speed: number, timing: Timing): Timed[] {
  const raw = norm.map(([x, y]) => [box.x + x * box.w, box.y + y * box.h])
  const dense: number[][] = []
  for (let i = 0; i < raw.length - 1; i++) {
    const [a, b] = [raw[i], raw[i + 1]]
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3))
    for (let k = 0; k < n; k++) dense.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n])
  }
  dense.push(raw[raw.length - 1])
  let len = 0
  const acc = [0]
  for (let i = 1; i < dense.length; i++) {
    const distance = Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1])
    const turn = timing.cornerSlowdown ? turnAt(dense, i - 1) : 0
    len += distance * (1 + turn * timing.cornerSlowdown)
    acc.push(len)
  }
  const dur = Math.max(timing.min, Math.min(timing.max, len / speed))
  return dense.map(([x, y], i) => {
    if (i === 0 || !len) return { x, y, dt: 0 }
    if (i === dense.length - 1) return { x, y, dt: dur }
    const s = acc[i] / len
    // 二分反解缓动曲线，确保时间戳随路径单调递增。
    let lo = 0, hi = 1
    for (let k = 0; k < 16; k++) {
      const mid = (lo + hi) / 2
      if (mid * mid * (3 - 2 * mid) < s) lo = mid
      else hi = mid
    }
    return { x, y, dt: (lo + hi) / 2 * dur }
  })
}

type Style = BrushStyle & { glow?: string; glowBlur: number }
type Live = Stroke & { style: Style }

export interface StageOptions {
  trail: TrailSpec
  autoplay?: boolean
  interactive?: boolean
  /** 两笔之间至少空多久（毫秒），另外还会等上一笔淡出一部分 */
  gap?: number
  /** 自动演示的手势方框占短边的比例 */
  size?: number
  speed?: number
  timing?: Timing
  startIndex?: number
  gestures?: Gesture[]
  onHit?: (g: Gesture, stage: TrailStage) => void
}

export class TrailStage {
  readonly cv: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private opt: Required<Omit<StageOptions, 'onHit' | 'trail' | 'startIndex'>> & Pick<StageOptions, 'onHit'>
  style: Style
  stack = new StrokeStack<Live>(2)
  w = 0
  h = 0
  private queue: { g: Gesture; pts: Timed[]; i: number; start: number; stroke: Live; cb?: (g: Gesture) => void } | null = null
  private drawing: Live | null = null
  private idleSince: number
  private userUntil = 0
  private gi: number
  private visible = true
  private raf = 0
  private dead = false
  private reduced = prefersReduced()
  private ro: ResizeObserver
  private io: IntersectionObserver
  private off: (() => void)[] = []

  constructor(canvas: HTMLCanvasElement, opt: StageOptions) {
    this.cv = canvas
    this.ctx = canvas.getContext('2d')!
    this.opt = { autoplay: true, interactive: false, gap: 1100, size: 0.6, speed: 0.42, timing: { min: 700, max: 1800, cornerSlowdown: 0 }, gestures: GESTURES, ...opt }
    this.style = this.toStyle(opt.trail)
    this.gi = opt.startIndex ?? 0
    this.idleSince = performance.now() - this.opt.gap + 400
    this.resize()
    this.ro = new ResizeObserver(() => this.resize())
    this.ro.observe(canvas)
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting
      if (this.visible) this.kick()
    })
    this.io.observe(canvas)
    if (this.opt.interactive) this.bindPointer()
    this.kick()
  }

  toStyle(t: TrailSpec): Style {
    const d = BRUSH_DEFAULTS[t.brush]
    return { brush: t.brush, color: t.color, accent: t.accent ?? d.accent, width: t.width ?? 4, lifetime: t.lifetime ?? d.lifetime, glow: t.glow, glowBlur: t.glowBlur ?? 0 }
  }

  /** 换笔刷：只影响下一笔，正在淡出的笔画保持原样 */
  setTrail(t: TrailSpec) {
    this.style = this.toStyle(t)
  }

  destroy() {
    this.dead = true
    cancelAnimationFrame(this.raf)
    this.ro.disconnect()
    this.io.disconnect()
    this.off.forEach((f) => f())
  }

  private resize() {
    const r = this.cv.getBoundingClientRect()
    const d = Math.min(2, devicePixelRatio || 1)
    this.w = r.width
    this.h = r.height
    this.cv.width = Math.max(1, Math.round(r.width * d))
    this.cv.height = Math.max(1, Math.round(r.height * d))
    this.ctx.setTransform(d, 0, 0, d, 0, 0)
  }

  private kick() {
    if (!this.raf && !this.dead) this.raf = requestAnimationFrame((n) => this.frame(n))
  }

  private start(g: Gesture, box: Box, cb?: (g: Gesture) => void) {
    const pts = layout(humanize(g.pts, this.gi * 7 + 3), box, this.opt.speed, this.opt.timing)
    const now = performance.now()
    const stroke: Live = { points: [], down: true, end: 0, style: this.style }
    this.stack.begin(stroke, now, this.reduced)
    this.queue = { g, pts, i: 0, start: now, stroke, cb }
    this.kick()
  }

  private playNext() {
    const list = this.opt.gestures
    const g = list[this.gi++ % list.length]
    const s = Math.min(this.w, this.h) * this.opt.size
    const cx = this.w / 2 + (Math.random() - 0.5) * Math.max(0, this.w - s) * 0.6
    const cy = this.h / 2 + (Math.random() - 0.5) * Math.max(0, this.h - s) * 0.4
    this.start(g, { x: cx - s / 2, y: cy - s / 2, w: s, h: s })
  }

  /** 脚本用：在归一化方框（左上角 + 宽高，0..1）里画指定手势，画完 resolve */
  drawGesture(g: Gesture, nb: Box): Promise<Gesture> {
    this.gi++
    return new Promise((res) => this.start(g, { x: nb.x * this.w, y: nb.y * this.h, w: nb.w * this.w, h: nb.h * this.h }, res))
  }

  /** 最近一笔的终点，用于把命中提示放在笔尖附近 */
  lastPoint() {
    const s = this.stack.fading[this.stack.fading.length - 1]
    return s && s.points[s.points.length - 1]
  }

  private frame(now: number) {
    this.raf = 0
    if (!this.visible || this.dead) return
    const q = this.queue
    if (q) {
      while (q.i < q.pts.length && q.start + q.pts[q.i].dt <= now) {
        const p = q.pts[q.i++]
        q.stroke.points.push({ x: p.x, y: p.y, t: q.start + p.dt })
      }
      if (q.i >= q.pts.length) {
        this.stack.end(now, this.reduced)
        this.queue = null
        this.idleSince = now
        if (q.cb) q.cb(q.g)
        else this.opt.onHit?.(q.g, this)
      }
    } else if (this.opt.autoplay && !this.drawing && now > this.userUntil && now - this.idleSince > this.opt.gap + this.style.lifetime * 0.4) {
      this.playNext()
    }
    const { ctx } = this
    ctx.clearRect(0, 0, this.w, this.h)
    const list = this.stack.visible(now, this.reduced)
    for (const s of list) {
      if (s.style.glowBlur) {
        ctx.shadowColor = s.style.glow ?? s.style.color
        ctx.shadowBlur = s.style.glowBlur
      } else ctx.shadowBlur = 0
      drawStroke(ctx, s, now, this.reduced)
    }
    if (list.length || this.queue || this.opt.autoplay) this.kick()
  }

  private bindPointer() {
    const cv = this.cv
    const pt = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() }
    }
    const down = (e: PointerEvent) => {
      if (e.button !== 0 && e.button !== 2) return
      e.preventDefault()
      cv.setPointerCapture(e.pointerId)
      this.queue = null
      this.drawing = { points: [pt(e)], down: true, end: 0, style: this.style }
      this.stack.begin(this.drawing, performance.now(), this.reduced)
      this.kick()
    }
    const move = (e: PointerEvent) => {
      if (!this.drawing) return
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]
      for (const ev of evs) this.drawing.points.push(pt(ev))
      this.kick()
    }
    const up = () => {
      if (!this.drawing) return
      this.stack.end(performance.now(), this.reduced)
      this.drawing = null
      this.userUntil = performance.now() + 4500
      this.idleSince = performance.now()
      this.kick()
    }
    const menu = (e: Event) => e.preventDefault()
    cv.addEventListener('pointerdown', down)
    cv.addEventListener('pointermove', move)
    cv.addEventListener('pointerup', up)
    cv.addEventListener('pointercancel', up)
    cv.addEventListener('contextmenu', menu)
    this.off.push(() => {
      cv.removeEventListener('pointerdown', down)
      cv.removeEventListener('pointermove', move)
      cv.removeEventListener('pointerup', up)
      cv.removeEventListener('pointercancel', up)
      cv.removeEventListener('contextmenu', menu)
    })
  }
}

/** 动作命中提示：样式跟着容器上的 --hint-* 变量（见 home.css 的 .ng-hint） */
export function showHint(host: HTMLElement, key: string, name: string, at?: { x: number; y: number }) {
  const el = document.createElement('div')
  el.className = 'ng-hint'
  const b = document.createElement('b')
  b.textContent = key
  el.append(b, name)
  if (at) Object.assign(el.style, { left: `${at.x}px`, top: `${at.y}px`, bottom: 'auto' })
  host.appendChild(el)
  setTimeout(() => el.classList.add('out'), 1100)
  setTimeout(() => el.remove(), 1500)
}
