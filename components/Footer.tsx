'use client'

import { useLanguage } from '@/context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer
      className="px-10 py-5 flex items-center justify-between flex-wrap gap-3 font-mono text-[11px] text-muted"
      style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
    >
      <span>© {new Date().getFullYear()} Faal Saiba — {t.footer.portfolio}</span>
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full" style={{ background: 'var(--color-accent)' }} />
        <span style={{ color: 'var(--color-accent)' }}>{t.footer.location}</span>
      </div>
    </footer>
  )
}
