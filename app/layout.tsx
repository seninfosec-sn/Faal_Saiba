import type { Metadata } from 'next'
import { Archivo, Public_Sans, Martian_Mono } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'

const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' })
const publicSans = Public_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-public', display: 'swap' })
const martian = Martian_Mono({ subsets: ['latin'], axes: ['wdth'], variable: '--font-martian', display: 'swap' })

export const metadata: Metadata = {
  title: 'Faal Saiba — Cybersecurity & GRC',
  description:
    'Cybersecurity & GRC — ISO 27001, Business Continuity & IAM. IS Audit & AI Governance (Executive Master, Paris Dauphine-PSL). 10+ years ICT at AFCAC, ICAO, UNHCR.',
  keywords: ['cybersecurity', 'GRC', 'ISO 27001', 'NIST', 'IAM', 'audit', 'Dakar', 'Sénégal'],
  authors: [{ name: 'Faal Saiba' }],
}

/* Direction contract (source only, not shipped):
THESIS: A professional passport. The opening is an identity data page and every mission is a visa stamp. It refuses the neon-green-on-black hacker terminal and the white corporate CV.
OWN-WORLD: Security paper (#F4F2EA) with generated guilloche rosettes, navy cover (#12223D) with gold foil, stamp inks (green, violet, blue, red), bilingual field labels, an MRZ band, manila case-file folders. Archivo expanded caps, Public Sans, Martian Mono only for MRZ and dates.
STORY: Within seconds a recruiter reads seniority (10+ yrs, AFCAC/ICAO/UNHCR) and speciality (GRC, ISO 27001, IAM). Stamps then prove the route, and the back cover asks for contact or the CV.
FIRST VIEWPORT: Navy cover band; a large data page card holds the photo plus ghost image on the left, NAME in expanded caps, profession, six bilingual fields, Contact and CV actions, and the MRZ across the bottom.
FORM: Passport / laissez-passer, grounded candidate 4 of 7, seed key 8b4fccc0.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
*/

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${archivo.variable} ${publicSans.variable} ${martian.variable}`}>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
