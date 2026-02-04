import './globals.css'
import { I18nProvider } from '@/contexts/I18nContext'

export const metadata = {
  title: 'AZM Fintech - Digital Transformation Solutions',
  description: 'Leading fintech solutions provider for digital transformation, payment systems, and financial innovation in Saudi Arabia.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="font-sans">
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  )
}