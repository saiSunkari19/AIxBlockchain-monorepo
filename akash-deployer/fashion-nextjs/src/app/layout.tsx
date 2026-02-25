import type { Metadata } from 'next'
import { Noto_Serif, Nunito_Sans } from 'next/font/google'
import './globals.css'

// Font optimization - following bundle-size optimization principles
const notoSerif = Noto_Serif({
  display: 'swap',
  weight: 'variable',
  variable: '--font-noto-serif',
  subsets: ['latin'],
})

const nunitoSans = Nunito_Sans({
  display: 'swap',
  weight: 'variable',
  variable: '--font-nunito-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Earth & Thread - Warm & Organic Fashion',
  description: 'Ethical essentials for the modern minimalist. Designed to feel like a second skin, crafted with respect for the planet.',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${notoSerif.variable} ${nunitoSans.variable}`}>
        {children}
      </body>
    </html>
  )
}
