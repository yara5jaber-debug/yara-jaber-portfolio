'use client'
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { dict, type Dict, type Lang } from '@/lib/i18n'

type Theme = 'light' | 'dark'
type Ctx = { lang: Lang; theme: Theme; t: Dict; toggleLang: () => void; toggleTheme: () => void }
const PrefsCtx = createContext<Ctx | null>(null)
export function usePrefs() {
  const c = useContext(PrefsCtx)
  if (!c) throw new Error('usePrefs must be used inside PrefsProvider')
  return c
}
const save = (k: string, v: string) => { try { localStorage.setItem(k, v) } catch {} }

// The <html> attributes are set before paint by the boot script in layout.tsx; state syncs from them.
export default function PrefsProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')
  const [theme, setTheme] = useState<Theme>('light')
  useEffect(() => {
    const el = document.documentElement
    const targetLang: Lang = el.lang === 'ar' ? 'ar' : 'en'
    // Post-hydration sync from pre-paint boot attributes prevents SSR/client mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLang(targetLang)
    setTheme(el.dataset.theme === 'dark' ? 'dark' : 'light')
    if (targetLang === 'en') {
      delete el.dataset.langSync
    }
  }, [])
  useEffect(() => {
    const el = document.documentElement
    const docLang: Lang = el.lang === 'ar' ? 'ar' : 'en'
    if (lang === docLang) {
      delete el.dataset.langSync
    }
  }, [lang])
  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const n: Lang = prev === 'en' ? 'ar' : 'en'
      const el = document.documentElement
      el.lang = n
      el.dir = n === 'ar' ? 'rtl' : 'ltr'
      save('yj-lang', n)
      return n
    })
  }, [])
  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const n: Theme = prev === 'light' ? 'dark' : 'light'
      document.documentElement.dataset.theme = n
      save('yj-theme', n)
      return n
    })
  }, [])
  const value = useMemo(() => ({ lang, theme, t: dict[lang], toggleLang, toggleTheme }), [lang, theme, toggleLang, toggleTheme])
  return <PrefsCtx.Provider value={value}>{children}</PrefsCtx.Provider>
}
