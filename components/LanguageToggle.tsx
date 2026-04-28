'use client'

import { useLanguage } from '@/context/LanguageContext'

export default function LanguageToggle() {
  const { lang, toggle } = useLanguage()

  return (
    <button
      onClick={toggle}
      title={lang === 'fr' ? 'Switch to English' : 'Passer en français'}
      className="flex flex-col items-center gap-0.5 transition-opacity duration-200 hover:opacity-100 opacity-70"
    >
      {/* Active language */}
      <span
        className="font-mono text-[11px] font-bold leading-none"
        style={{ color: 'var(--color-yellow)' }}
      >
        {lang.toUpperCase()}
      </span>
      {/* Divider */}
      <span className="w-4 h-px" style={{ background: 'rgba(255,255,255,0.2)' }} />
      {/* Inactive language */}
      <span className="font-mono text-[11px] leading-none" style={{ color: 'var(--color-muted)' }}>
        {lang === 'fr' ? 'EN' : 'FR'}
      </span>
    </button>
  )
}
