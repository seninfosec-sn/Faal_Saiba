'use client'

import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'
import { fr } from '@/lib/translations/fr'
import { en } from '@/lib/translations/en'
import { siteData } from '@/lib/data'
import { Rosette, WaveBand } from './Guilloche'
import { MailIcon, DownloadIcon } from './icons'

const { personal } = siteData

/* Machine-readable zone: two 44-character lines, profile encoded */
const pad = (s: string) => (s + '<'.repeat(44)).slice(0, 44)
const MRZ = [pad('P<CYB<FAAL<<SAIBA'), pad('GRC<ISO27001<BCP<IAM<<10YRS<AFCAC<ICAO<UNHCR')]

const FIELD_KEYS = ['specialities', 'education', 'experience', 'base', 'languages', 'status'] as const

export default function BioPage() {
  const { t, lang } = useLanguage()
  const other = lang === 'fr' ? en : fr

  /* Passport-style bilingual label: current language first */
  const label = (a: string, b: string) => (a === b ? a : `${a} / ${b}`)

  return (
    <section id="top" className="on-cover relative bg-cover overflow-hidden" aria-labelledby="bio-name">
      {/* Cover guilloche, gold on navy */}
      <Rosette size={760} color="var(--color-foil)" opacity={0.1} className="pointer-events-none absolute -left-[260px] -top-[220px]" />
      <Rosette size={560} color="var(--color-foil)" opacity={0.08} className="pointer-events-none absolute -right-[180px] bottom-[-260px]" />

      <div className="relative mx-auto max-w-[1180px] px-4 sm:px-6 pt-8 pb-14 md:pt-12 md:pb-20">
        {/* ── The data page ───────────────────────────────── */}
        <article
          className="relative overflow-hidden rounded-[16px] bg-paper text-ink"
          style={{ boxShadow: '0 40px 80px -30px rgba(0,0,0,0.65), 0 2px 6px rgba(0,0,0,0.25)' }}
        >
          {/* Security tint: rosettes + wave band */}
          <Rosette size={620} color="var(--color-green)" opacity={0.13} className="pointer-events-none absolute -right-[120px] -top-[120px]" />
          <Rosette size={380} color="var(--color-ochre)" opacity={0.1} className="pointer-events-none absolute left-[22%] bottom-[30px] hidden md:block" />
          <WaveBand height={46} lines={12} color="var(--color-green)" opacity={0.28} className="pointer-events-none absolute left-0 right-0 top-0" />

          {/* Document header */}
          <div className="relative flex items-center justify-between gap-4 px-5 sm:px-8 md:px-10 pt-6 md:pt-7">
            <p className="display-wide font-bold text-[11.5px] sm:text-[12.5px] tracking-[0.2em] uppercase text-ink">
              <span className="sm:hidden">{t.meta.documentTitle}</span>
              <span className="hidden sm:inline">{label(t.meta.documentTitle, other.meta.documentTitle)}</span>
            </p>
            <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-ink2 shrink-0">Type P · CYB</p>
          </div>

          <div className="relative grid gap-8 md:gap-12 md:grid-cols-[250px_1fr] px-5 sm:px-8 md:px-10 pt-6 md:pt-8 pb-8 md:pb-10">
            {/* Photo + seal ring */}
            <div className="flex md:block items-center gap-5">
              <div className="relative w-[132px] h-[132px] md:w-[250px] md:h-[250px] shrink-0">
                <Rosette size={250} color="var(--color-green)" opacity={0.55} className="absolute inset-0 w-full h-full" />
                <Image
                  src="/Photo.jpg"
                  alt={t.bio.photoAlt}
                  width={400}
                  height={400}
                  priority
                  unoptimized
                  className="absolute inset-[11%] w-[78%] h-[78%] rounded-full object-cover"
                  style={{ boxShadow: '0 0 0 1.5px var(--color-ink), 0 0 0 6px var(--color-paper), 0 0 0 7px var(--color-green)' }}
                />
              </div>
              {/* Ghost image — second, low-contrast impression of the portrait */}
              <div aria-hidden className="relative hidden md:block mt-6 ml-auto mr-2 w-[96px] h-[96px]">
                <Image src="/Photo.jpg" alt="" width={400} height={400} unoptimized className="w-full h-full rounded-full object-cover grayscale contrast-125 opacity-25 mix-blend-multiply" />
                <Rosette size={96} color="var(--color-green)" opacity={0.5} className="absolute inset-0" />
              </div>
              {/* Mobile: name beside the photo */}
              <div className="md:hidden min-w-0">
                <p className="text-[11px] uppercase tracking-[0.1em] text-ink2">{label(lang === 'fr' ? 'Nom' : 'Name', lang === 'fr' ? 'Name' : 'Nom')}</p>
                <p aria-hidden className="display-wide font-extrabold uppercase text-[30px] leading-[0.95] mt-1">Faal<br />Saiba</p>
              </div>
            </div>

            {/* Fields */}
            <div className="min-w-0 flex flex-col">
              <div className="hidden md:block">
                <p className="text-[11.5px] uppercase tracking-[0.1em] text-ink2">{label(lang === 'fr' ? 'Nom' : 'Name', lang === 'fr' ? 'Name' : 'Nom')}</p>
              </div>
              <h1 id="bio-name" className="sr-only md:not-sr-only display-wide font-extrabold uppercase text-[clamp(2.6rem,5.6vw,4.75rem)] leading-[0.95] tracking-[-0.005em] mt-1">
                Faal Saiba
              </h1>

              <div className="mt-0 md:mt-6">
                <p className="text-[11.5px] uppercase tracking-[0.1em] text-ink2">Profession</p>
                <p className="text-[clamp(1.35rem,2.4vw,1.85rem)] font-semibold leading-tight mt-1">{t.bio.profession}</p>
              </div>

              <dl className="order-3 md:order-none mt-7 grid gap-x-10 gap-y-5 sm:grid-cols-2 border-t border-rule pt-6">
                {FIELD_KEYS.map(key => {
                  const f = t.bio.fields[key]
                  return (
                    <div key={key} className={key === 'education' ? 'sm:col-span-2' : undefined}>
                      <dt className="text-[11.5px] uppercase tracking-[0.1em] text-ink2">{label(f.label, other.bio.fields[key].label)}</dt>
                      <dd className="mt-1 text-[16.5px] leading-snug font-medium flex items-center gap-2">
                        {key === 'status' && (
                          <span className="relative flex w-2.5 h-2.5 shrink-0">
                            <span className="absolute inset-0 rounded-full bg-green motion-safe:animate-ping opacity-40" />
                            <span className="relative w-2.5 h-2.5 rounded-full bg-green" />
                          </span>
                        )}
                        <span>{f.value}</span>
                      </dd>
                    </div>
                  )
                })}
              </dl>

              <div className="order-2 md:order-none mt-6 md:mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-2.5 rounded-full bg-cover text-paper px-6 py-3.5 text-[15px] font-semibold transition-colors duration-200 hover:bg-blue"
                >
                  <MailIcon className="w-[18px] h-[18px]" />
                  {t.bio.contactButton}
                </a>
                <a
                  href={personal.cvUrl}
                  download
                  className="inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-ink px-6 py-3.5 text-[15px] font-semibold transition-colors duration-200 hover:bg-ink hover:text-paper"
                >
                  <DownloadIcon className="w-[18px] h-[18px]" />
                  {t.bio.cvButton}
                </a>
              </div>
            </div>
          </div>

          {/* MRZ band + ghost image */}
          <div className="relative border-t border-rule bg-paper2/70 px-5 sm:px-8 md:px-10 py-4 md:py-5 flex items-center gap-6">
            <div aria-hidden className="mrz min-w-0 overflow-hidden text-ink/85 text-[clamp(8.5px,1.55vw,17px)] leading-[1.6]">
              {MRZ.map(line => <div key={line}>{line}</div>)}
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
