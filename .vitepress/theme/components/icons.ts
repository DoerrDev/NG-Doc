// 线性图标（24×24，stroke=currentColor），风格与应用 actionIcons 一致。
// 新增图标直接往这里加，ActIcon / FeatureCard 按名字引用。
export const icons = {
  key: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  url: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  app: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>',
  ai: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  cut: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',
  pin: '<path d="M12 17v5M9 10.8V4h6v6.8l3 3.2v2H6v-2z"/>',
  rec: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5" fill="currentColor"/>',
  http: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  seq: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  gesture: '<path d="M4 18c2-6 4-12 7-12s1 9 4 9 3-5 5-7"/>',
  corner: '<path d="M3 9V3h6M21 15v6h-6"/><rect x="7" y="7" width="10" height="10" rx="2"/>',
  wheel: '<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M10 9l2-2 2 2M10 15l2 2 2-2"/>',
  mouse: '<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v3"/>',
  hotkey: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  timing: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
  profile: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  download: '<path d="M12 4v12M6 11l6 6 6-6M5 21h14"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
} as const

export type IconName = keyof typeof icons

// 动作分类 → 颜色令牌（与应用 --c-* 一致）
export const kindColor = {
  trigger: 'var(--accent)',
  key: 'var(--c-key)',
  url: 'var(--c-url)',
  app: 'var(--c-app)',
  ai: 'var(--c-ai)',
  tool: 'var(--c-tool)',
} as const

export type Kind = keyof typeof kindColor
