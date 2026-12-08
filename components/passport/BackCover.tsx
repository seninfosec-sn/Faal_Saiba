'use client'

import { useLanguage } from '@/context/LanguageContext'
import { siteData } from '@/lib/data'
import { Rosette } from './Guilloche'
import { MailIcon, PhoneIcon, PinIcon, DownloadIcon, ArrowIcon } from './icons'

const { personal } = siteData

export default function BackCover() {
  const { t } = useLanguage()

  const rows = [
    { label: t.contact.labels.email, value: personal.email, href: `mailto:${personal.email}`, Icon: MailIcon },
    { label: t.contact.labels.phone, value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, '')}`, Icon: PhoneIcon },
    { label: t.contact.labels.location, value: t.contact.locationFull, href: undefined, Icon: PinIcon },
  ]

  return (
    <section id="contact" aria-labelledby="contact-h" className="on-cover relative bg-cover overflow-hidden text-paper">
      <Rosette size={820} color="var(--color-foil)" opacity={0.12} className="pointer-events-none absolute -right-[260px] -top-[160px]" />

      <div className="relative mx-auto max-w-[1180px] px-4 sm:px-6 pt-20 md:pt-28 pb-10">
        <h2 id="contact-h" className="display-wide font-bold text-foil text-[clamp(2.3rem,5.4vw,4.25rem)] leading-[1] tracking-[-0.01em] max-w-[14ch]">
          {t.contact.sectionTitle}
        </h2>
        <p className="mt-6 max-w-[56ch] text-[18px] leading-[1.7] text-foil2">{t.contact.intro}</p>

        <div className="mt-14 grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-20">
          <ul className="border-t border-foil/30">
            {rows.map(({ label, value, href, Icon }) => {
              const inner = (
                <>
                  <Icon className="w-6 h-6 text-foil shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-[12px] uppercase tracking-[0.12em] text-foil2">{label}</span>
                    <span className="block text-[clamp(1.05rem,1.8vw,1.3rem)] font-medium text-paper break-words">{value}</span>
                  </span>
                  {href && <ArrowIcon className="w-5 h-5 ml-auto text-foil opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />}
                </>
              )
              return (
                <li key={label} className="border-b border-foil/30">
                  {href ? (
                    <a href={href} className="group flex items-center gap-5 py-5 hover:bg-white/[0.03] transition-colors">{inner}</a>
                  ) : (
                    <div className="flex items-center gap-5 py-5">{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>

          <div>
            <h3 className="display-wide font-bold uppercase text-[13px] tracking-[0.18em] text-foil">{t.contact.rolesLabel}</h3>
            <ul className="mt-4 space-y-2.5">
              {t.contact.roles.map(r => (
                <li key={r} className="flex items-center gap-3 text-[17px] text-paper">
                  <span aria-hidden className="w-[7px] h-[7px] rotate-45 bg-foil shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2.5 rounded-full bg-foil text-cover2 px-6 py-3.5 text-[15px] font-bold transition-colors duration-200 hover:bg-paper"
              >
                <MailIcon className="w-[18px] h-[18px]" />
                {t.contact.buttonText}
              </a>
              <a
                href={personal.cvUrl}
                download
                className="inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-foil/70 text-foil px-6 py-3.5 text-[15px] font-semibold transition-colors duration-200 hover:bg-foil hover:text-cover2"
              >
                <DownloadIcon className="w-[18px] h-[18px]" />
                {t.contact.cvButton}
              </a>
            </div>
          </div>
        </div>

        <footer className="mt-24 pt-6 border-t border-foil/20 flex flex-wrap items-center justify-between gap-3 text-[13px] text-foil2">
          <span>© {new Date().getFullYear()} Faal Saiba — {t.footer.portfolio}</span>
          <span>{t.footer.location}</span>
        </footer>
      </div>
    </section>
  )
}
