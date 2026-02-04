'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Locale = 'ar' | 'en'

// Translation data
const translations = {
  ar: {
    navigation: {
      about: 'عن أزم فينتك',
      sectors: 'القطاعات المستهدفة', 
      objectives: 'الأهداف',
      services: 'المنتجات والخدمات',
      projects: 'المشاريع',
      references: 'المراجع',
      partners: 'الشركاء',
      contact: 'اتصل بنا'
    },
    hero: {
      badge: 'قادة التحول الرقمي',
      title: 'تحويل التمويل بـ',
      subtitle: 'تكنولوجيا مبتكرة',
      description: 'قيادة مستقبل حلول التكنولوجيا المالية في المملكة العربية السعودية، وتمكين التحول الرقمي من خلال التكنولوجيا المتطورة والشراكات الاستراتيجية.',
      cta1: 'طلب استشارة',
      cta2: 'استكشف حلولنا',
      stats: {
        years: 'سنة من التميز',
        projects: 'مشروع ناجح',
        partners: 'شريك موثوق'
      }
    },
    about: {
      title: 'عن أزم فينتك',
      subtitle: 'ريادة مستقبل التكنولوجيا المالية في المملكة العربية السعودية بحلول مبتكرة تدفع التحول الرقمي.',
      mission: {
        title: 'مهمتنا',
        description: 'أن نكون الشريك التقني الرائد في تقديم حلول التكنولوجيا المالية المبتكرة وخدمات الاستشارات التنفيذية، مما يساهم في تحقيق رؤية المملكة العربية السعودية 2030.'
      },
      vision: {
        title: 'رؤيتنا',
        description: 'تمكين التحول الرقمي في القطاع المالي من خلال التكنولوجيا المتقدمة والشراكات الاستراتيجية.'
      },
      values: {
        title: 'قيمنا',
        description: 'التميز والابتكار والنزاهة والنهج الذي يركز على العميل يوجه كل ما نقوم به.'
      },
      description1: 'في <span class="font-bold text-primary">أزم فينتك</span> نسعى لأن نكون الشريك التقني الموثوق الرائد في تقديم حلول التكنولوجيا المالية المبتكرة وخدمات الاستشارات التنفيذية. نحن ملتزمون بالمساهمة في اقتصاد مزدهر وأمة طموحة من خلال تنفيذ مشاريع عالية التأثير تجمع بين الكفاءة والمرونة والتميز.',
      description2: 'يتوافق عملنا مع أهداف رؤية المملكة العربية السعودية 2030، مع تركيز قوي على تعزيز التحول الرقمي في القطاع المالي. نحن مكرسون لتمكين مؤسسات القطاع العام والخاص من خلال حلول استثنائية ومخصصة تلبي احتياجاتهم المتطورة.',
      sadadLicense: 'بفخر مرخص تحت نظام المدفوعات سداد، نقدم خدمات دفع رقمية آمنة وموثوقة ومتكاملة بالكامل.',
      stats: {
        sadadLicensed: 'مرخص سداد',
        digitalTransformation: 'التحول الرقمي',
        vision2030: 'رؤية 2030',
        certified: 'معتمد',
        leader: 'قائد',
        aligned: 'متوافق'
      }
    },
    sectors: {
      title: 'القطاعات المستهدفة',
      subtitle: 'هناك حاجة لإنشاء خدمات مالية مرتبطة بالبنوك والأطراف الأخرى ذات الصلة للاستجابة بشكل جيد لاحتياجات المستخدمين وجاهزة لمواكبة التطورات المستقبلية',
      business: {
        title: 'قطاع الأعمال',
        description: 'تمكين نماذج الأعمال الجديدة بحلول مالية مبتكرة',
        point1: 'وجود قطاع أعمال جديد لم يكن لديه خدمات تقديم مسبقة افتراضياً ويحتاج أفكار جديدة للمنتجات والخدمات',
        point2: 'العمل الحالي يتغير في الأسلوب بسبب تغير احتياجات المستهلكين'
      },
      financial: {
        title: 'الخدمات المالية',
        description: 'تحديث البنك التقديري للعصر الرقمي',
        point1: 'خدمات البنك الحالية في شكلها التقليدي غير كافية لخدمة نماذج الأعمال والمستخدمين الجدد',
        point2: 'وجود أنواع جديدة من نماذج الأعمال في حاجة إلى عمليات مالية متطورة وتقنياً متقدمة',
        point3: 'بدأت نماذج البنوك العالمية في التغيير نحو الخدمات المصرفية المفتوحة'
      },
      endUser: {
        title: 'المستخدم النهائي',
        description: 'تلبية التوقعات المتطورة للمستهلكين الع Modern',
        point1: 'المستخدم النهائي معتاد على أساليب غير تقليدية ومنفتح للتغيير والتطوير',
        point2: 'الافتراضية أصبحت أكثر استخداماً على نطاق واسع'
      },
      learnMore: 'اعرف المزيد',
      readyToTransform: 'هل أنت مستعد لتحويل عملياتك المالية؟',
      exploreSolutions: 'استكشف حلولنا'
    },
    services: {
      title: 'المنتجات والخدمات',
      subtitle: 'حلول التكنولوجيا المالية الشاملة المصممة لتسريع رحلة التحول الرقمي الخاص بك',
      edaat: {
        title: 'إيداعات',
        description: 'منصة فواتير ودفع متقدمة لسداد معتمدة من البنك المركزي السعودي كمؤسسة دفع',
        features: ['معتمد سداد', 'معاملات آمنة', 'دعم متعدد القنوات']
      },
      digitalBanking: {
        title: 'حلول البنوك الرقمية',
        description: 'حلول مالية مبتكرة وخدمات بنكية رقمية للمؤسسات المالية الحديثة',
        features: ['البنك المتنقل', 'تكامل API', 'معالجة في الوقت الفعلي']
      },
      paymentInfrastructure: {
        title: 'بنية الدفع التحتية',
        description: 'بنية تحتية للدفع الرقمي السلس والتكامل مع بوابات الدفع الرائدة',
        features: ['تكامل البوابة', 'توافق PCI', 'وصول عالمي']
      },
      aiSolutions: {
        title: 'حلول مدعومة بالذكاء الاصطناعي',
        description: 'تقنيات مدعومة بالذكاء الاصطناعي لرؤى مالية ذكية وأتمتة',
        features: ['التعلم الآلي', 'التحليلات التنبؤية', 'الأتمتة']
      },
      digitalTransformation: {
        title: 'التحول الرقمي',
        description: 'تحول رقمي من البداية إلى النهاية للمؤسسات المالية ومقدمي الخدمات',
        features: ['ترحيل السحابة', 'تكامل النظام', 'تحسين العمليات']
      },
      regulatoryCompliance: {
        title: 'الامتثال التنظيمي',
        description: 'حلول تقنية مخصصة مصممة لتلبية المتطلبات المالية والتنظيمية المحددة',
        features: ['إدارة الامتثال', 'تقييم المخاطر', 'أثر التدقيق']
      },
      learnMore: 'اعرف المزيد',
      needCustom: 'هل تحتاج إلى حل مخصص؟',
      customDesc: 'نتخصص في إنشاء حلول التكنولوجيا المالية المخصصة التي تلبي متطلبات عملك الفريدة واحتياجات الامتثال التنظيمي.',
      requestCustom: 'طلب حل مخصص',
      viewAllServices: 'عرض جميع الخدمات'
    },
    projects: {
      title: 'مشاريعنا',
      subtitle: 'تسليم بنجاح حلول التكنولوجيا المالية المتطورة التي تحول الأعمال وتدفع الابتكار الرقمي',
      nafith: {
        title: 'منصة نفذ',
        description: 'منصة مالية شاملة للعمليات البنكية السلسة',
        category: 'منصة بنكية'
      },
      ejar: {
        title: 'الفواتير والدفعات إيجار',
        description: 'نظام فوترة متكامل لإدارة الإيجارات العقارية',
        category: 'نظام الدفع'
      },
      jood: {
        title: 'جود سكن',
        description: 'منصة حلول الإسكان مع معالجة الدفع المتكاملة',
        category: 'منصة الإسكان'
      },
      rsd: {
        title: 'اتصال RSD',
        description: 'نظام تتبع وتتبع الأدوية للامتثال التنظيمي',
        category: 'تقنية الرعاية الصحية'
      },
      waqfy: {
        title: 'منصة وقفي',
        description: 'منصة رقمية لإدارة الأوقاف والصناديق الخيرية',
        category: 'منصة الخيرية'
      },
      contracts: {
        title: 'منصة العقود',
        description: 'نظام إدارة العقود الذكية للامتثال القانوني',
        category: 'التقنية القانونية'
      },
      viewCaseStudy: 'عرض دراسة الحالة',
      viewAllProjects: 'عرض جميع المشاريع'
    },
    references: {
      title: 'مراجعنا',
      subtitle: 'موثوق من قبل كيانات حكومية رائدة ومؤسسات مالية ومؤسسات في جميع أنحاء المملكة العربية السعودية',
      government: 'حكومي',
      realEstate: 'العقارات',
      banking: 'البنوك',
      financing: 'التمويل',
      trustedClients: 'عملاء موثوقون',
      clientSatisfaction: 'رضا العملاء',
      yearsExperience: 'سنوات الخبرة',
      manyPartners: 'والعديد من الشركاء الموثوقين',
      readyToJoin: 'هل أنت مستعد للانضمام إلى قصص نجاحنا؟',
      partnerWithUs: 'شارك معنا لتحويل عملياتك المالية',
      becomePartner: 'كن شريكاً'
    },
    footer: {
      description: 'مزود حلول التكنولوجيا المالية الرائد في المملكة العربية السعودية، يدفع التحول الرقمي من خلال التكنولوجيا المبتكرة والشراكات الاستراتيجية.',
      quickLinks: 'روابط سريعة',
      services: 'الخدمات',
      contactInfo: 'معلومات الاتصال',
      certifiedBy: 'معتمد من قبل:',
      sadadPayment: 'نظام الدفع سداد',
      copyright: '© 2024 أزم فينتك. جميع الحقوق محفوظة. متوافق مع رؤية المملكة 2030.',
      privacyPolicy: 'سياسة الخصوصية',
      termsOfService: 'شروط الخدمة'
    },
    contact: {
      badge: 'دعنا نحول معاً',
      title: 'هل أنت مستعد لتسريع',
      titleHighlight: 'تحولك الرقمي؟',
      description: 'انضم يداً بيد مع أزم فينتك لإحداث ثورة في عملياتك المالية وقيادة مستقبل الابتكار الرقمي في المملكة العربية السعودية.',
      requestConsultation: 'طلب استشارة',
      scheduleDemo: 'جدولة عرض توضيحي',
      callUs: 'اتصل بنا',
      emailUs: 'راسلنا عبر البريد الإلكتروني',
      visitUs: 'زيارتنا',
      socialProof: 'انضم إلى <span class="font-bold text-white">500+</span> شركة تم تحويلها بالفعل بحلولنا'
    },
    language: {
      arabic: 'العربية',
      english: 'English'
    }
  },
  en: {
    navigation: {
      about: 'About AZM Fintech',
      sectors: 'Target Sectors', 
      objectives: 'Objectives',
      services: 'Products & Services',
      projects: 'Projects',
      references: 'References',
      partners: 'Partners',
      contact: 'Contact Us'
    },
    hero: {
      badge: 'Digital Transformation Leaders',
      title: 'Transforming Finance with',
      subtitle: 'Innovative Technology',
      description: 'Leading the future of fintech solutions in Saudi Arabia, powering digital transformation through cutting-edge technology and strategic partnerships.',
      cta1: 'Request a Consultation',
      cta2: 'View Our Solutions',
      stats: {
        years: 'Years of Excellence',
        projects: 'Successful Projects',
        partners: 'Trusted Partners'
      }
    },
    about: {
      title: 'About AZM Fintech',
      subtitle: 'Pioneering the future of financial technology in Saudi Arabia with innovative solutions that drive digital transformation.',
      mission: {
        title: 'Mission',
        description: 'To be the leading technology partner in delivering innovative fintech solutions and executive consultancy services, contributing to Saudi Arabia\'s Vision 2030.'
      },
      vision: {
        title: 'Vision',
        description: 'Empowering digital transformation in the financial sector through cutting-edge technology and strategic partnerships.'
      },
      values: {
        title: 'Values',
        description: 'Excellence, innovation, integrity, and customer-centric approach guide everything we do.'
      },
      description1: 'At <span class="font-bold text-primary">AZM Fintech</span>, we aspire to be the leading and trusted technology partner in delivering innovative fintech solutions and executive consultancy services. We are committed to contributing to a thriving economy and an ambitious nation by implementing high-impact projects that combine efficiency, flexibility, and excellence.',
      description2: 'Our work aligns with the goals of Saudi Arabia\'s Vision 2030, with a strong focus on advancing digital transformation in the financial sector. We are dedicated to empowering both public and private sector institutions through exceptional, tailored solutions that meet their evolving needs.',
      sadadLicense: 'Proudly licensed under the SADAD payment system, we provide secure, reliable, and fully integrated digital payment services.',
      stats: {
        sadadLicensed: 'SADAD Licensed',
        digitalTransformation: 'Digital Transformation',
        vision2030: 'Vision 2030',
        certified: 'Certified',
        leader: 'Leader',
        aligned: 'Aligned'
      }
    },
    sectors: {
      title: 'Target Sectors',
      subtitle: 'There is a need to create financial services linked to banks and other relevant parties to well respond to the needs of users and are ready to keep pace with future developments',
      business: {
        title: 'Business Sector',
        description: 'Empowering new business models with innovative financial solutions',
        point1: 'The presence of a new business sector has emerged that did not have pre-existing offering services by default and needs new ideas of products and services',
        point2: 'Current business is changing in style due to changing consumer needs'
      },
      financial: {
        title: 'Financial Services',
        description: 'Modernizing traditional banking for the digital age',
        point1: 'Current banking services in their traditional form are not sufficient to serve new business models and users',
        point2: 'The presence of new types of business models in need of sophisticated and technologically advanced financial processes',
        point3: 'Global banking models began to change towards Open Banking'
      },
      endUser: {
        title: 'End User',
        description: 'Meeting the evolving expectations of modern consumers',
        point1: 'The end user is accustomed to unconventional methods and is open to change and development',
        point2: 'Virtualization is becoming more widely used'
      },
      learnMore: 'Learn More',
      readyToTransform: 'Ready to transform your financial operations?',
      exploreSolutions: 'Explore Our Solutions'
    },
    services: {
      title: 'Products & Services',
      subtitle: 'Comprehensive fintech solutions designed to accelerate your digital transformation journey',
      edaat: {
        title: 'Edaat',
        description: 'Advanced SADAD billing and payment platform certified by Saudi Central Bank as a Payment Institution',
        features: ['SADAD Certified', 'Secure Transactions', 'Multi-channel Support']
      },
      digitalBanking: {
        title: 'Digital Banking Solutions',
        description: 'Innovative financial solutions and digital banking services for modern financial institutions',
        features: ['Mobile Banking', 'API Integration', 'Real-time Processing']
      },
      paymentInfrastructure: {
        title: 'Payment Infrastructure',
        description: 'Seamless digital payment infrastructure and integration with leading payment gateways',
        features: ['Gateway Integration', 'PCI Compliance', 'Global Reach']
      },
      aiSolutions: {
        title: 'AI-Powered Solutions',
        description: 'AI-powered technologies for smart financial insights and automation',
        features: ['Machine Learning', 'Predictive Analytics', 'Automation']
      },
      digitalTransformation: {
        title: 'Digital Transformation',
        description: 'End-to-end digital transformation for financial institutions and service providers',
        features: ['Cloud Migration', 'System Integration', 'Process Optimization']
      },
      regulatoryCompliance: {
        title: 'Regulatory Compliance',
        description: 'Tailored tech solutions designed to meet specific financial and regulatory requirements',
        features: ['Compliance Management', 'Risk Assessment', 'Audit Trail']
      },
      learnMore: 'Learn More',
      needCustom: 'Need a Custom Solution?',
      customDesc: 'We specialize in creating tailored fintech solutions that meet your unique business requirements and regulatory compliance needs.',
      requestCustom: 'Request Custom Solution',
      viewAllServices: 'View All Services'
    },
    projects: {
      title: 'Our Projects',
      subtitle: 'Successfully delivered cutting-edge fintech solutions that transform businesses and drive digital innovation',
      nafith: {
        title: 'Nafith Platform',
        description: 'Comprehensive financial platform for seamless banking operations',
        category: 'Banking Platform'
      },
      ejar: {
        title: 'Ejar Billing and Payments',
        description: 'Integrated billing system for real estate rental management',
        category: 'Payment System'
      },
      jood: {
        title: 'Jood Eskan',
        description: 'Housing solutions platform with integrated payment processing',
        category: 'Housing Platform'
      },
      rsd: {
        title: 'RSD Connect',
        description: 'Pharmaceutical track and trace system for regulatory compliance',
        category: 'Healthcare Tech'
      },
      waqfy: {
        title: 'Waqfy Platform',
        description: 'Digital platform for endowment and charitable fund management',
        category: 'Charity Platform'
      },
      contracts: {
        title: 'Contracts Platform',
        description: 'Smart contract management system for legal compliance',
        category: 'Legal Tech'
      },
      viewCaseStudy: 'View Case Study',
      viewAllProjects: 'View All Projects'
    },
    references: {
      title: 'Our References',
      subtitle: 'Trusted by leading government entities, financial institutions, and enterprises across Saudi Arabia',
      government: 'Government',
      realEstate: 'Real Estate',
      banking: 'Banking',
      financing: 'Financing',
      trustedClients: 'Trusted Clients',
      clientSatisfaction: 'Client Satisfaction',
      yearsExperience: 'Years Experience',
      manyPartners: 'And many more trusted partners',
      readyToJoin: 'Ready to Join Our Success Stories?',
      partnerWithUs: 'Partner with us to transform your financial operations',
      becomePartner: 'Become a Partner'
    },
    footer: {
      description: 'Leading fintech solutions provider in Saudi Arabia, driving digital transformation through innovative technology and strategic partnerships.',
      quickLinks: 'Quick Links',
      services: 'Services',
      contactInfo: 'Contact Info',
      certifiedBy: 'Certified by:',
      sadadPayment: 'SADAD Payment System',
      copyright: '© 2024 AZM Fintech. All rights reserved. Aligned with Saudi Vision 2030.',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service'
    },
    contact: {
      badge: 'Let\'s Transform Together',
      title: 'Ready to Accelerate Your',
      titleHighlight: 'Digital Transformation?',
      description: 'Join hands with AZM Fintech to revolutionize your financial operations and lead the future of digital innovation in Saudi Arabia.',
      requestConsultation: 'Request a Consultation',
      scheduleDemo: 'Schedule a Demo',
      callUs: 'Call Us',
      emailUs: 'Email Us',
      visitUs: 'Visit Us',
      socialProof: 'Join <span class="font-bold text-white">500+</span> companies already transformed with our solutions'
    },
    language: {
      arabic: 'العربية',
      english: 'English'
    }
  }
}

interface I18nContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
  isRTL: boolean
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => {
    // Check cookie first, then browser, then default to Arabic
    if (typeof window !== 'undefined') {
      const cookie = document.cookie.split('; ').find(row => row.startsWith('NEXT_LOCALE='))
      const cookieLocale = cookie?.split('=')[1] as Locale
      if (cookieLocale) return cookieLocale
      
      const browserLocale = navigator.language
      if (browserLocale.startsWith('ar')) return 'ar'
      if (browserLocale.startsWith('en')) return 'en'
    }
    return 'ar'
  })

  useEffect(() => {
    // Save to cookie
    document.cookie = `NEXT_LOCALE=${locale}; max-age=31536000; path=/`
    
    // Update HTML attributes
    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
  }, [locale])

  const t = (key: string): string => {
    const keys = key.split('.')
    let value: any = translations[locale]
    for (const k of keys) {
      value = value?.[k]
    }
    return value || key
  }

  const isRTL = locale === 'ar'

  return (
    <I18nContext.Provider value={{ locale, setLocale, t, isRTL }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider')
  }
  return context
}