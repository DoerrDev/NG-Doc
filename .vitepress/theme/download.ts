import { computed, onMounted, ref } from 'vue'
import { site } from './site'

const mirror = 'https://ng.sayhey.top/download/'
const github = site.repo + '/releases/download/v'
const target = ref({ root: mirror, version: site.version })
const mac = ref(false)
let started = false

function installer(root: string, version: string, apple: boolean) {
  const suffix = apple ? 'universal.dmg' : 'x64-setup.exe'
  return root + version + '/NextGestures_' + version + '_' + suffix
}

async function probe(root: string) {
  const local = root === mirror
  const signal = AbortSignal.timeout(5500)
  const url = local ? mirror + 'latest.json' :
    'https://api.github.com/repos/DoerrDev/NextGestures/releases/latest'
  const response = await fetch(url, { signal, credentials: 'omit', cache: 'no-store' })
  if (!response.ok) return
  const data = await response.json()
  const version = local ? data.version : data.tag_name?.slice(1)
  if (!/^\d+\.\d+\.\d+$/.test(version)) return
  const file = installer(root, version, mac.value)
  if (!local && !data.assets.some((a: { browser_download_url: string }) => a.browser_download_url === file)) return
  // GitHub redirects to a CDN. Browsers expose timing but hide cross-origin HEAD status.
  const head = await fetch(file, { method: 'HEAD', mode: local ? 'cors' : 'no-cors', signal, credentials: 'omit' })
  if (local && !head.ok) return
  if (!winner || version.localeCompare(target.value.version, 'en', { numeric: true }) > 0) {
    winner = true
    target.value = { root, version }
  }
}

let winner = false
export function useDownload() {
  onMounted(() => {
    if (started) return
    started = true
    mac.value = /Mac|iPhone|iPad/.test(navigator.platform)
    void Promise.allSettled([probe(mirror), probe(github)]).then(() => {
      if (!winner) target.value = { root: github, version: site.version }
    })
  })
  const link = (apple: boolean) => installer(target.value.root, target.value.version, apple)
  return {
    mac,
    version: computed(() => target.value.version),
    primary: computed(() => link(mac.value)),
    other: computed(() => link(!mac.value)),
    windows: computed(() => link(false)),
    apple: computed(() => link(true)),
  }
}
