'use client'

import { useState } from 'react'
import { useI18n } from '@/contexts/I18nContext'
import { Globe, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const LanguageSwitcher = () => {
  const { locale, setLocale, t } = useI18n()
  const [isOpen, setIsOpen] = useState(false)

  const languages = [
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'en', name: 'English', flag: '🇬🇧' }
  ]

  const currentLanguage = languages.find(lang => lang.code === locale)

  const handleLanguageChange = (newLocale: 'ar' | 'en') => {
    setLocale(newLocale)
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
          locale === 'ar' 
            ? 'bg-primary text-white hover:bg-primary-dark' 
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Globe className="w-4 h-4" />
        {/* <span className="text-sm">{currentLanguage?.flag}</span> */}
        <span className="hidden sm:inline text-sm pr-1"> {currentLanguage?.name} </span>
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`absolute top-full mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50 ${
              locale === 'ar' ? 'left-0' : 'right-0'
            }`}
          >
            {languages.map((language) => (
              <motion.button
                key={language.code}
                onClick={() => handleLanguageChange(language.code as 'ar' | 'en')}
                className={`w-full px-4 py-3 flex items-center space-x-3 text-left hover:bg-gray-50 transition-colors duration-200 ${
                  locale === language.code ? 'bg-primary/10 text-primary' : 'text-gray-700'
                }`}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* <span className="text-lg">{language.flag}</span> */}
                <span className="font-medium pl-1"> {language.name} </span>
                {locale === language.code && (
                  <div className="w-2 h-2 bg-primary rounded-full ml-auto" />
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop to close dropdown */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}

export default LanguageSwitcher