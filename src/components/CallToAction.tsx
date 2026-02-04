'use client'

import { motion } from 'framer-motion'
import { MessageCircle, ArrowRight, Mail, Phone, MapPin } from 'lucide-react'
import { useI18n } from '@/contexts/I18nContext'

const CallToAction = () => {
  const { t } = useI18n()
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-primary via-primary-dark to-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      <div className="absolute top-10 right-10 w-64 h-64 bg-purple-500/20 rounded-full filter blur-3xl animate-float" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-pink-500/20 rounded-full filter blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-8">
              <MessageCircle className="w-4 h-4 text-white mr-2" />
              <span className="text-white text-sm font-medium">{t('contact.badge')}</span>
            </div>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            {t('contact.title')}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-pink-200">
              {t('contact.titleHighlight')}
            </span>
          </motion.h2>

          <motion.p
            className="text-xl text-white/80 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {t('contact.description')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <motion.button
              className="px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:shadow-2xl transition-all duration-300 flex items-center group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('contact.requestConsultation')}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('contact.scheduleDemo')}
            </motion.button>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="grid md:grid-cols-3 gap-8 mt-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-2">{t('contact.callUs')}</h4>
              <p className="text-white/70 text-sm">+966 50 123 4567</p>
            </motion.div>

            <motion.div
              className="text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-2">{t('contact.emailUs')}</h4>
              <p className="text-white/70 text-sm">info@azmfintech.sa</p>
            </motion.div>

            <motion.div
              className="text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-2">{t('contact.visitUs')}</h4>
              <p className="text-white/70 text-sm">Riyadh, Saudi Arabia</p>
            </motion.div>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            className="mt-16 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-white/80 text-sm">
              <span dangerouslySetInnerHTML={{ __html: t('contact.socialProof') }} />
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default CallToAction