'use client'

import { motion } from 'framer-motion'
import { Building2, Star, Award } from 'lucide-react'
import { useI18n } from '@/contexts/I18nContext'

const Partners = () => {
  const { t } = useI18n()
  
  const clients = [
    { name: 'Ministry of Justice', category: t('references.government') },
    { name: 'National Housing Company', category: t('references.realEstate') },
    { name: 'Ejar', category: t('references.realEstate') },
    { name: 'General Authority of Awqaf', category: t('references.government') },
    { name: 'Al Rajhi Bank', category: t('references.banking') },
    { name: 'National Commercial Bank', category: t('references.banking') },
    { name: 'Alinma Bank', category: t('references.banking') },
    { name: 'Arab National Bank', category: t('references.banking') },
    { name: 'Bank AlBilad', category: t('references.banking') },
    { name: 'Saudi Investment Bank', category: t('references.banking') },
    { name: 'Samba Bank', category: t('references.banking') },
    { name: 'Al Jazeera Bank', category: t('references.banking') },
    { name: 'Al Yusr', category: t('references.financing') },
    { name: 'Tayseer', category: t('references.financing') },
    { name: 'Nayifat', category: t('references.financing') },
    { name: 'Al Jazira Finance', category: t('references.financing') },
    { name: 'Tasheel', category: t('references.financing') },
  ]

  return (
    <section id="references" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
            {t('references.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('references.subtitle')}
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary-light rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-gray-800 mb-2">50+</div>
            <div className="text-gray-600">{t('references.trustedClients')}</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary-light rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-gray-800 mb-2">4.9/5</div>
            <div className="text-gray-600">{t('references.clientSatisfaction')}</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary-light rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-gray-800 mb-2">15+</div>
            <div className="text-gray-600">{t('references.yearsExperience')}</div>
          </div>
        </motion.div>

        {/* Clients Grid */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-3xl p-8 md:p-12">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {clients.map((client, index) => (
              <motion.div
                key={client.name}
                className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 hover-glow cursor-pointer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                {/* Logo Placeholder */}
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary-light/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-bold text-lg">
                    {client.name.substring(0, 2).toUpperCase()}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-gray-800 mb-1">{client.name}</h4>
                <p className="text-xs text-gray-500">{client.category}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Partner Logos Animation */}
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-600 mb-6">{t('references.manyPartners')}</p>
            <div className="flex justify-center items-center space-x-2">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 bg-primary rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.2,
                    repeat: Infinity,
                    repeatType: 'reverse',
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            {t('references.readyToJoin')}
          </h3>
          <p className="text-gray-600 mb-6">
            {t('references.partnerWithUs')}
          </p>
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-primary to-primary-light text-white font-semibold rounded-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {t('references.becomePartner')}
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Partners