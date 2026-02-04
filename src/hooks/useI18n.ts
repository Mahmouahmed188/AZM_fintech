'use client'

import { useTranslation } from 'next-i18next'

export function useI18n() {
  const { t, i18n } = useTranslation('common')
  
  const isRTL = i18n.language === 'ar'
  const locale = i18n.language as 'en' | 'ar'

  return {
    t,
    locale,
    isRTL,
    changeLanguage: i18n.changeLanguage
  }
}