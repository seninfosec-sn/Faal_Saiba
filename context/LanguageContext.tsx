'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { fr } from '@/lib/translations/fr'
import { en } from '@/lib/translations/en'

export type Lang = 'fr' | 'en'
export type Translations = typeof fr | typeof en

interface LanguageContextType {
  lang: Lang
  t: Translations
  toggle: () => void
  setLanguage: (l: Lang) => void
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('fr')

  /* Restore saved preference on mount */
  useEffect(() => {
    try {
      const saved = localStorage.getItem('portfolio-lang')
      if (saved === 'fr' || saved === 'en') setLang(saved)
    } catch {}
  }, [])

  /* Keep <html lang> in sync for screen readers and hyphenation */
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLanguage = (next: Lang) => {
    setLang(next)
    try { localStorage.setItem('portfolio-lang', next) } catch {}
  }

  const toggle = () => setLanguage(lang === 'fr' ? 'en' : 'fr')

  return (
    <LanguageContext.Provider value={{ lang, t: lang === 'fr' ? fr : en, toggle, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
