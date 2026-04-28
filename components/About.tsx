'use client'

import SectionHeader from './SectionHeader'
import { useLanguage } from '@/context/LanguageContext'
import { siteData } from '@/lib/data'

const { personal } = siteData

const categoryIcon: Record<string, string> = {
  'GRC & Audit': '🛡',
  'Technique':   '⚙',
  'Technical':   '⚙',
  'Management':  '◈',
}

export default function About() {
  const { t } = useLanguage()

  const infoRows = [
    { label: t.about.info.email,        value: personal.email },
    { label: t.about.info.phone,        value: personal.phone },
    { label: t.about.info.location,     value: personal.location },
    { label: t.about.info.experience,   value: t.about.info.experienceValue },
    { label: t.about.info.availability, value: t.about.info.availabilityValue },
  ]

  return (
    <>
      {/* ── À propos / About Me ──────────────────────────── */}
      <section id="about" className="px-10 py-12" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <SectionHeader title={t.about.sectionTitle} />

        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-0"
          style={{ border: '1px solid rgba(255,255,255,0.07)', borderRadius: '2px' }}
        >
          {/* Paragraphs */}
          <div className="px-7 py-6" style={{ borderRight: '1px solid rgba(255,255,255,0.07)' }}>
            {t.about.paragraphs.map((para, i) => (
              <p
                key={i}
                className="text-body text-[14px] leading-[1.85] mb-4 last:mb-0"
                dangerouslySetInnerHTML={{
                  __html: para.replace(
                    /<strong>/g,
                    '<strong style="color:var(--color-yellow);font-weight:600">'
                  ),
                }}
              />
            ))}
          </div>

          {/* Info table — yellow chip labels */}
          <div>
            {infoRows.map(({ label, value }, i) => (
              <div
                key={label}
                className="flex items-center justify-between gap-4 px-6 py-3"
                style={{
                  borderBottom: i < infoRows.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                }}
              >
                <span
                  className="font-mono text-[11px] font-bold px-2 py-0.5 shrink-0"
                  style={{ background: 'var(--color-yellow)', color: '#111111', borderRadius: '1px' }}
                >
                  {label}:
                </span>
                <span className="text-body text-[13px] text-right">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Compétences / Skills ─────────────────────────── */}
      <section className="px-10 py-12" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <SectionHeader title={t.about.skills.sectionTitle} />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px" style={{ background: 'rgba(255,255,255,0.07)' }}>
          {t.about.skills.categories.map(({ name, tags }) => (
            <div
              key={name}
              className="flex flex-col items-center text-center px-6 py-8 gap-4"
              style={{ background: 'var(--color-surface)' }}
            >
              <div
                className="w-14 h-14 flex items-center justify-center text-[24px] rounded-sm shrink-0"
                style={{ background: 'var(--color-yellow)', color: '#111111' }}
              >
                {categoryIcon[name] ?? '◎'}
              </div>

              <h3 className="font-sans font-bold text-primary text-[15px] leading-tight">{name}</h3>

              <div className="flex flex-wrap justify-center gap-1.5">
                {tags.map(tag => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] px-2 py-0.5"
                    style={{
                      background: 'rgba(94,165,41,0.1)',
                      border: '1px solid rgba(94,165,41,0.25)',
                      color: 'var(--color-accent)',
                      borderRadius: '1px',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
