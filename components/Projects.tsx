'use client'

import SectionHeader from './SectionHeader'
import { useLanguage } from '@/context/LanguageContext'

export default function Projects() {
  const { t } = useLanguage()

  return (
    <section id="projects" className="px-10 py-12" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <SectionHeader title={t.projects.sectionTitle} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px" style={{ background: 'rgba(255,255,255,0.07)' }}>
        {t.projects.items.map((project) => (
          <div
            key={project.name}
            className="relative flex flex-col gap-4 px-8 py-8 transition-colors duration-200"
            style={{ background: 'var(--color-bg)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = 'var(--color-surface)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = 'var(--color-bg)' }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-[2px]"
              style={{ background: 'linear-gradient(to right, var(--color-accent), var(--color-yellow))' }}
            />

            <div
              className="w-14 h-14 flex items-center justify-center text-[22px] font-mono self-center"
              style={{ background: 'var(--color-yellow)', color: '#111111', borderRadius: '2px' }}
            >
              {project.icon}
            </div>

            <h3 className="font-sans font-bold text-primary text-[15px] leading-snug text-center">
              {project.name}
            </h3>

            <p className="text-body text-[13px] leading-[1.75] text-center">{project.description}</p>

            <div
              className="font-mono text-[11px] mt-auto px-3 py-2 text-center"
              style={{
                color: 'var(--color-accent)',
                background: 'rgba(94,165,41,0.08)',
                border: '1px solid rgba(94,165,41,0.2)',
                borderRadius: '1px',
              }}
            >
              ↳ {project.impact}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
