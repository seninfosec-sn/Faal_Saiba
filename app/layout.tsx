import type { Metadata } from 'next'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'

export const metadata: Metadata = {
  title: 'Faal Saiba — Cybersecurity Portfolio',
  description: "Cybersecurity professional — GRC, NIST audit, infrastructure security. 10+ years of experience in international organizations.",
  keywords: ['cybersecurity', 'GRC', 'NIST', 'audit', 'Dakar', 'Sénégal'],
  authors: [{ name: 'Faal Saiba' }],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
