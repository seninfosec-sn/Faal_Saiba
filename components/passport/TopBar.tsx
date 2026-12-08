'use client'

import { useLanguage, type Lang } from '@/context/LanguageContext'
import { Seal } from './Guilloche'

const SECTIONS = ['about', 'experience', 'projects', 'certifications', 'contact'] as const

export default function TopBar() {
  const { t, lang, setLanguage } = useLanguage()

  const links = SECTIONS.map(id => ({ href: `#${id}`, label: t.nav[id] }))

  return (
    <header className="on-cover sticky top-0 z-50 bg-cover2/95 backdrop-blur-sm border-b border-white/10">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 h-14 flex items-center gap-6">
        <a href="#top" className="flex items-center gap-2.5 text-foil shrink-0" aria-label="Faal Saiba">
          <Seal size={28} color="currentColor" />
          <span className="display-wide font-bold text-[13px] tracking-[0.14em] uppercase">Faal Saiba</span>
        </a>

        <nav aria-label="Sections" className="hidden md:block ml-auto">
          <ul className="flex items-center gap-7">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} className="text-[14px] text-foil2 hover:text-foil transition-colors duration-200">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div role="group" aria-label={t.nav.langLabel} className="ml-auto md:ml-0 flex rounded-full border border-foil/40 p-0.5">
          {(['fr', 'en'] as Lang[]).map(code => {
            const active = lang === code
            return (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={active}
                onClick={() => setLanguage(code)}
                className={`font-mono text-[11px] tracking-[0.12em] uppercase px-3 py-1 rounded-full transition-colors duration-200 ${
                  active ? 'bg-foil text-cover2 font-bold' : 'text-foil2 hover:text-foil'
                }`}
              >
                {code}
              </button>
            )
          })}
        </div>
      </div>

      {/* Mobile section links */}
      <nav aria-label="Sections" className="md:hidden border-t border-white/10">
        <ul className="flex gap-4 overflow-x-auto px-4 py-2.5 pr-10 [scrollbar-width:none] [mask-image:linear-gradient(to_right,#000_85%,transparent)]">
          {links.map(l => (
            <li key={l.href} className="shrink-0">
              <a href={l.href} className="text-[13.5px] text-foil2 hover:text-foil">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
