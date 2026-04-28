'use client'

import SectionHeader from './SectionHeader'
import { useLanguage } from '@/context/LanguageContext'
import { siteData } from '@/lib/data'

const { personal } = siteData

const icons = {
  email: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
    </svg>
  ),
  phone: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 6.75Z" />
    </svg>
  ),
  location: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
    </svg>
  ),
}

export default function Contact() {
  const { t } = useLanguage()

  const contactItems = [
    { label: t.contact.labels.email,    value: personal.email,                     href: `mailto:${personal.email}`,                 icon: icons.email },
    { label: t.contact.labels.phone,    value: personal.phone,                     href: `tel:${personal.phone.replace(/\s/g, '')}`,  icon: icons.phone },
    { label: t.contact.labels.location, value: t.contact.locationFull,             href: undefined,                                   icon: icons.location },
  ]

  return (
    <section id="contact" className="px-10 py-12">
      <SectionHeader title={t.contact.sectionTitle} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

        {/* Left — intro + contact cards */}
        <div>
          <p className="text-body text-[14px] leading-[1.85] mb-7">{t.contact.intro}</p>

          <div className="flex flex-col gap-3">
            {contactItems.map(({ label, value, href, icon }) => {
              const Tag = href ? 'a' : 'div'
              return (
                <Tag
                  key={label}
                  {...(href ? { href } : {})}
                  className="group flex items-center gap-4 px-5 py-4 transition-colors duration-200"
                  style={{
                    background: 'var(--color-surface)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '2px',
                  }}
                  onMouseEnter={href ? (e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(94,165,41,0.35)' }) : undefined}
                  onMouseLeave={href ? (e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)' }) : undefined}
                >
                  <div
                    className="w-10 h-10 rounded-sm flex items-center justify-center shrink-0"
                    style={{ background: 'var(--color-yellow)', color: '#111111' }}
                  >
                    {icon}
                  </div>
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-muted mb-0.5">{label}</p>
                    <p className="font-sans text-[13px] text-primary">{value}</p>
                  </div>
                </Tag>
              )
            })}
          </div>
        </div>

        {/* Right — availability block */}
        <div
          className="relative px-8 py-10 flex flex-col gap-6 overflow-hidden"
          style={{
            background: 'var(--color-surface)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '2px',
          }}
        >
          {['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2',
            'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'].map((cls, i) => (
            <div key={i} className={`absolute w-4 h-4 ${cls}`} style={{ borderColor: 'var(--color-accent)' }} />
          ))}

          <div>
            <span
              className="inline-block font-mono text-[10px] font-bold px-2 py-0.5 mb-4"
              style={{ background: 'var(--color-yellow)', color: '#111', borderRadius: '1px' }}
            >
              {t.contact.availabilityLabel}
            </span>
            <p className="font-sans font-bold text-primary text-[26px] leading-tight">
              {t.contact.statusPrefix}<br />
              <span style={{ color: 'var(--color-accent)' }}>{t.contact.statusAccent}</span>
            </p>
          </div>

          <ul className="flex flex-col gap-2.5">
            {t.contact.roles.map(role => (
              <li key={role} className="flex items-center gap-3 text-[13px] text-body">
                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--color-accent)' }} />
                {role}
              </li>
            ))}
          </ul>

          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center justify-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase font-bold py-3 px-6 transition-opacity duration-200 hover:opacity-85"
            style={{ background: 'var(--color-accent)', color: '#0F0F0F', borderRadius: '2px' }}
          >
            {t.contact.buttonText}
          </a>
        </div>

      </div>
    </section>
  )
}
