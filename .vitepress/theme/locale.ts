import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

export type Language = 'root' | 'en' | 'zh-TW'

export function useLocale() {
  const { localeIndex } = useData()
  const language = computed<Language>(() => {
    const current = localeIndex.value
    return current === 'en' || current === 'zh-TW' ? current : 'root'
  })

  function t(simplified: string, english: string, traditional: string) {
    if (language.value === 'en') return english
    if (language.value === 'zh-TW') return traditional
    return simplified
  }

  function localPath(path: string) {
    const prefix = language.value === 'root' ? '' : `/${language.value}`
    return withBase(prefix + path)
  }

  return { language, t, localPath }
}
