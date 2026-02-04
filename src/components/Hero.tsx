'use client'

import { motion } from 'framer-motion'
import { useI18n } from '@/contexts/I18nContext'
import { ArrowRight, Sparkles, TrendingUp, Shield, Zap, Waves, DollarSign, BarChart3, CreditCard } from 'lucide-react'

const Hero = () => {
  const { locale, isRTL, t } = useI18n()
  
  const floatingShapes = [
    { icon: Sparkles, delay: 0, x: -120, y: -80, size: 'w-6 h-6' },
    { icon: TrendingUp, delay: 0.8, x: 140, y: 60, size: 'w-8 h-8' },
    { icon: Shield, delay: 1.6, x: -80, y: 120, size: 'w-7 h-7' },
    { icon: Zap, delay: 2.4, x: 100, y: -140, size: 'w-5 h-5' },
    { icon: DollarSign, delay: 3.2, x: -150, y: 40, size: 'w-6 h-6' },
    { icon: BarChart3, delay: 4.0, x: 160, y: -100, size: 'w-7 h-7' },
    { icon: CreditCard, delay: 4.8, x: 80, y: 160, size: 'w-5 h-5' },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Premium Multi-Layer Background */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950" />
        
        {/* Secondary gradient layer */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#9C4C9D]/5 via-transparent to-purple-900/10" />
        
        {/* Radial gradient vignette */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-slate-950/50 to-slate-950" />
      </div>
      
      {/* Enhanced Noise Texture with Multiple Layers */}
      <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgbnVtT2N0YXZlcz0iNCIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjxmZUNvbG9yTWF0cml4IHZhbHVlcz0iMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMC4xIDAiLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjYSkiIG9wYWNpdHk9IjEiLz48L3N2Zz4=')]"></div>
      <div className="absolute inset-0 opacity-[0.01] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii45IiBudW1PY3RhdmVzPSIyIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdmFsdWVzPSIwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwLjA1IDAiLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjYSkiIG9wYWNpdHk9IjEiLz48L3N2Zz4=')]"></div>
      
      {/* Multiple Animated Gradient Orbs with Enhanced Movement */}
      <motion.div
        className="absolute -top-48 -left-32 w-[800px] h-[800px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(156, 76, 157, 0.25) 0%, rgba(156, 76, 157, 0.1) 40%, transparent 70%)',
          filter: 'blur(80px)'
        }}
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -60, 80, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
      
      <motion.div
        className="absolute -bottom-48 -right-32 w-[900px] h-[900px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(147, 51, 234, 0.2) 0%, rgba(236, 72, 153, 0.1) 50%, transparent 70%)',
          filter: 'blur(100px)'
        }}
        animate={{
          x: [0, -100, 60, 0],
          y: [0, 80, -40, 0],
          scale: [1, 0.9, 1.05, 1],
        }}
        transition={{
          duration: 38,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />

      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 60%)',
          filter: 'blur(120px)'
        }}
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: 'linear'
        }}
      />

      {/* Premium Grid Pattern with Multiple Sizes */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(156,76,157,0.02)_2px,transparent_2px),linear-gradient(to_bottom,rgba(156,76,157,0.02)_2px,transparent_2px)] bg-[size:100px_100px]" />
      
      {/* Enhanced Floating Elements with Better Trails */}
      {floatingShapes.map((shape, index) => (
        <motion.div
          key={index}
          className="absolute"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0.15, 0.4, 0.15],
            scale: [0.8, 1.3, 0.8],
            x: [shape.x, shape.x + 40, shape.x - 20, shape.x],
            y: [shape.y, shape.y - 40, shape.y + 30, shape.y],
            rotate: [0, 360],
          }}
          transition={{
            duration: 10 + index * 1.5,
            delay: shape.delay,
            repeat: Infinity,
            ease: 'easeInOut',
            times: [0, 0.33, 0.66, 1]
          }}
          style={{
            [isRTL ? 'right' : 'left']: '50%',
            top: '50%',
          }}
        >
          <div className="relative">
            {/* Glow effect */}
            <div 
              className={`absolute inset-0 ${shape.size} bg-[#9C4C9D] rounded-full blur-lg opacity-30`}
            />
            <shape.icon className={`${shape.size} text-[#9C4C9D] relative z-10`} />
          </div>
        </motion.div>
      ))}

      {/* Enhanced Light Rays with Multiple Layers */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full opacity-30"
        animate={{
          background: [
            'conic-gradient(from 0deg at 50% 50%, transparent, rgba(156, 76, 157, 0.08), rgba(236, 72, 153, 0.05), transparent)',
            'conic-gradient(from 90deg at 50% 50%, transparent, rgba(236, 72, 153, 0.05), rgba(156, 76, 157, 0.08), transparent)',
            'conic-gradient(from 180deg at 50% 50%, transparent, rgba(156, 76, 157, 0.08), rgba(168, 85, 247, 0.06), transparent)',
            'conic-gradient(from 270deg at 50% 50%, transparent, rgba(168, 85, 247, 0.06), rgba(236, 72, 153, 0.05), transparent)',
            'conic-gradient(from 360deg at 50% 50%, transparent, rgba(156, 76, 157, 0.08), rgba(236, 72, 153, 0.05), transparent)'
          ]
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: 'linear'
        }}
      />

      {/* Floating Particles Effect */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#9C4C9D] rounded-full"
            initial={{
              x: Math.random() * 100 - 50,
              y: Math.random() * 100 - 50,
              opacity: 0,
            }}
            animate={{
              x: Math.random() * 200 - 100,
              y: Math.random() * 200 - 100,
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              delay: Math.random() * 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
            }}
          />
        ))}
      </div>

      {/* Hero Content with Premium Spacing */}
      <div className="container mx-auto px-6 relative z-10 mt-28">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#9C4C9D]/25 via-purple-600/20 to-pink-600/15 backdrop-blur-xl rounded-full border border-[#9C4C9D]/30 shadow-2xl">
              <div className="w-3 h-3 bg-gradient-to-r from-[#9C4C9D] to-purple-400 rounded-full animate-pulse mr-4 shadow-lg" />
              <span className="text-white/95 text-sm font-semibold tracking-wide uppercase px-1">{t('hero.badge')}</span>
              <Sparkles className="ml-3 w-5 h-5 text-[#9C4C9D] animate-pulse" />
            </div>
          </motion.div>

          <motion.h1
            className="text-7xl md:text-9xl font-black text-white mb-10 leading-tight tracking-tighter"
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              duration: 1.5, 
              delay: 0.3,
              ease: 'easeOut'
            }}
            dir={isRTL ? 'rtl' : 'ltr'}
          >
            <span className="block mb-3 font-bold">{t('hero.title')}</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#9C4C9D] via-purple-400 via-pink-400 to-[#9C4C9D] animate-gradient bg-[length:300%_auto] font-black">
              {t('hero.subtitle')}
            </span>
          </motion.h1>

          <motion.p
            className="text-2xl md:text-4xl text-white/75 mb-20 max-w-4xl leading-relaxed font-light"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 1.3, 
              delay: 0.5,
              ease: 'easeOut'
            }}
            dir={isRTL ? 'rtl' : 'ltr'}
          >
            {t('hero.description')}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-24"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 1.4, 
              delay: 0.7,
              ease: 'easeOut'
            }}
          >
            <motion.button
              className="group relative px-12 py-6 bg-gradient-to-r from-[#9C4C9D] via-purple-600 to-pink-600 text-white font-bold rounded-2xl shadow-2xl hover:shadow-[#9C4C9D]/40 transition-all duration-700 overflow-hidden"
              whileHover={{ 
                scale: 1.08,
                boxShadow: '0 25px 50px rgba(156, 76, 157, 0.4)'
              }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-[#9C4C9D] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
              <span className="relative flex items-center text-xl font-bold">
                {t('hero.cta1')}
                <ArrowRight className={`ml-4 w-6 h-6 group-hover:translate-x-2 transition-transform duration-400 ${isRTL ? 'rotate-180' : ''}`} />
              </span>
            </motion.button>

            <motion.button
              className="group px-12 py-6 bg-white/8 backdrop-blur-xl text-white font-bold rounded-2xl border border-white/15 hover:bg-[#9C4C9D]/15 hover:border-[#9C4C9D]/40 transition-all duration-500 shadow-xl hover:shadow-[#9C4C9D]/20"
              whileHover={{ 
                scale: 1.08,
                backgroundColor: 'rgba(156, 76, 157, 0.15)',
                borderColor: 'rgba(156, 76, 157, 0.4)'
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center text-xl font-bold">
                {t('hero.cta2')}
                <Waves className="ml-3 w-5 h-5 text-[#9C4C9D] group-hover:text-purple-400 transition-colors" />
              </span>
            </motion.button>
          </motion.div>

          {/* Premium Stats Section with Enhanced Animations */}
          <motion.div
            className={`grid grid-cols-1 md:grid-cols-3 gap-16 ${isRTL ? 'md:grid-flow-col-dense' : ''}`}
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 1.6, 
              delay: 0.9,
              ease: 'easeOut'
            }}
          >
            {[
              { value: '15+', label: t('hero.stats.years'), delay: 0 },
              { value: '500+', label: t('hero.stats.projects'), delay: 0.1 },
              { value: '50+', label: t('hero.stats.partners'), delay: 0.2 }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center group relative mb-8"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 1,
                  delay: 0.9 + stat.delay,
                  ease: 'easeOut'
                }}
                whileHover={{ scale: 1.1, y: -5 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#9C4C9D]/10 to-purple-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                <div className="text-5xl md:text-7xl font-black text-white mb-4 bg-gradient-to-r from-white via-white/80 to-white/60 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-white/70 text-xl font-bold group-hover:text-white/90 transition-colors">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Premium Scroll Indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 2 }}
      >
        <motion.div
          animate={{ y: [0, 16, 0] }}
          transition={{ 
            duration: 3, 
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="w-10 h-16 border-2 border-white/25 rounded-full flex justify-center shadow-2xl backdrop-blur-md bg-white/5"
        >
          <motion.div 
            className="w-2 h-4 bg-gradient-to-b from-[#9C4C9D] via-purple-400 to-pink-400 rounded-full mt-4 shadow-lg"
            animate={{ 
              opacity: [0.4, 1, 0.4],
              y: [0, 4, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        </motion.div>
      </motion.div>

      {/* Enhanced Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
    </section>
  )
}

export default Hero