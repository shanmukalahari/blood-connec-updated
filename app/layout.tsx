import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono, Noto_Sans_Kannada, Noto_Sans_Devanagari } from 'next/font/google'
import { LanguageProvider } from '@/lib/i18n'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-jakarta' })
const dmSans = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-mono' })
const notoKn = Noto_Sans_Kannada({ subsets: ['kannada'], weight: ['400', '600', '700'], variable: '--font-kn' })
const notoHi = Noto_Sans_Devanagari({ subsets: ['devanagari'], weight: ['400', '600', '700'], variable: '--font-hi' })

export const metadata: Metadata = {
  title: 'BloodConnect | Bengaluru Voluntary Blood Network',
  description: 'Find verified blood bank stock across Bengaluru, locate the nearest centre, and support voluntary blood donation.',
}

export const viewport: Viewport = { themeColor: '#9B1C31', colorScheme: 'light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${jakarta.variable} ${dmSans.variable} ${jetbrains.variable} ${notoKn.variable} ${notoHi.variable} font-sans antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
