import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AURA — Wellness inspired by nature',
  description: 'A smart wellness ring engineered with nano-precision sensors for sleep, stress, and recovery.',
  openGraph: {
    title: 'AURA',
    description: 'Wellness inspired by nature.',
    type: 'website'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
