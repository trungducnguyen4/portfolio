import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  Mail,
  User,
  GraduationCap,
  GitPullRequest,
  Briefcase,
  Award,
  Menu,
  X,
  FolderKanban,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface NavbarProps {
  onOpenCustomizer?: () => void;
}

const SECTION_IDS = [
  'about',
  'live-demo',
  'project-examtrust',
  'project-netviet',
  'project-n8n-ats',
  'education',
  'agentic-workflow',
  'experience',
  'achievements',
  'contact',
] as const;

type SectionId = (typeof SECTION_IDS)[number];

const PROJECT_SUB_ITEMS: Array<{
  id: 'project-examtrust' | 'project-netviet' | 'project-n8n-ats';
  num: string;
  labelVi: string;
  labelEn: string;
}> = [
  { id: 'project-examtrust', num: '01', labelVi: 'ExamTrust AI', labelEn: 'ExamTrust AI' },
  { id: 'project-netviet', num: '02', labelVi: 'NetViet HR Pro', labelEn: 'NetViet HR Pro' },
  { id: 'project-n8n-ats', num: '03', labelVi: 'AI Recruitment & n8n', labelEn: 'AI Recruitment & n8n' },
];

export const Navbar: React.FC<NavbarProps> = () => {
  const { language, setLanguage, t } = useLanguage();
  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight > 0 && scrollBottom >= docHeight - 60) {
        setActiveSection('contact');
        return;
      }

      const offsetThreshold = 180;
      let current: SectionId = 'about';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offsetThreshold) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const isInProjectsGroup =
    activeSection === 'live-demo' ||
    activeSection === 'project-examtrust' ||
    activeSection === 'project-netviet' ||
    activeSection === 'project-n8n-ats';

  const handleNavClick = (id: SectionId) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  const secondaryNavItems: Array<{
    id: SectionId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }> = [
    { id: 'education', label: t('navEducation'), icon: GraduationCap },
    { id: 'agentic-workflow', label: t('navAgentic'), icon: GitPullRequest, badge: t('navPrs') },
    { id: 'experience', label: t('navExperience'), icon: Briefcase },
    { id: 'achievements', label: t('navAchievements'), icon: Award },
    { id: 'contact', label: t('navContact'), icon: Mail },
  ];

  const renderSidebarBody = () => (
    <div className="flex flex-col h-full justify-between">
      <div className="overflow-y-auto">
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-100">
          <a
            href="#about"
            onClick={() => handleNavClick('about')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 to-red-700 flex items-center justify-center text-white font-extrabold text-base shadow-md shadow-red-500/25 group-hover:scale-105 transition-transform shrink-0">
              TĐ
            </div>
            <div className="min-w-0">
              <div className="font-extrabold text-slate-900 group-hover:text-red-600 transition-colors flex items-center gap-1.5 text-sm">
                <span>Trung Đức</span>
              </div>
              <div className="text-[11px] text-slate-500 font-medium truncate">
                TDTU · Cử nhân SWE (8.34)
              </div>
            </div>
          </a>

          <div className="mt-3 inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-bold bg-red-50 text-red-700 border border-red-200/80">
            <Sparkles className="w-3 h-3 mr-1.5 text-red-600 shrink-0" />
            AI-Augmented Engineer
          </div>
        </div>

        {/* Scroll-Spy Navigation Links */}
        <nav className="p-3 space-y-1" aria-label="Sidebar Navigation">
          <div className="px-3 pt-1 pb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
            {language === 'en' ? 'Navigation' : 'Điều hướng'}
          </div>

          {/* 1. About */}
          <a
            href="#about"
            onClick={() => handleNavClick('about')}
            aria-current={activeSection === 'about' ? 'location' : undefined}
            className={`relative flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-[13px] font-bold transition-all duration-200 group ${
              activeSection === 'about'
                ? 'bg-red-50 text-red-700 border border-red-200/90 shadow-2xs'
                : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 border border-transparent'
            }`}
          >
            {activeSection === 'about' && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-red-600" />
            )}
            <span className="flex items-center gap-2.5 min-w-0">
              <User
                className={`w-4 h-4 shrink-0 ${
                  activeSection === 'about'
                    ? 'text-red-600'
                    : 'text-slate-400 group-hover:text-slate-700'
                }`}
              />
              <span className="truncate">{t('navAbout')}</span>
            </span>
          </a>

          {/* 2. Featured Projects Group (Nested 3 Projects) */}
          <div className="space-y-1">
            <a
              href="#live-demo"
              onClick={() => handleNavClick('live-demo')}
              aria-current={activeSection === 'live-demo' ? 'location' : undefined}
              className={`relative flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-[13px] font-bold transition-all duration-200 group ${
                isInProjectsGroup
                  ? 'bg-red-50/90 text-red-700 border border-red-200/80 shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 border border-transparent'
              }`}
            >
              {activeSection === 'live-demo' && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-red-600" />
              )}
              <span className="flex items-center gap-2.5 min-w-0">
                <FolderKanban
                  className={`w-4 h-4 shrink-0 ${
                    isInProjectsGroup
                      ? 'text-red-600'
                      : 'text-slate-400 group-hover:text-slate-700'
                  }`}
                />
                <span className="truncate">{t('navLiveDemo')}</span>
              </span>
              <span
                className={`text-[10px] font-black px-1.5 py-0.5 rounded-full border shrink-0 ${
                  isInProjectsGroup
                    ? 'bg-red-600 text-white border-red-600'
                    : 'bg-slate-100 text-slate-600 border-slate-200'
                }`}
              >
                3
              </span>
            </a>

            {/* Sub-hierarchy for the 3 flagship projects */}
            <div className="ml-5 pl-3 border-l-2 border-slate-200 space-y-1 py-0.5">
              {PROJECT_SUB_ITEMS.map((proj) => {
                const isProjActive = activeSection === proj.id;
                return (
                  <a
                    key={proj.id}
                    href={`#${proj.id}`}
                    onClick={() => handleNavClick(proj.id)}
                    aria-current={isProjActive ? 'location' : undefined}
                    className={`relative flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      isProjActive
                        ? 'bg-red-600 text-white shadow-xs font-bold'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] font-extrabold shrink-0 ${
                        isProjActive ? 'text-red-100' : 'text-slate-400'
                      }`}
                    >
                      {proj.num}
                    </span>
                    <span className="truncate">
                      {language === 'en' ? proj.labelEn : proj.labelVi}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* 3. Remaining Sections */}
          {secondaryNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-[13px] font-bold transition-all duration-200 group ${
                  isActive
                    ? 'bg-red-50 text-red-700 border border-red-200/90 shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 border border-transparent'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-red-600" />
                )}

                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-red-600' : 'text-slate-400 group-hover:text-slate-700'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>

                {item.badge && (
                  <span
                    className={`text-[10px] font-black px-1.5 py-0.5 rounded-full border shrink-0 ${
                      isActive
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-red-50 text-red-700 border-red-200'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Bottom Controls: Language Switcher + Contact CTA */}
      <div className="p-4 border-t border-slate-100 space-y-3 bg-slate-50/70 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-slate-500">
            {language === 'en' ? 'Language' : 'Ngôn ngữ'}
          </span>
          <div className="flex items-center rounded-xl bg-white p-0.5 border border-slate-200 text-xs font-bold shadow-2xs">
            <button
              type="button"
              onClick={() => setLanguage('vi')}
              className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                language === 'vi'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
              title="Tiếng Việt"
            >
              <span>🇻🇳</span>
              <span className="text-[11px]">VI</span>
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                language === 'en'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
              title="English"
            >
              <span>🇬🇧</span>
              <span className="text-[11px]">EN</span>
            </button>
          </div>
        </div>

        <a
          href="#contact"
          onClick={() => handleNavClick('contact')}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-red-600 text-white hover:bg-red-700 transition-all shadow-md shadow-red-600/20"
        >
          <Mail className="w-3.5 h-3.5 shrink-0" />
          <span>{t('navContact')}</span>
        </a>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Left Sidebar */}
      <aside className="hidden lg:block fixed top-0 left-0 bottom-0 w-64 z-40 bg-white/95 backdrop-blur-md border-r border-slate-200/90 shadow-xs">
        {renderSidebarBody()}
      </aside>

      {/* Mobile / Tablet Compact Top Bar */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-14 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 flex items-center justify-between shadow-2xs">
        <a
          href="#about"
          onClick={() => handleNavClick('about')}
          className="flex items-center gap-2.5"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-red-600 to-red-700 flex items-center justify-center text-white font-extrabold text-sm shadow-sm">
            TĐ
          </div>
          <div>
            <div className="text-sm font-extrabold text-slate-900 leading-tight">Trung Đức</div>
            <div className="text-[10px] text-slate-500 font-medium">TDTU · Cử nhân SWE (8.34)</div>
          </div>
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLanguage(language === 'vi' ? 'en' : 'vi')}
            className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-800 cursor-pointer"
          >
            {language === 'vi' ? '🇻🇳 VI' : '🇬🇧 EN'}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 cursor-pointer"
            aria-label="Mở menu điều hướng"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-64 max-w-[82vw] h-full bg-white shadow-2xl border-r border-slate-200 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-3 p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:text-slate-900 cursor-pointer z-10"
              aria-label="Đóng menu"
            >
              <X className="w-4 h-4" />
            </button>
            {renderSidebarBody()}
          </div>
        </div>
      )}
    </>
  );
};
