'use client'

import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { checkProfessionalEmail } from '@/lib/emailPolicy'
import { siteData } from '@/lib/data'
import { DownloadIcon } from './icons'

type Status = 'idle' | 'loading' | 'failed' | 'done'
type FieldError = 'empty' | 'format' | 'domain' | null

/* "Download CV" trigger + professional-address modal.
   Native <dialog>: Esc closes it, focus stays inside, and focus returns
   to the trigger on close. The server re-checks the address before
   serving the PDF, so this gate is a convenience, not the control. */
export default function CvDownload({ className, children }: { className: string; children: ReactNode }) {
  const { t } = useLanguage()
  const g = t.cvGate
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const busy = useRef(false)
  const [email, setEmail] = useState('')
  const [error, setError] = useState<FieldError>(null)
  const [status, setStatus] = useState<Status>('idle')
  const uid = useId()
  const ids = { title: `${uid}-t`, intro: `${uid}-i`, input: `${uid}-e`, error: `${uid}-x`, privacy: `${uid}-p` }

  const open = () => {
    setStatus('idle')
    setError(null)
    dialogRef.current?.showModal()
    requestAnimationFrame(() => inputRef.current?.focus())
  }
  const close = () => dialogRef.current?.close()

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (busy.current) return

    const check = checkProfessionalEmail(email)
    if (!check.ok) {
      setError(check.reason)
      setStatus('idle')
      inputRef.current?.focus()
      return
    }

    busy.current = true
    setError(null)
    setStatus('loading')
    try {
      const res = await fetch(siteData.personal.cvUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: check.email }),
      })
      if (!res.ok) {
        const reason = (await res.json().catch(() => null))?.error
        if (reason === 'empty' || reason === 'format' || reason === 'domain') {
          setError(reason)
          setStatus('idle')
          inputRef.current?.focus()
          return
        }
        throw new Error(String(res.status))
      }
      if (!(res.headers.get('content-type') ?? '').includes('application/pdf')) throw new Error('type')

      const url = URL.createObjectURL(await res.blob())
      const a = document.createElement('a')
      a.href = url
      a.download = 'CV-Faal-Saiba.pdf'
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 10_000)
      setStatus('done')
    } catch {
      setStatus('failed')
    } finally {
      busy.current = false
    }
  }

  const loading = status === 'loading'

  return (
    <>
      <button type="button" onClick={open} aria-haspopup="dialog" className={className}>
        {children}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={ids.title}
        aria-describedby={ids.intro}
        onClick={e => { if (e.target === e.currentTarget) close() }}
        className="cv-dialog m-auto w-[calc(100%-2rem)] max-w-[460px] rounded-[16px] bg-paper p-0 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.65)] backdrop:bg-cover2/75 backdrop:backdrop-blur-[2px]"
      >
        <div className="relative px-6 sm:px-8 pt-7 pb-7">
          <button
            type="button"
            onClick={close}
            aria-label={g.close}
            className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full text-ink2 transition-colors duration-200 hover:bg-ink/[0.06] hover:text-ink"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5" aria-hidden>
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <h2 id={ids.title} className="display-wide pr-10 text-[22px] font-bold leading-tight">{g.title}</h2>
          <p id={ids.intro} className="mt-2 text-[15.5px] leading-[1.6] text-ink2">{g.intro}</p>

          {status === 'done' ? (
            <div className="mt-6">
              <p role="status" className="flex items-center gap-2.5 text-[16px] font-semibold text-green">
                <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-green" />
                {g.success}
              </p>
              <button
                type="button"
                onClick={close}
                className="mt-6 inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-ink px-6 py-3.5 text-[15px] font-semibold transition-colors duration-200 hover:bg-ink hover:text-paper"
              >
                {g.close}
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-6">
              <label htmlFor={ids.input} className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-ink">
                {g.label} <span aria-hidden className="text-red">*</span>
              </label>
              <input
                ref={inputRef}
                id={ids.input}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                required
                aria-required="true"
                aria-invalid={error ? true : undefined}
                aria-describedby={`${error ? ids.error + ' ' : ''}${ids.privacy}`}
                placeholder={g.placeholder}
                value={email}
                onChange={e => { setEmail(e.target.value); if (error) setError(null) }}
                disabled={loading}
                className={`mt-2 block w-full rounded-[10px] border-[1.5px] bg-white/70 px-4 py-3 text-[16px] text-ink placeholder:text-ink2/60 transition-colors duration-200 focus:bg-white disabled:opacity-60 ${
                  error ? 'border-red' : 'border-ink/40 hover:border-ink/70'
                }`}
              />
              <p id={ids.error} aria-live="polite" className="mt-2 min-h-[1.4em] text-[14.5px] font-medium leading-snug text-red">
                {error ? g.errors[error] : ''}
              </p>

              {status === 'failed' && (
                <p role="alert" className="mt-1 rounded-[10px] border border-red/40 bg-red/[0.06] px-4 py-3 text-[14.5px] leading-snug text-red">
                  {g.failed}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                aria-disabled={loading || undefined}
                className="mt-4 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-cover px-6 py-3.5 text-[15px] font-semibold text-paper transition-colors duration-200 hover:bg-blue disabled:cursor-wait disabled:opacity-70 disabled:hover:bg-cover sm:w-auto"
              >
                {loading ? (
                  <span aria-hidden className="h-[18px] w-[18px] rounded-full border-2 border-paper/40 border-t-paper motion-safe:animate-spin" />
                ) : (
                  <DownloadIcon className="w-[18px] h-[18px]" />
                )}
                {loading ? g.submitting : status === 'failed' ? g.retry : g.submit}
              </button>

              <p id={ids.privacy} className="mt-5 text-[13px] leading-[1.55] text-ink2">{g.privacy}</p>
            </form>
          )}
        </div>
      </dialog>
    </>
  )
}
