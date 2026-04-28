'use client'

import SectionHeader from './SectionHeader'
import { useLanguage } from '@/context/LanguageContext'

export default function Experience() {
  const { t } = useLanguage()

  return (
    <section
      id="experience"
      className="px-10 py-12"
      style={{ background: 'var(--color-surface)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      <SectionHeader title={t.experience.sectionTitle} />

      <div className="flex flex-col gap-6">
        {t.experience.jobs.map((job, i) => (
          <div key={i} className="relative flex gap-5">

            {/* Timeline column */}
            <div className="flex flex-col items-center shrink-0">
              <div
                className="w-3 h-3 rounded-full mt-1.5 shrink-0"
                style={{ background: 'var(--color-accent)', boxShadow: '0 0 8px rgba(94,165,41,0.6)' }}
              />
              {i < t.experience.jobs.length - 1 && (
                <div className="flex-1 w-px mt-2" style={{ background: 'rgba(94,165,41,0.2)' }} />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 pb-2">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="font-sans font-bold text-primary text-[15px] leading-snug">{job.title}</h3>
                  <p className="font-mono text-[12px] mt-0.5" style={{ color: 'var(--color-accent)' }}>{job.org}</p>
                </div>
                <span
                  className="font-mono text-[10px] font-bold px-3 py-1 shrink-0"
                  style={{ background: 'var(--color-yellow)', color: '#111111', borderRadius: '1px' }}
                >
                  {job.date}
                </span>
              </div>

              <ul
                className="flex flex-col gap-1.5 pl-1 mt-3 pt-3"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
              >
                {job.achievements.map((item, j) => (
                  <li key={j} className="flex gap-2.5 text-[13px] text-body leading-[1.7]">
                    <span
                      className="mt-[5px] shrink-0 w-1.5 h-1.5 rounded-full"
                      style={{ background: 'var(--color-accent)', opacity: 0.7 }}
                    />
                    <span
                      dangerouslySetInnerHTML={{
                        __html: item.replace(
                          /<strong>/g,
                          '<strong style="color:var(--color-yellow);font-weight:600">'
                        ),
                      }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
