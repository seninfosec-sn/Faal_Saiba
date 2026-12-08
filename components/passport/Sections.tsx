'use client'

import { useLanguage } from '@/context/LanguageContext'
import { fr } from '@/lib/translations/fr'
import { en } from '@/lib/translations/en'
import { siteData } from '@/lib/data'
import { Seal, WaveBand } from './Guilloche'
import Stamp from './Stamp'

type Key = 'about' | 'experience' | 'projects' | 'certifications'

/* Section heading with its counterpart in the other language, as on a bilingual document */
function SectionTitle({ k, id }: { k: Key; id: string }) {
  const { t, lang } = useLanguage()
  const other = lang === 'fr' ? en : fr
  const a = t[k].sectionTitle
  const b = other[k].sectionTitle
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-12 md:mb-14">
      <h2 id={id} className="display-wide font-bold text-[clamp(2.1rem,4.4vw,3.25rem)] leading-none tracking-[-0.01em]">
        {a}
      </h2>
      {a !== b && (
        <span lang={lang === 'fr' ? 'en' : 'fr'} className="text-[17px] text-ink2">
          / {b}
        </span>
      )}
    </div>
  )
}

function PageEdge({ tone }: { tone: 'green' | 'ochre' }) {
  return (
    <WaveBand
      height={34}
      lines={9}
      color={tone === 'green' ? 'var(--color-green)' : 'var(--color-ochre)'}
      opacity={0.3}
      className="block"
    />
  )
}

/* ── Profile ─────────────────────────────────────────────────── */
export function Profile() {
  const { t } = useLanguage()
  return (
    <section id="about" aria-labelledby="about-h" className="bg-paper">
      <PageEdge tone="green" />
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-20 md:py-28">
        <SectionTitle k="about" id="about-h" />
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="prose-ink max-w-[62ch] space-y-5 text-[17.5px] leading-[1.75] text-ink2">
            {t.about.paragraphs.map((p, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>

          <div>
            <h3 className="display-wide font-bold uppercase text-[13px] tracking-[0.18em] text-ink mb-4">
              {t.about.skills.sectionTitle}
            </h3>
            <dl className="border-t-[1.5px] border-ink">
              {t.about.skills.categories.map(cat => (
                <div key={cat.name} className="grid grid-cols-1 sm:grid-cols-[minmax(0,9.5rem)_minmax(0,1fr)] gap-1 sm:gap-5 py-5 border-b border-rule">
                  <dt className="font-semibold text-[15px] text-ink leading-snug">{cat.name}</dt>
                  <dd className="text-[15.5px] leading-[1.7] text-ink2">
                    {cat.tags.map((tag, i) => (
                      <span key={tag} className="inline-block whitespace-nowrap mr-1.5">
                        {tag}
                        {i < cat.tags.length - 1 && <span className="text-green pl-1.5" aria-hidden>·</span>}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Missions (visa stamps) ──────────────────────────────────── */
const INKS = ['var(--color-green)', 'var(--color-violet)', 'var(--color-blue)', 'var(--color-red)']
const SHAPES = ['rect', 'circle', 'oval', 'rect'] as const
const TILTS = [-4, 3, -2, 5]

export function Missions() {
  const { t } = useLanguage()
  return (
    <section id="experience" aria-labelledby="exp-h" className="bg-paper2">
      <PageEdge tone="ochre" />
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-20 md:py-28">
        <SectionTitle k="experience" id="exp-h" />
        <ol>
          {t.experience.jobs.map((job, i) => (
            <li key={job.code + job.date} className="grid gap-6 md:gap-12 md:grid-cols-[280px_minmax(0,1fr)] py-10 md:pt-14 md:pb-12 border-t border-rule first:border-t-[1.5px] first:border-ink">
              <div className="relative z-10 flex md:justify-center md:-mt-[4.5rem] md:-ml-2 origin-left max-md:scale-[0.82] max-md:-my-3">
                <Stamp
                  code={job.code}
                  place={job.place}
                  date={job.date}
                  label={t.experience.entryLabel}
                  ink={INKS[i % 4]}
                  shape={SHAPES[i % 4]}
                  tilt={TILTS[i % 4]}
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-[clamp(1.25rem,2vw,1.5rem)] font-semibold leading-snug text-ink">{job.title}</h3>
                <p className="mt-1 text-[16px] text-ink2">{job.org}</p>
                <p className="mt-1.5 font-mono text-[12.5px] tracking-[0.04em] uppercase text-ochre">{job.date}</p>
                <ul className="prose-ink mt-5 space-y-2.5 max-w-[68ch]">
                  {job.achievements.map((a, j) => (
                    <li key={j} className="relative pl-5 text-[16px] leading-[1.65] text-ink2">
                      <span aria-hidden className="absolute left-0 top-[0.62em] w-[7px] h-[7px] rotate-45" style={{ background: INKS[i % 4] }} />
                      <span dangerouslySetInnerHTML={{ __html: a }} />
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ── Case files ──────────────────────────────────────────────── */
export function CaseFiles() {
  const { t } = useLanguage()
  return (
    <section id="projects" aria-labelledby="proj-h" className="bg-paper">
      <PageEdge tone="green" />
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-20 md:py-28">
        <SectionTitle k="projects" id="proj-h" />
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 pt-4">
          {t.projects.items.map(p => (
            <article
              key={p.ref}
              className="folder bg-manila px-6 sm:px-8 pt-9 pb-8 flex flex-col"
              style={{ boxShadow: '0 18px 30px -22px rgba(70,48,0,0.55)' }}
            >
              <span className="absolute -top-[11px] left-5 z-10 display-wide font-bold text-[10.5px] tracking-[0.16em] uppercase text-ochre">
                {t.projects.folderLabel} · {p.ref}
              </span>
              <h3 className="text-[clamp(1.2rem,1.8vw,1.4rem)] font-semibold leading-snug text-ink">{p.name}</h3>
              <p className="mt-3 text-[16px] leading-[1.7] text-ink/75">{p.description}</p>
              <div className="mt-auto pt-6 flex items-start gap-4">
                <span className="display-wide shrink-0 -rotate-2 border-[1.5px] border-red text-red rounded-[4px] px-2 py-1 font-bold uppercase text-[11px] tracking-[0.16em]">
                  {t.projects.outcomeLabel}
                </span>
                <p className="text-[15.5px] font-semibold leading-snug text-ink">{p.impact}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Credentials ─────────────────────────────────────────────── */
export function Credentials() {
  const { t } = useLanguage()
  return (
    <section id="certifications" aria-labelledby="cert-h" className="bg-paper2">
      <PageEdge tone="ochre" />
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-20 md:py-28">
        <SectionTitle k="certifications" id="cert-h" />
        <ul className="grid md:grid-cols-2 md:gap-x-14 border-t-[1.5px] border-ink">
          {siteData.certifications.map(c => (
            <li key={c.name} className="flex items-center gap-4 py-5 border-b border-rule">
              <Seal size={42} color={c.year ? 'var(--color-ochre)' : 'var(--color-green)'} className="shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-[16.5px] font-semibold leading-snug text-ink">{c.name}</p>
                <p className="text-[14.5px] text-ink2 mt-0.5">{c.issuer}</p>
              </div>
              <span className={`shrink-0 text-[11.5px] uppercase ${c.year ? 'font-mono tracking-[0.04em] text-ochre' : 'display-wide font-bold tracking-[0.14em] text-green'}`}>
                {c.year || t.certifications.certified}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
