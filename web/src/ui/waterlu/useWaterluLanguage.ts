import { useCallback, useState } from 'react'
import type { WaterluLanguage } from '../../content/waterluSite'

const STORAGE_KEY = 'waterlu-language'

function initial(): WaterluLanguage {
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'zh' || saved === 'en') return saved
    } catch {
      // Storage can be unavailable in private browsing.
    }
    const query = new URLSearchParams(window.location.search).get('lang')
    if (query === 'zh' || query === 'en') return query
  }
  if (typeof navigator === 'undefined') return 'en'
  return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

export function useWaterluLanguage() {
  const [language, setState] = useState<WaterluLanguage>(initial)
  const setLanguage = useCallback((next: WaterluLanguage) => {
    setState(next)
    try { window.localStorage.setItem(STORAGE_KEY, next) } catch { /* keep working without storage */ }
  }, [])
  return { language, setLanguage }
}
