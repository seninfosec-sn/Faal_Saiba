'use client'

import { useLanguage } from '@/context/LanguageContext'
import { siteData } from '@/lib/data'

const { personal } = siteData

export default function ProfilePanel() {
  const { t } = useLanguage()

  return (
    <aside
      className="relative bg-panel flex flex-col shrink-0 md:sticky md:top-0 md:h-screen md:overflow-hidden"
      style={{ width: '100%', maxWidth: '300px', borderRight: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* ── Avatar / photo area ─────────────────────────── */}
      <div className="relative flex-1 flex flex-col items-center justify-center overflow-hidden min-h-[360px] md:min-h-0">

        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(94,165,41,1) 1px, transparent 1px), linear-gradient(90deg, rgba(94,165,41,1) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
          aria-hidden
        />

        {/* Radial color glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 35% 55%, rgba(94,165,41,0.18) 0%, rgba(255,240,133,0.06) 40%, transparent 70%)',
          }}
          aria-hidden
        />

        {/* Corner brackets */}
        {[
          'top-4 left-4 border-t-2 border-l-2',
          'top-4 right-4 border-t-2 border-r-2',
          'bottom-24 left-4 border-b-2 border-l-2',
          'bottom-24 right-4 border-b-2 border-r-2',
        ].map((cls, i) => (
          <div key={i} className={`absolute w-5 h-5 ${cls}`} style={{ borderColor: 'rgba(94,165,41,0.5)' }} />
        ))}

        {/* Avatar circle */}
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div
            className="w-28 h-28 rounded-full flex items-center justify-center font-mono text-4xl font-bold select-none"
            style={{
              background: 'rgba(94,165,41,0.1)',
              border: '2px solid rgba(94,165,41,0.5)',
              color: 'var(--color-accent)',
              boxShadow: '0 0 40px rgba(94,165,41,0.2), inset 0 0 30px rgba(94,165,41,0.05)',
            }}
          >
            FS
          </div>

          {/* Specialization chips */}
          <div className="flex flex-wrap gap-1.5 justify-center px-4">
            {t.profile.chips.map(tag => (
              <span
                key={tag}
                className="font-mono text-[10px] px-2 py-0.5 rounded-sm"
                style={{
                  background: 'rgba(94,165,41,0.12)',
                  border: '1px solid rgba(94,165,41,0.3)',
                  color: 'var(--color-accent)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Diagonal decorative lines */}
        <div className="absolute bottom-0 left-0 w-full h-20 overflow-hidden" aria-hidden>
          {[-75, -60, -45, -30, -15, 0, 15, 30].map((deg, i) => (
            <div
              key={i}
              className="absolute origin-bottom-left"
              style={{
                bottom: 0, left: `${i * 18 - 20}px`,
                width: '180px', height: '1px',
                background: 'rgba(94,165,41,0.3)',
                transform: `rotate(${deg}deg)`,
              }}
            />
          ))}
        </div>
      </div>

      {/* ── Name / info block ─────────────────────────────── */}
      <div
        className="relative px-7 py-6 text-center"
        style={{ background: 'rgba(0,0,0,0.35)', borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <h1 className="glitch-name font-sans font-bold text-[22px] text-primary tracking-wide leading-tight mb-1">
          Faal Saiba
        </h1>
        <p className="font-mono text-[11px] tracking-[0.15em] uppercase mb-5" style={{ color: 'var(--color-body)' }}>
          {t.profile.tagline}
        </p>

        {/* Social-style links */}
        <div className="flex items-center justify-center gap-4 mb-5">
          <a
            href={`mailto:${personal.email}`}
            title="Email"
            className="w-8 h-8 rounded-sm flex items-center justify-center transition-colors duration-200 hover:bg-white/10"
            style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'var(--color-muted)' }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
            </svg>
          </a>
          <a
            href={`tel:${personal.phone.replace(/\s/g, '')}`}
            title={t.about.info.phone}
            className="w-8 h-8 rounded-sm flex items-center justify-center transition-colors duration-200 hover:bg-white/10"
            style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'var(--color-muted)' }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 6.75Z" />
            </svg>
          </a>
          <span
            className="w-8 h-8 rounded-sm flex items-center justify-center"
            style={{ border: '1px solid rgba(255,255,255,0.08)', color: 'var(--color-muted)' }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
            </svg>
          </span>
        </div>

        {/* Contact + CV buttons */}
        <div className="flex gap-2">
          <a
            href={`mailto:${personal.email}`}
            className="flex-1 flex items-center justify-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase font-bold py-3 transition-all duration-200"
            style={{
              background: 'rgba(94,165,41,0.12)',
              border: '1px solid rgba(94,165,41,0.35)',
              color: 'var(--color-accent)',
              borderRadius: '2px',
            }}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
            </svg>
            {t.profile.contactButton}
          </a>
          <a
            href={personal.cvUrl}
            download
            className="flex-1 flex items-center justify-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase font-bold py-3 transition-all duration-200"
            style={{
              background: 'var(--color-yellow)',
              border: '1px solid var(--color-yellow)',
              color: '#111111',
              borderRadius: '2px',
            }}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            {t.profile.cvButton}
          </a>
        </div>

        <div
          className="mt-3 mx-auto rounded-full"
          style={{ width: '40px', height: '2px', background: 'var(--color-yellow)' }}
        />
      </div>
    </aside>
  )
}
