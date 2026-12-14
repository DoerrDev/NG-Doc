import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Home from './Home.vue'
import ActIcon from './components/ActIcon.vue'
import AppWindow from './components/AppWindow.vue'
import DemoStage from './components/DemoStage.vue'
import FeatureCard from './components/FeatureCard.vue'
import FeatureVideo from './components/FeatureVideo.vue'
import Keys from './components/Keys.vue'
import NavDownload from './components/NavDownload.vue'
import AiModes from './diagrams/AiModes.vue'
import EdgeZones from './diagrams/EdgeZones.vue'
import FireTiming from './diagrams/FireTiming.vue'
import PinOps from './diagrams/PinOps.vue'
import ProfileResolve from './diagrams/ProfileResolve.vue'
import ScreenshotFlow from './diagrams/ScreenshotFlow.vue'
import WheelSequence from './diagrams/WheelSequence.vue'
import '@fontsource/caveat/latin-600.css'
import '@fontsource/caveat/latin-700.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import '@fontsource/jetbrains-mono/latin-600.css'
import './tokens.css'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => h(NavDownload),
    }),
  enhanceApp({ app }) {
    app.component('NgHome', Home)
    // Markdown 里可直接使用的通用组件
    app.component('ActIcon', ActIcon)
    app.component('AppWindow', AppWindow)
    app.component('DemoStage', DemoStage)
    app.component('FeatureCard', FeatureCard)
    app.component('FeatureVideo', FeatureVideo)
    app.component('Keys', Keys)
    // 文档配图
    app.component('AiModes', AiModes)
    app.component('EdgeZones', EdgeZones)
    app.component('FireTiming', FireTiming)
    app.component('PinOps', PinOps)
    app.component('ProfileResolve', ProfileResolve)
    app.component('ScreenshotFlow', ScreenshotFlow)
    app.component('WheelSequence', WheelSequence)
    // 截图点开看原图（截图按 2 倍分辨率保存）
    if (typeof window !== 'undefined') {
      window.addEventListener('click', (e) => {
        const img = (e.target as HTMLElement | null)?.closest?.('.vp-doc img.shot') as HTMLImageElement | null
        if (img) window.open(img.src, '_blank', 'noopener')
      })
    }
  },
} satisfies Theme
