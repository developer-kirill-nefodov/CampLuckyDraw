import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { translations, LANGUAGES, DEFAULT_LANG } from './translations'

const STORAGE_KEY = 'camp-randomizer-lang'

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved && translations[saved]) return saved
    } catch (e) {
      return DEFAULT_LANG
    }
    return DEFAULT_LANG
  })

  const setLang = useCallback((code) => {
    if (!translations[code]) return
    setLangState(code)
    try {
      localStorage.setItem(STORAGE_KEY, code)
    } catch (e) {
      setLangState(code)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = translations[lang]['app.title']
  }, [lang])

  const t = useCallback(
    (key) => translations[lang][key] ?? translations[DEFAULT_LANG][key] ?? key,
    [lang],
  )

  return (
    <I18nContext.Provider value={{ lang, setLang, t, languages: LANGUAGES }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
