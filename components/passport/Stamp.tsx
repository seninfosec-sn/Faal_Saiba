'use client'

import { useEffect, useRef, useState } from 'react'

type Shape = 'rect' | 'oval' | 'circle'

interface StampProps {
  code: string
  place: string
  date: string
  label: string
  ink: string
  shape: Shape
  tilt: number
}

/* A visa entry stamp. Visible by default; when motion is allowed and
   it starts below the fold, it lands once as it scrolls into view. */
export default function Stamp({ code, place, date, label, ink, shape, tilt }: StampProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'idle' | 'ready' | 'landed'>('idle')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return
    setState('ready')
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('landed')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -18% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const radius = shape === 'circle' ? '50%' : shape === 'oval' ? '50%' : '10px'
  const dims = shape === 'circle' ? 'w-[196px] h-[196px]' : 'w-[236px] h-[168px]'

  return (
    <div
      ref={ref}
      data-state={state === 'idle' ? undefined : state}
      className={`stamp relative ${dims} shrink-0 select-none`}
      style={{ ['--tilt' as string]: `${tilt}deg`, color: ink, mixBlendMode: 'multiply' }}
      aria-hidden
    >
      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        style={{
          border: `3px solid ${ink}`,
          borderRadius: radius,
          outline: `1.5px solid ${ink}`,
          outlineOffset: '-9px',
        }}
      >
        <span className="relative display-wide font-bold text-[10px] tracking-[0.22em] uppercase opacity-90">{label} · {place}</span>
        <span className="relative display-wide font-extrabold text-[34px] leading-none my-2 tracking-[0.02em]">{code}</span>
        <span className="relative font-mono text-[10px] tracking-[0.08em] uppercase">{date}</span>
      </div>
    </div>
  )
}
