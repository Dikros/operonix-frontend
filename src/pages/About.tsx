import { motion } from 'motion/react';
import { useApp } from '../contexts/AppContext';
import { 
  Building, 
  MapPin, 
  CheckCircle, 
  Layers, 
  Cpu, 
  Users, 
  UsersRound, 
  Globe 
} from 'lucide-react';

export default function About() {
  const { getTranslation } = useApp();

  const team = [
    {
      name: 'Сардор Алимов',
      nameEn: 'Sardor Alimov',
      role: {
        ru: 'Генеральный директор / Сооснователь',
        uz: 'Bosh direktor / Hammuassis',
        en: 'CEO & Co-Founder'
      },
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop',
      bio: {
        ru: '8+ лет опыта в управлении IT-проектами. Определяет корпоративную стратегию и партнерские отношения.',
        uz: 'IT sohasida 8 yillik boshqaruv tajribasi. Kompaniya strategiyasi va xalqaro munosabatlarni boshqaradi.',
        en: '8+ years managing enterprise IT scales. Head of corporate vision and global expansion paths.'
      }
    },
    {
      name: 'Артем Денисов',
      nameEn: 'Artem Denisov',
      role: {
        ru: 'Технический Директор / Архитектор БД',
        uz: 'Texnik direktor / Ma\'lumotlar bazasi arxitktori',
        en: 'CTO / Database Solutions Architect'
      },
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2574&auto=format&fit=crop',
      bio: {
        ru: 'Эксперт по Django Core, PostgreSQL и базам данных высокой нагрузки. Проектирует ядра ERP и CRM платформ.',
        uz: 'Django Core va yuqori yuklanishli PostgreSQL bazalari bo\'yicha yetakchi mutaxassis. ERP tizimlari arxitektori.',
        en: 'Expert in Django framework, PostgreSQL pooling and heavy-load systems. Designer of all backend cores.'
      }
    },
    {
      name: 'Зарина Каримова',
      nameEn: 'Zarina Karimova',
      role: {
        ru: 'Руководитель Frontend Разработки',
        uz: 'Frontend bo\'limi yetakchisi',
        en: 'Lead Frontend UI Engineer'
      },
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2574&auto=format&fit=crop',
      bio: {
        ru: 'Специализируется на реактивных интерфейсах, React Context и Tailwind CSS. Создает плавные микроанимации.',
        uz: 'React, Tailwind CSS va mukammal interfeyslar bo\'yicha mutaxassis. Chiroyli mikro-animatsiya ustasi.',
        en: 'Specialized in high-fidelity React architectures, complex state managers, and fluid micro-actions.'
      }
    },
    {
      name: 'Мурод Эргашев',
      nameEn: 'Murod Ergashev',
      role: {
        ru: 'Главный DevOps Инженер',
        uz: 'Bosh DevOps muhandisi',
        en: 'Principal DevOps Architect'
      },
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2564&auto=format&fit=crop',
      bio: {
        ru: 'Настройка Kubernetes, CI/CD пайплайнов и защита облачных ресурсов от DDoS-атак.',
        uz: 'Kubernetes, Docker va CI/CD tizimlarini sozlash, bulutli himoyani ta\'minlash boshlig\'i.',
        en: 'Kubernetes virtualization expert, CI/CD pipeline automation director and cloud safety manager.'
      }
    }
  ];

  const currentLanguage = localStorage.getItem('op_lang') || 'ru';

  return (
    <div id="about-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 py-10 transition-colors duration-300 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Title Block */}
        <div id="about-header" className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-slate-950 dark:text-white tracking-tight">
            {getTranslation('aboutTitle')}
          </h1>
          <p className="text-xs sm:text-bsem text-slate-500 dark:text-slate-400">
            {getTranslation('aboutSubtitle')}
          </p>
        </div>

        {/* Corporate Story Row */}
        <div id="about-story" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="absolute right-[-5%] top-10 h-64 w-64 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2670&auto=format&fit=crop"
              alt="Operonix Office Collaboration"
              className="rounded-2xl shadow-md border border-slate-205 dark:border-slate-850 w-full object-cover h-[340px]"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="text-[10px] uppercase tracking-widest font-mono font-bold text-cyan-550 dark:text-cyan-400">Our Heritage</span>
            <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-slate-950 dark:text-white leading-normal pb-0.5 border-b border-slate-100 dark:border-slate-805">
              {getTranslation('aboutStoryTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {getTranslation('aboutStoryText')}
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-cyan-500 shrink-0" />
                <span className="text-xs font-semibold text-slate-750 dark:text-slate-300">Tashkent Office Hub</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-cyan-500 shrink-0" />
                <span className="text-xs font-semibold text-slate-750 dark:text-slate-300">Moscow Capital Office</span>
              </div>
            </div>
          </div>
        </div>

        {/* Methodical Principles (Bento Grid) */}
        <div id="about-methodology" className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-slate-950 dark:text-white">{getTranslation('aboutApproach')}</h2>
            <p className="text-xs text-slate-450 dark:text-slate-400">How we deliver clean, reliable enterprise frameworks ready to scale.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-6 shadow-sm space-y-4">
              <div className="p-2.5 rounded-lg bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-500 w-fit">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="font-serif font-bold text-sm text-slate-950 dark:text-white">{getTranslation('approach1Title')}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-410 leading-relaxed font-sans">
                {getTranslation('approach1Desc')}
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-6 shadow-sm space-y-4">
              <div className="p-2.5 rounded-lg bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-500 w-fit">
                <Cpu className="h-5 w-5" />
              </div>
              <h3 className="font-serif font-bold text-sm text-slate-950 dark:text-white">{getTranslation('approach2Title')}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-415 leading-relaxed font-sans">
                {getTranslation('approach2Desc')}
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-6 shadow-sm space-y-4">
              <div className="p-2.5 rounded-lg bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-500 w-fit">
                <UsersRound className="h-5 w-5" />
              </div>
              <h3 className="font-serif font-bold text-sm text-slate-950 dark:text-white">{getTranslation('approach3Title')}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-420 leading-relaxed font-sans">
                {getTranslation('approach3Desc')}
              </p>
            </div>

          </div>
        </div>

        {/* Team Grid Row */}
        <div id="about-team" className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-slate-950 dark:text-white">Expert Leadership Hub</h2>
            <p className="text-xs text-slate-450 dark:text-slate-400">Meet the expert architects and engineering leaders at Operonix.</p>
          </div>

          <div id="team-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => {
              const tRole = (member.role as any)[currentLanguage] || member.role.en;
              const tBio = (member.bio as any)[currentLanguage] || member.bio.en;
              const tName = currentLanguage === 'en' ? member.nameEn : member.name;

              return (
                <div
                  id={`team-member-${member.nameEn.replace(' ', '-').toLowerCase()}`}
                  key={member.nameEn}
                  className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-855 rounded-xl overflow-hidden shadow-sm flex flex-col items-center p-5 text-center transition-all hover:border-cyan-550 group"
                >
                  <div className="relative h-28 w-28 rounded-full overflow-hidden mb-4 border border-slate-200 dark:border-slate-800 ring-2 ring-cyan-500/10 group-hover:ring-cyan-550/30 transition-all">
                    <img
                      src={member.avatar}
                      alt={tName}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <h3 className="font-serif font-extrabold text-sm text-slate-950 dark:text-white group-hover:text-cyan-500 transition-colors">
                    {tName}
                  </h3>
                  
                  <span className="text-[10px] font-mono tracking-wider font-semibold text-cyan-600 dark:text-cyan-400 uppercase mt-0.5">
                    {tRole}
                  </span>

                  <p className="text-[11px] text-slate-450 dark:text-slate-400 mt-2.5 leading-relaxed">
                    {tBio}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
