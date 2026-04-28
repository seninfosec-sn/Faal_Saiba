interface SectionHeaderProps {
  title: string
}

/* Replicates the template style:
   Bold white title
   [green bar][yellow bar][thin line extending right] */
export default function SectionHeader({ title }: SectionHeaderProps) {
  return (
    <div className="mb-8">
      <h2 className="font-sans font-bold text-primary text-[28px] tracking-tight leading-tight mb-3">
        {title}
      </h2>
      <div className="flex items-center gap-0.5">
        <div className="h-[3px] w-10 rounded-sm" style={{ background: 'var(--color-accent)' }} />
        <div className="h-[3px] w-6 rounded-sm" style={{ background: 'var(--color-yellow)', opacity: 0.8 }} />
        <div className="flex-1 h-px ml-1" style={{ background: 'rgba(255,255,255,0.07)' }} />
      </div>
    </div>
  )
}
