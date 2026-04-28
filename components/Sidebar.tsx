import { siteData } from '@/lib/data'

const navLinks = [
  { href: '#about',          num: '01', label: 'À propos' },
  { href: '#experience',     num: '02', label: 'Expérience' },
  { href: '#projects',       num: '03', label: 'Projets' },
  { href: '#certifications', num: '04', label: 'Certifications' },
  { href: '#contact',        num: '05', label: 'Contact' },
]

const { personal } = siteData

export default function Sidebar() {
  return (
    <aside className="scan-lines bg-sidebar border-b border-accent/20 md:border-b-0 md:border-r md:sticky md:top-0 md:h-screen md:overflow-y-auto flex flex-col z-10">

      {/* ── Profile ── */}
      <div className="px-7 py-9 flex flex-col items-center text-center border-b border-accent/15">

        {/* Avatar */}
        <div className="relative mb-5">
          <div
            className="w-[90px] h-[90px] rounded-full bg-surface2 border-2 border-accent/60 flex items-center justify-center"
            style={{ boxShadow: '0 0 24px rgba(94,165,41,0.25), inset 0 0 16px rgba(94,165,41,0.05)' }}
          >
            <span className="font-mono text-[22px] font-bold text-accent select-none">FS</span>
          </div>
          {/* "online" indicator */}
          <span className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-accent border-2 border-sidebar" />
        </div>

        <h1 className="glitch-name font-mono text-[16px] font-bold text-primary tracking-[0.04em] leading-tight mb-1">
          Faal Saiba
        </h1>
        <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-accent mb-4">
          {personal.tagline}
        </p>

        {/* Specialization chips */}
        <div className="flex flex-wrap gap-1.5 justify-center">
          {['GRC', 'SOC', 'NIST', 'IAM', 'OACI'].map(tag => (
            <span
              key={tag}
              className="font-mono text-[10px] bg-accent/[0.08] text-accent border border-accent/25 px-2 py-0.5 rounded-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav className="px-5 py-5 border-b border-accent/15">
        <p className="font-mono text-[9px] tracking-[0.25em] uppercase text-muted mb-3 px-2">Navigation</p>
        <ul className="flex flex-col gap-0.5 list-none">
          {navLinks.map(({ href, num, label }) => (
            <li key={href}>
              <a
                href={href}
                className="flex items-center gap-3 font-mono text-[12px] text-muted hover:text-primary hover:bg-accent/[0.06] px-3 py-2 rounded-sm transition-all duration-200 group"
              >
                <span className="text-accent/50 group-hover:text-accent transition-colors text-[10px] tracking-wider">
                  {num}
                </span>
                <span className="group-hover:text-primary transition-colors">{label}</span>
                <span className="ml-auto text-accent/0 group-hover:text-accent/60 transition-colors text-[10px]">▸</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ── Contact info ── */}
      <div className="px-7 py-5 border-b border-accent/15 flex flex-col gap-2.5">
        <p className="font-mono text-[9px] tracking-[0.25em] uppercase text-muted mb-1">Contact</p>
        <a
          href={`mailto:${personal.email}`}
          className="font-mono text-[11px] text-muted hover:text-accent transition-colors truncate"
        >
          <span className="text-accent mr-1.5">@</span>{personal.email}
        </a>
        <span className="font-mono text-[11px] text-muted">
          <span className="text-accent mr-1.5">#</span>{personal.phone}
        </span>
        <span className="font-mono text-[11px] text-muted">
          <span className="text-accent mr-1.5">⌖</span>{personal.location}
        </span>
      </div>

      {/* ── Stats ── */}
      <div className="px-7 py-6 mt-auto">
        <div className="grid grid-cols-3 gap-3 text-center">
          {personal.stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center gap-1 p-2 border border-accent/10 rounded-sm bg-surface/50">
              <span className="font-mono text-[1.3rem] font-bold text-accent leading-none">{value}</span>
              <span className="font-mono text-[9px] text-muted tracking-[0.06em] uppercase leading-tight">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}
