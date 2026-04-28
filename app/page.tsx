import IconStrip      from '@/components/IconStrip'
import ProfilePanel   from '@/components/ProfilePanel'
import About          from '@/components/About'
import Experience     from '@/components/Experience'
import Projects       from '@/components/Projects'
import Certifications from '@/components/Certifications'
import Contact        from '@/components/Contact'
import Footer         from '@/components/Footer'
import LanguageToggle from '@/components/LanguageToggle'

export default function Home() {
  return (
    <div className="md:flex min-h-screen">

      {/* Far-left icon strip — desktop only */}
      <IconStrip />

      {/* Profile panel — sticky on desktop */}
      <ProfilePanel />

      {/* Scrollable main content */}
      <div className="flex-1 min-w-0 flex flex-col">

        {/* Top bar with language toggle */}
        <div
          className="sticky top-0 z-50 flex items-center justify-end px-6 py-3"
          style={{
            background: 'var(--color-bg)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <LanguageToggle />
        </div>

        <main>
          <About />
          <Experience />
          <Projects />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>

    </div>
  )
}
