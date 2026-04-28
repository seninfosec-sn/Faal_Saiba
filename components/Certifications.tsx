'use client'

import SectionHeader from './SectionHeader'
import { useLanguage } from '@/context/LanguageContext'
import { siteData } from '@/lib/data'

export default function Certifications() {
  const { t } = useLanguage()
  const { certifications } = siteData

  return (
    <section
      id="certifications"
      className="px-10 py-12"
      style={{ background: 'var(--color-surface)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      <SectionHeader title={t.certifications.sectionTitle} />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-px" style={{ background: 'rgba(255,255,255,0.07)' }}>
        {certifications.map((cert) => {
          const hasYear = Boolean(cert.year)
          return (
            <div
              key={cert.name}
              className="flex flex-col gap-3 px-6 py-5 transition-colors duration-200"
              style={{ background: 'var(--color-surface)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = 'var(--color-surface2)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = 'var(--color-surface)' }}
            >
              <p className="font-sans font-bold text-primary text-[13px] leading-snug">{cert.name}</p>

              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-muted">{cert.issuer}</span>
                {hasYear ? (
                  <span
                    className="font-mono text-[10px] font-bold px-2 py-0.5 shrink-0"
                    style={{ background: 'var(--color-yellow)', color: '#111111', borderRadius: '1px' }}
                  >
                    {cert.year}
                  </span>
                ) : (
                  <span
                    className="font-mono text-[10px] px-2 py-0.5 shrink-0"
                    style={{
                      background: 'rgba(94,165,41,0.1)',
                      border: '1px solid rgba(94,165,41,0.25)',
                      color: 'var(--color-accent)',
                      borderRadius: '1px',
                    }}
                  >
                    {t.certifications.certified}
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
