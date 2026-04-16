import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Dentystka — Stomatologia Rodzinna Monika Gerc | Piaseczno',
  description:
    'Gabinet stomatologiczny w Piasecznie. Kompleksowe leczenie dzieci i dorosłych. Umów wizytę online. Gołkowska 17, Piaseczno.',
  keywords:
    'dentysta Piaseczno, stomatolog Piaseczno, stomatologia rodzinna, Monika Gerc, gabinet dentystyczny',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
