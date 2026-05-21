import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: 'Dachdecker Flachdachbau Dibrani Erkheim | Flachdach-Experte',
  description: 'Ihr Flachdach-Spezialist in Erkheim & Unterallgäu – 5.0 ★ bei 4 Bewertungen. Flachdach-Neubau, Reparatur, Abdichtung & Entwässerung. Jetzt anrufen: +49 170 2257975',
  keywords: 'Flachdachbau Erkheim, Dachdecker Erkheim, Dibrani Flachdachbau, Flachdach Reparatur Unterallgäu, Flachdach Abdichtung Babenhausen, Flachdach Neuinstallation, Dachdecker Flachdachbau Dibrani',
  openGraph: {
    title: 'Dachdecker Flachdachbau Dibrani Erkheim | Flachdach-Experte',
    description: 'Ihr Flachdach-Spezialist in Erkheim & Unterallgäu – 5.0 ★ bei 4 Bewertungen. Flachdach-Neubau, Reparatur, Abdichtung & Entwässerung.',
    type: 'website',
    locale: 'de_DE',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className="scroll-smooth bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
