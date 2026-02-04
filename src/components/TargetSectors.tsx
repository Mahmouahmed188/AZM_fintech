'use client'

import { motion } from 'framer-motion'
import { Briefcase, DollarSign, Users, ArrowRight, CheckCircle } from 'lucide-react'
import { useI18n } from '@/contexts/I18nContext'

const TargetSectors = () => {
  const { t } = useI18n()
  
  const sectors = [
    {
      icon: Briefcase,
      title: t('sectors.business.title'),
      description: t('sectors.business.description'),
      points: [
        t('sectors.business.point1'),
        t('sectors.business.point2')
      ],
      delay: 0,
    },
    {
      icon: DollarSign,
      title: t('sectors.financial.title'),
      description: t('sectors.financial.description'),
      points: [
        t('sectors.financial.point1'),
        t('sectors.financial.point2'),
        t('sectors.financial.point3')
      ],
      delay: 0.2,
    },
    {
      icon: Users,
      title: t('sectors.endUser.title'),
      description: t('sectors.endUser.description'),
      points: [
        t('sectors.endUser.point1'),
        t('sectors.endUser.point2')
      ],
      delay: 0.4,
    },
  ]

  return (
    <section id="sectors" className="py-20 bg-gray-50">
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
            {t('sectors.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('sectors.subtitle')}
          </p>
        </motion.div>

        {/* Sectors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sectors.map((sector, index) => (
            <motion.div
              key={sector.title}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover-glow"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: sector.delay }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              {/* Card Header */}
              <div className="relative h-48 bg-gradient-to-br from-primary to-primary-light p-6 flex items-center justify-center">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full filter blur-2xl"></div>
                <div className="relative z-10 text-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <sector.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{sector.title}</h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <p className="text-gray-600 mb-4 text-center">{sector.description}</p>
                
                <div className="space-y-3">
                  {sector.points.map((point, pointIndex) => (
                    <motion.div
                      key={pointIndex}
                      className="flex items-start space-x-2"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: sector.delay + pointIndex * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-gray-700 text-sm leading-relaxed">{point}</p>
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  className="mt-6 w-full flex items-center justify-center space-x-2 text-primary font-medium hover:text-primary-dark transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>{t('sectors.learnMore')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-gray-600 mb-6">
            {t('sectors.readyToTransform')}
          </p>
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-primary to-primary-light text-white font-semibold rounded-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {t('sectors.exploreSolutions')}
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default TargetSectors