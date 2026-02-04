'use client'

import { motion } from 'framer-motion'
import { ExternalLink, ArrowRight } from 'lucide-react'
import { useI18n } from '@/contexts/I18nContext'

const Projects = () => {
  const { t } = useI18n()
  
  const projects = [
    {
      title: t('projects.nafith.title'),
      description: t('projects.nafith.description'),
      category: t('projects.nafith.category'),
      delay: 0,
    },
    {
      title: t('projects.ejar.title'),
      description: t('projects.ejar.description'),
      category: t('projects.ejar.category'),
      delay: 0.1,
    },
    {
      title: t('projects.jood.title'),
      description: t('projects.jood.description'),
      category: t('projects.jood.category'),
      delay: 0.2,
    },
    {
      title: t('projects.rsd.title'),
      description: t('projects.rsd.description'),
      category: t('projects.rsd.category'),
      delay: 0.3,
    },
    {
      title: t('projects.waqfy.title'),
      description: t('projects.waqfy.description'),
      category: t('projects.waqfy.category'),
      delay: 0.4,
    },
    {
      title: t('projects.contracts.title'),
      description: t('projects.contracts.description'),
      category: t('projects.contracts.category'),
      delay: 0.5,
    },
  ]

  return (
    <section id="projects" className="py-20 bg-gray-50">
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
            {t('projects.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('projects.subtitle')}
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover-glow"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: project.delay }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              {/* Project Image/Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-primary to-primary-light p-6">
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                    {project.category}
                  </span>
                </div>
                <div className="flex items-center justify-center h-full">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-2xl">
                      {project.title.substring(0, 2).toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <motion.button
                  className="flex items-center space-x-2 text-primary font-medium hover:text-primary-dark transition-colors duration-300"
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                 >
                   <span>{t('projects.viewCaseStudy')}</span>
                   <ArrowRight className="w-4 h-4" />
                 </motion.button>
               </div>
             </motion.div>
           ))}
         </div>

         {/* View All Projects CTA */}
         <motion.div
           className="mt-16 text-center"
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.6 }}
           viewport={{ once: true }}
         >
           <motion.button
             className="px-8 py-4 bg-gradient-to-r from-primary to-primary-light text-white font-semibold rounded-lg hover:shadow-xl transition-all duration-300 inline-flex items-center space-x-2"
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
           >
             <span>{t('projects.viewAllProjects')}</span>
             <ExternalLink className="w-5 h-5" />
           </motion.button>
         </motion.div>
      </div>
    </section>
  )
}

export default Projects