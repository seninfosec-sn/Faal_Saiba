'use client'

import Link from 'next/link'
import { useState } from 'react'

const navLinks = [
  { href: '#about',          label: 'À propos' },
  { href: '#experience',     label: 'Expérience' },
  { href: '#projects',       label: 'Projets' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact',        label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b border-accent/15 px-8 flex items-center justify-between h-[60px] bg-[rgba(5,9,15,0.92)] backdrop-blur-md">
      <Link
        href="/"
        className="font-mono text-[13px] text-accent tracking-[0.08em] hover:text-accent/80 transition-colors"
      >
        FS.security
      </Link>

      {/* Desktop links */}
      <ul className="hidden md:flex gap-8 list-none">
        {navLinks.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              className="font-mono text-[11px] tracking-[0.12em] uppercase text-muted hover:text-accent transition-colors duration-200"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden bg-transparent border-0 cursor-pointer text-accent font-mono text-lg leading-none"
        aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
      >
        {open ? '✕' : '☰'}
      </button>

      {/* Mobile dropdown */}
      {open && (
        <div className="fixed top-[60px] left-0 right-0 bg-bg2 border-b border-accent/15 px-8 py-6 flex flex-col gap-5 z-40 md:hidden">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="font-mono text-[13px] tracking-[0.1em] uppercase text-muted hover:text-accent transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
