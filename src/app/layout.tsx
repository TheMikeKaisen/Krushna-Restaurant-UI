import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '700'],
  style: ['normal', 'italic'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['300', '400', '500'],
})

export const metadata: Metadata = {
  title: "Krushna Pure Veg — Pune's Most Loved Vegetarian Restaurant",
  description:
    'Authentic pure vegetarian cuisine across 7 branches in Pune. North Indian, South Indian, Thali, Jain menu, Banquet & Catering.',
  keywords: ['pure veg restaurant pune', 'vegetarian thali pune', 'jain food pune', 'krushna pure veg'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
