import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useApp } from '../contexts/AppContext';
import { 
  Building, 
  Smartphone, 
  Cpu, 
  Bot, 
  Database, 
  TrendingUp, 
  Compass, 
  DollarSign, 
  ArrowRight,
  ShieldAlert,
  Award,
  CircleCheck,
  CheckCircle2,
  Users
} from 'lucide-react';

export default function Home() {
  const { getTranslation } = useApp();
  const navigate = useNavigate();

  // Cards map for key offerings showing beautiful icons
  const keyOfferings = [
    {
      id: 'erp',
      titleKey: 'cat_erp',
      desc: {
        ru: 'Полная автоматизация ресурсов, производства, бухгалтерии и финансов для стабильного роста.',
        uz: 'O\'sishni ta\'minlovchi resurslar, ishlab chiqarish va moliya jarayonlarini to\'liq avtomatlashtirish.',
        en: 'Complete enterprise resource planning, manufacturing controls and financials designed for scale.'
      },
      icon: Database,
      tag: 'Enterprise'
    },
    {
      id: 'crm',
      titleKey: 'cat_crm',
      desc: {
        ru: 'Контроль воронки продаж, автоматический сбор заявок, сквозная аналитика взаимодействия с клиентами.',
        uz: 'Savdo voronkasi boshqaruvi, arizalarni avtomat yig\'ish va mijozlar tahlili.',
        en: 'Dynamic sales pipeline dashboards, instant multichannel lead capture, and full customer lifecycles.'
      },
      icon: TrendingUp,
      tag: 'Sales Optimization'
    },
    {
      id: 'hr',
      titleKey: 'cat_hr',
      desc: {
        ru: 'Управление кадрами компании, учет рабочего времени с face-id, расчет KPI и начисление бонусов.',
        uz: 'Xodimlarni boshqarish, kadrlar hisobi, Face-id ish tartibi va KPI hisoblash.',
        en: 'Seamless employee management, biometric time attendance tracking, OKRs, and payroll.'
      },
      icon: Users,
      tag: 'HR Tech'
    },
    {
      id: 'accounting',
      titleKey: 'cat_accounting',
      desc: {
        ru: 'Официальный финансовый учет, составление финотчетности, расчет налогов по МСФО и ЭЦП.',
        uz: 'Moliya va soliq hisobi, MHXS standartlari asosida raqamli imzo hujjati.',
        en: 'Double-entry accounting, automated tax filings, local bank reconciliations, and invoicing.'
      },
      icon: DollarSign,
      tag: 'Finance Ledger'
    },
    {
      id: 'warehouse',
      titleKey: 'cat_warehouse',
      desc: {
        ru: 'Умная WMS система для адресного ячеистого хранения, сборки заказов на ТСД и контроля запасов.',
        uz: 'Manzilli saqlash va zaxiralar nazorati uchun aqlli WMS omborxonasi.',
        en: 'Omnichannel logistics tracking, zone-based slotting layouts, auto-restocking thresholds.'
      },
      icon: Building,
      tag: 'Logistics WMS'
    },
    {
      id: 'telegram-bot',
      titleKey: 'cat_telegram_bot',
      desc: {
        ru: 'Сложные продающие чат-боты и современные WebApps, заменяющие приложения внутри мессенджера.',
        uz: 'Telegram ichida ishlovchi sotuv botlari va unikal WebApps dasturlarini tayyorlash.',
        en: 'Bespoke sales funnels, helpdesk automations and custom checkout engines built into Telegram.'
      },
      icon: Bot,
      tag: 'Chat Commerce'
    },
    {
      id: 'website',
      titleKey: 'cat_website',
      desc: {
        ru: 'Высокоскоростные корпоративные сайты и порталы под ключ с уникальным адаптивным дизайном.',
        uz: 'Unikal dizaynli zamonaviy korporativ portallar va tezkor internet do\'konlar.',
        en: 'SEO-optimized, ultra-fast landing pages, headless CMS structures and enterprise portals.'
      },
      icon: Compass,
      tag: 'Web Apps'
    },
    {
      id: 'mobile-app',
      titleKey: 'cat_mobile_app',
      desc: {
        ru: 'Нативные и кроссплатформенные приложения для iOS и Android с интеграцией карт и push-уведомлений.',
        uz: 'Xaritalar va Push bildirishnomalarga ega mobil (iOS va Android) ilovalar.',
        en: 'Premium cross-platform apps with map integrations, biometric logins, and digital payment systems.'
      },
      icon: Smartphone,
      tag: 'iOS & Android'
    }
  ];

  const handleOfferingClick = (offeringId: string) => {
    navigate(`/catalogue?category=${offeringId}`);
  };

  const currentLanguage = localStorage.getItem('op_lang') || 'ru';

  return (
    <div id="home-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* 1. Dramatic Hero Banner Section */}
      <section id="hero-banner" className="relative overflow-hidden pt-12 md:pt-24 pb-16 md:pb-32 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-slate-950 dark:to-slate-900 border-b border-slate-200 dark:border-slate-900">
        
        {/* Subtle Background Glow Vector */}
        <div className="absolute right-[-10%] top-10 h-72 w-72 md:h-96 md:w-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
        <div className="absolute left-[-5%] bottom-10 h-72 w-72 rounded-full bg-slate-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cyan-500/10 dark:bg-cyan-500/15 border border-cyan-400/30 text-cyan-600 dark:text-cyan-400 font-mono text-[11px] font-bold tracking-wider uppercase"
            >
              <Cpu className="h-3.5 w-3.5 animate-spin" />
              <span>{getTranslation('heroBadge')}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.1]"
            >
              {getTranslation('heroTitle')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed font-sans"
            >
              {getTranslation('heroSubtitle')}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <Link
                id="hero-cta-btn"
                to="/contacts"
                className="px-6 py-3 bg-gradient-to-r from-slate-950 to-slate-800 dark:from-cyan-500 dark:to-cyan-600 text-white dark:text-slate-950 font-sans font-bold text-sm rounded-full shadow-lg shadow-cyan-500/10 hover:scale-105 active:scale-95 transition-all flex items-center space-x-2"
              >
                <span>{getTranslation('heroCTA')}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                id="hero-explore-btn"
                to="/catalogue"
                className="px-6 py-3 bg-white dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-850 dark:text-white font-sans font-semibold text-sm rounded-full transition-all"
              >
                {getTranslation('cat_all')}
              </Link>
            </motion.div>

            {/* Statistics Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-250 dark:border-slate-800"
            >
              <div>
                <p className="text-xl sm:text-2xl font-serif font-extrabold text-cyan-500 dark:text-cyan-400">250+</p>
                <p className="text-[10px] sm:text-xs text-slate-400 uppercase font-bold tracking-wider mt-1">{getTranslation('heroStatsProjects')}</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-serif font-extrabold text-cyan-500 dark:text-cyan-400">120+</p>
                <p className="text-[10px] sm:text-xs text-slate-400 uppercase font-bold tracking-wider mt-1">{getTranslation('heroStatsClients')}</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-serif font-extrabold text-cyan-500 dark:text-cyan-400">75+</p>
                <p className="text-[10px] sm:text-xs text-slate-400 uppercase font-bold tracking-wider mt-1">{getTranslation('heroStatsEngineers')}</p>
              </div>
            </motion.div>

          </div>

          {/* Right image visual */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800"
            >
              <img
                src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2670&auto=format&fit=crop"
                alt="Operonix Office Environment"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6">
                <div>
                  <p className="text-xs font-mono font-semibold text-cyan-400 uppercase">{getTranslation('featuredRelease')}</p>
                  <p className="text-base font-serif font-bold text-white mt-0.5">{getTranslation('featuredReleaseDesc')}</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* 2. Key Offerings Dashboard Section */}
      <section id="offerings-section" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div id="offerings-intro" className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <h2 id="offerings-title" className="text-2xl sm:text-3xl font-serif font-extrabold text-slate-900 dark:text-white pb-1 tracking-tight">
            {getTranslation('dashboardTitle')}
          </h2>
          <p id="offerings-subtitle" className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            {getTranslation('dashboardSubtitle')}
          </p>
        </div>

        {/* Dashboard Grid Card Block */}
        <div id="offerings-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {keyOfferings.map((offering, idx) => {
            const IconComponent = offering.icon;
            const cardDescText = (offering.desc as any)[currentLanguage] || offering.desc.en;

            return (
              <motion.div
                id={`offering-card-${offering.id}`}
                key={offering.id}
                onClick={() => handleOfferingClick(offering.id)}
                whileHover={{ y: -6, scale: 1.01 }}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="cursor-pointer bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-850 p-5 shadow-sm hover:shadow-cyan-500/10 hover:border-cyan-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-lg bg-cyan-500/10 dark:bg-cyan-500/15 border border-cyan-400/20 text-cyan-600 dark:text-cyan-400">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <span className="text-[9px] font-mono font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-0.5 rounded-full">
                      {offering.tag}
                    </span>
                  </div>

                  <h3 className="text-sm font-sans font-bold text-slate-900 dark:text-white mb-2 leading-tight">
                    {getTranslation(offering.titleKey)}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed truncate-3-lines">
                    {cardDescText}
                  </p>
                </div>

                <div className="pt-4 flex items-center space-x-1 text-[11px] font-bold text-cyan-500 group">
                  <span>{getTranslation('learnMore')}</span>
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. Competitive Quality Badging Section - FULLY TRANSLATED */}
      <section id="trust-banner" className="bg-slate-100 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 py-12 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="flex items-start space-x-3.5">
            <Award className="h-10 w-10 text-cyan-500 mt-1 shrink-0" />
            <div>
              <h4 className="font-serif font-bold text-sm text-slate-900 dark:text-white">{getTranslation('trustBadge1Title')}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{getTranslation('trustBadge1Desc')}</p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <CheckCircle2 className="h-10 w-10 text-cyan-500 mt-1 shrink-0" />
            <div>
              <h4 className="font-serif font-bold text-sm text-slate-900 dark:text-white">{getTranslation('trustBadge2Title')}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{getTranslation('trustBadge2Desc')}</p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <CircleCheck className="h-10 w-10 text-cyan-500 mt-1 shrink-0" />
            <div>
              <h4 className="font-serif font-bold text-sm text-slate-900 dark:text-white">{getTranslation('trustBadge3Title')}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{getTranslation('trustBadge3Desc')}</p>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Bottom Call To Action Banner - FULLY TRANSLATED */}
      <section id="bottom-cta" className="relative py-16 text-center max-w-4xl mx-auto px-4">
        <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-800 text-white space-y-6 shadow-xl relative overflow-hidden">
          <div className="absolute right-[-10%] bottom-[-10%] h-48 w-48 rounded-full bg-cyan-700/10 blur-2xl pointer-events-none" />

          <h3 className="text-2xl sm:text-3xl font-serif font-extrabold tracking-tight">
            {getTranslation('ctaTitle')}
          </h3>
          <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {getTranslation('ctaDescription')}
          </p>
          <div className="pt-2">
            <Link
              id="cta-bottom-btn"
              to="/contacts"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-sans font-bold text-sm rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all"
            >
              <span>{getTranslation('heroCTA')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}