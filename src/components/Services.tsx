'use client'

import { motion } from 'framer-motion'
import { CreditCard, Smartphone, Shield, Database, Globe, Brain, ArrowRight, CheckCircle } from 'lucide-react'
import { useI18n } from '@/contexts/I18nContext'

const Services = () => {
  const { t } = useI18n()
  
  const services = [
    {
      icon: CreditCard,
      title: t('services.edaat.title'),
      description: t('services.edaat.description'),
      features: [
        t('services.edaat.features.0'),
        t('services.edaat.features.1'),
        t('services.edaat.features.2')
      ],
      delay: 0,
    },
    {
      icon: Smartphone,
      title: t('services.digitalBanking.title'),
      description: t('services.digitalBanking.description'),
      features: [
        t('services.digitalBanking.features.0'),
        t('services.digitalBanking.features.1'),
        t('services.digitalBanking.features.2')
      ],
      delay: 0.1,
    },
    {
      icon: Globe,
      title: t('services.paymentInfrastructure.title'),
      description: t('services.paymentInfrastructure.description'),
      features: [
        t('services.paymentInfrastructure.features.0'),
        t('services.paymentInfrastructure.features.1'),
        t('services.paymentInfrastructure.features.2')
      ],
      delay: 0.2,
    },
    {
      icon: Brain,
      title: t('services.aiSolutions.title'),
      description: t('services.aiSolutions.description'),
      features: [
        t('services.aiSolutions.features.0'),
        t('services.aiSolutions.features.1'),
        t('services.aiSolutions.features.2')
      ],
      delay: 0.3,
    },
    {
      icon: Database,
      title: t('services.digitalTransformation.title'),
      description: t('services.digitalTransformation.description'),
      features: [
        t('services.digitalTransformation.features.0'),
        t('services.digitalTransformation.features.1'),
        t('services.digitalTransformation.features.2')
      ],
      delay: 0.4,
    },
    {
      icon: Shield,
      title: t('services.regulatoryCompliance.title'),
      description: t('services.regulatoryCompliance.description'),
      features: [
        t('services.regulatoryCompliance.features.0'),
        t('services.regulatoryCompliance.features.1'),
        t('services.regulatoryCompliance.features.2')
      ],
      delay: 0.5,
    },
  ]

  return (
    <section id="services" className="py-20 bg-white">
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
            {t('services.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: service.delay }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              {/* Card Background with Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-light rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
              
              {/* Card Content */}
              <div className="relative bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover-glow">
                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary-light rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <motion.button
                  className="flex items-center space-x-2 text-primary font-medium group-hover:text-primary-dark transition-colors duration-300"
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                 >
                   <span>{t('services.learnMore')}</span>
                   <ArrowRight className="w-4 h-4" />
                 </motion.button>
               </div>
             </motion.div>
           ))}
         </div>

         {/* Bottom CTA Section */}
         <motion.div
           className="mt-20 bg-gradient-to-r from-gray-50 to-gray-100 rounded-3xl p-12 text-center"
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.6 }}
           viewport={{ once: true }}
         >
           <h3 className="text-3xl font-bold text-gray-800 mb-4">
             {t('services.needCustom')}
           </h3>
           <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
             {t('services.customDesc')}
           </p>
           <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <motion.button
               className="px-8 py-4 bg-gradient-to-r from-primary to-primary-light text-white font-semibold rounded-lg hover:shadow-xl transition-all duration-300"
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
             >
               {t('services.requestCustom')}
             </motion.button>
             <motion.button
               className="px-8 py-4 bg-white text-primary font-semibold rounded-lg border-2 border-primary hover:bg-primary hover:text-white transition-all duration-300"
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
             >
               {t('services.viewAllServices')}
             </motion.button>
           </div>
         </motion.div>
      </div>
    </section>
  )
}

export default Services