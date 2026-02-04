import '../globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'AZM Fintech - Digital Transformation Solutions',
  description: 'Leading fintech solutions provider for digital transformation, payment systems, and financial innovation in Saudi Arabia.',
}

export default function LocaleLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div>
      {children}
    </div>
  )
}