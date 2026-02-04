'use client'

import { motion } from 'framer-motion'
import { useI18n } from '@/contexts/I18nContext'
import { Home, Search, ArrowLeft, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import Logo from '@/components/Logo'

export default function NotFound() {
  const { t, isRTL } = useI18n()

  const floatingElements = [
    {
      initial: { opacity: 0, scale: 0 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.5, delay: 0.2 }
    },
    {
      initial: { opacity: 0, x: -20 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: 0.8, delay: 0.4 }
    },
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 1, delay: 0.6 }
    },
    {
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1.2 },
      transition: { duration: 4, repeat: Infinity }
    },
    {
      initial: { opacity: 0, scale: 0.8 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.6, delay: 0.8 }
    },
    {
      initial: { opacity: 0, y: -20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.7, delay: 1.0 }
    },
    {
      initial: { opacity: 0, x: 20 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: 0.8, delay: 1.2 }
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 bg-primary/10 rounded-full filter blur-3xl"
          initial={floatingElements[0].initial}
          animate={{
            ...floatingElements[0].animate,
            x: [0, 100, 0],
            y: [0, -100, 0]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl"
          initial={floatingElements[1].initial}
          animate={{
            ...floatingElements[1].animate,
            x: [0, -100, 0],
            y: [0, 100, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="absolute top-12 right-12 w-72 h-72 bg-pink-500/20 rounded-full filter blur-2xl"
          {...floatingElements[2]}
        />
      </div>

      {/* 404 Content */}
      <div className="relative z-10 text-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          {/* Error Number */}
          <motion.div
            {...floatingElements[3]}
            className="mb-8"
          >
            <div className="text-8xl md:text-9xl font-bold text-gray-300 mb-4">
              4
            </div>
            <div className="text-2xl md:text-4xl font-bold text-gray-400 mb-8">
              {t('404.error')}
            </div>
          </motion.div>

          {/* Error Message */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-3xl md:text-5xl font-bold text-gradient mb-6"
            dir={isRTL ? 'rtl' : 'ltr'}
          >
            {t('404.title')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-lg text-gray-600 mb-12 max-w-md mx-auto"
            dir={isRTL ? 'rtl' : 'ltr'}
          >
            {t('404.description')}
          </motion.p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.div {...floatingElements[4]}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary to-primary-light text-white font-semibold rounded-lg hover:shadow-xl transition-all duration-300 group"
                >
                  <Home className={`w-5 h-5 mr-2 ${isRTL ? 'rotate-180' : ''}`} />
                  {t('404.backHome')}
                </Link>
              </motion.div>
            </motion.div>

            <motion.div {...floatingElements[5]}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/search"
                  className="inline-flex items-center px-8 py-4 bg-white text-primary font-semibold rounded-lg border-2 border-primary hover:shadow-lg transition-all duration-300 group"
                >
                  <Search className={`w-5 h-5 mr-2 ${isRTL ? 'rotate-180' : ''}`} />
                  {t('404.search')}
                </Link>
              </motion.div>
            </motion.div>

            <motion.div {...floatingElements[6]}>
              <motion.button
                onClick={() => window.history.back()}
                className="inline-flex items-center px-8 py-4 bg-gray-100 text-gray-700 font-medium rounded-lg border border-gray-300 hover:bg-gray-200 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowLeft className={`w-5 h-5 mr-2 ${isRTL ? 'rotate-180' : ''}`} />
                {t('404.goBack')}
              </motion.button>
            </motion.div>
          </div>

          {/* Helpful Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="mt-16 pt-8 border-t border-gray-200"
          >
            <div className="max-w-md mx-auto">
              <h3 className="text-lg font-semibold text-gray-800 mb-6 text-center">
                {t('404.helpfulLinks')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.a
                  href="/about"
                  className="flex items-center p-4 bg-white rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all duration-300"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.6 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  dir={isRTL ? 'rtl' : 'ltr'}
                >
                  <div className={`w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3 ${isRTL ? 'ml-3' : 'mr-3'}`}>
                    <Home className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-gray-800">{t('404.about')}</div>
                    <div className="text-sm text-gray-600">{t('404.aboutDesc')}</div>
                  </div>
                </motion.a>

                <motion.a
                  href="/services"
                  className="flex items-center p-4 bg-white rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all duration-300"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.7 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  dir={isRTL ? 'rtl' : 'ltr'}
                >
                  <div className={`w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3 ${isRTL ? 'ml-3' : 'mr-3'}`}>
                    <RefreshCw className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-gray-800">{t('404.services')}</div>
                    <div className="text-sm text-gray-600">{t('404.servicesDesc')}</div>
                  </div>
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Refresh Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
            className="mt-8 text-center"
          >
            <motion.button
              onClick={() => window.location.reload()}
              className="inline-flex items-center px-6 py-3 bg-gray-100 text-gray-600 font-medium rounded-lg border border-gray-300 hover:bg-gray-200 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              {t('404.refresh')}
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-2' : 'space-x-2'}`}>
            <Logo size="md" />
            <span className="text-xl font-bold text-gradient">
              AZM Fintech
            </span>
          </div>
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  )
}