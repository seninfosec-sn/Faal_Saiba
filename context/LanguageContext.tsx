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
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('fr')

  /* Restore saved preference on mount */
  useEffect(() => {
    const saved = localStorage.getItem('portfolio-lang') as Lang | null
    if (saved === 'fr' || saved === 'en') setLang(saved)
  }, [])

  const toggle = () => {
    const next: Lang = lang === 'fr' ? 'en' : 'fr'
    setLang(next)
    localStorage.setItem('portfolio-lang', next)
  }

  return (
    <LanguageContext.Provider value={{ lang, t: lang === 'fr' ? fr : en, toggle }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
