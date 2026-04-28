import { siteData } from '@/lib/data'

export default function Hero() {
  const { personal } = siteData

  return (
    <div className="relative border-b border-accent/15 bg-surface px-10 py-14 overflow-hidden">

      {/* Background grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-accent) 1px, transparent 1px), linear-gradient(90deg, var(--color-accent) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
        aria-hidden
      />

      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 w-full h-[2px]"
        style={{ background: 'linear-gradient(to right, var(--color-accent), var(--color-yellow), transparent)' }}
      />

      {/* Terminal prompt */}
      <div className="font-mono text-[12px] text-muted mb-5 flex items-center gap-2">
        <span className="text-accent">root@portfolio</span>
        <span className="text-muted">:~$</span>
        <span className="text-primary">whoami</span>
      </div>

      {/* Title */}
      <h2 className="font-mono text-[clamp(1.4rem,3.5vw,2.4rem)] font-bold text-primary leading-[1.15] mb-5">
        <span className="text-accent">/</span>
        {personal.title.split(' · ').join(' · ')}
      </h2>

      {/* Description */}
      <p className="text-[15px] text-muted max-w-xl leading-[1.85] border-l-2 border-accent/40 pl-5">
        {personal.description}
      </p>

      {/* Available badge */}
      <div className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase bg-accent/[0.08] border border-accent/25 text-accent px-4 py-2 rounded-sm">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        Disponible — Open to opportunities
      </div>

      {/* Blinking cursor decoration */}
      <span
        className="cursor-blink absolute bottom-5 right-6 font-mono text-[11px] text-accent/30 select-none"
        aria-hidden
      >
        █
      </span>
    </div>
  )
}
