import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  Mail,
  User,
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
    { id: 'agentic-workflow', label: t('navAgentic'), icon: GitPullRequest, badge: t('navPrs') },
    { id: 'experience', label: t('navExperience'), icon: Briefcase },
    { id: 'achievements', label: t('navAchievements'), icon: Award },
    { id: 'contact', label: t('navContact'), icon: Mail },
  ];

  const renderSidebarBody = () => (
    <div className="flex flex-col h-full justify-between">
      <div className="overflow-y-auto">
        {/* Brand Header */}
        <div className="p-5">
          <a
            href="#about"
            onClick={() => handleNavClick('about')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#7c9eb2] to-[#b8a9c9] flex items-center justify-center text-white font-bold text-base shadow-[-3px_-3px_8px_rgba(255,255,255,0.8),3px_3px_8px_rgba(163,177,198,0.45)] group-hover:scale-105 transition-transform shrink-0">
              TĐ
            </div>
            <div className="min-w-0">
              <div className="font-bold text-[#2d3748] group-hover:text-[#5b7f95] transition-colors flex items-center gap-1.5 text-sm">
                <span>Trung Đức</span>
              </div>
              <div className="text-[11px] text-[#718096] font-semibold truncate">
                TDTU · Cử nhân SWE (8.34)
              </div>
            </div>
          </a>

          <div className="neu-badge mt-3.5 inline-flex items-center px-3 py-1 text-[11px] font-bold text-[#5b7f95]">
            <Sparkles className="w-3 h-3 mr-1.5 text-[#7c9eb2] shrink-0" />
            AI-Augmented Engineer
          </div>
        </div>

        {/* Scroll-Spy Navigation Links */}
        <nav className="px-3 pb-3 space-y-1.5" aria-label="Sidebar Navigation">
          <div className="px-3 pt-1 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#a0aec0]">
            {language === 'en' ? 'Navigation' : 'Điều hướng'}
          </div>

          {/* 1. About */}
          <a
            href="#about"
            onClick={() => handleNavClick('about')}
            aria-current={activeSection === 'about' ? 'location' : undefined}
            className={`relative flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-[13px] font-bold transition-all duration-200 group ${
              activeSection === 'about'
                ? 'neu-inset text-[#4a6b82]'
                : 'text-[#718096] hover:text-[#2d3748]'
            }`}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <User
                className={`w-4 h-4 shrink-0 ${
                  activeSection === 'about'
                    ? 'text-[#7c9eb2]'
                    : 'text-[#a0aec0] group-hover:text-[#4a5568]'
                }`}
              />
              <span className="truncate">{t('navAbout')}</span>
            </span>
          </a>

          {/* 2. Featured Projects Group (Nested 3 Projects) */}
          <div className="space-y-1.5">
            <a
              href="#live-demo"
              onClick={() => handleNavClick('live-demo')}
              aria-current={activeSection === 'live-demo' ? 'location' : undefined}
              className={`relative flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-[13px] font-bold transition-all duration-200 group ${
                isInProjectsGroup
                  ? 'neu-inset text-[#4a6b82]'
                  : 'text-[#718096] hover:text-[#2d3748]'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <FolderKanban
                  className={`w-4 h-4 shrink-0 ${
                    isInProjectsGroup
                      ? 'text-[#7c9eb2]'
                      : 'text-[#a0aec0] group-hover:text-[#4a5568]'
                  }`}
                />
                <span className="truncate">{t('navLiveDemo')}</span>
              </span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                  isInProjectsGroup
                    ? 'bg-[#7c9eb2] text-white'
                    : 'neu-badge text-[#718096]'
                }`}
              >
                3
              </span>
            </a>

            {/* Sub-hierarchy for the 3 flagship projects */}
            <div className="ml-5 pl-3 border-l-2 border-[#d5dfe9] space-y-1 py-0.5">
              {PROJECT_SUB_ITEMS.map((proj) => {
                const isProjActive = activeSection === proj.id;
                return (
                  <a
                    key={proj.id}
                    href={`#${proj.id}`}
                    onClick={() => handleNavClick(proj.id)}
                    aria-current={isProjActive ? 'location' : undefined}
                    className={`relative flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      isProjActive
                        ? 'neu-btn-primary text-white font-bold'
                        : 'text-[#718096] hover:text-[#2d3748]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] font-bold shrink-0 ${
                        isProjActive ? 'text-white/90' : 'text-[#a0aec0]'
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
                className={`relative flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-[13px] font-bold transition-all duration-200 group ${
                  isActive
                    ? 'neu-inset text-[#4a6b82]'
                    : 'text-[#718096] hover:text-[#2d3748]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-[#7c9eb2]' : 'text-[#a0aec0] group-hover:text-[#4a5568]'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>

                {item.badge && (
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      isActive
                        ? 'bg-[#7c9eb2] text-white'
                        : 'neu-badge text-[#5b7f95]'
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
      <div className="p-4 space-y-3 bg-[#e8eef4]/70 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-[#718096]">
            {language === 'en' ? 'Language' : 'Ngôn ngữ'}
          </span>
          <div className="neu-inset flex items-center p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setLanguage('vi')}
              className={`px-2.5 py-1 rounded-xl transition-all flex items-center gap-1 cursor-pointer ${
                language === 'vi'
                  ? 'bg-[#7c9eb2] text-white shadow-xs'
                  : 'text-[#718096] hover:text-[#2d3748]'
              }`}
              title="Tiếng Việt"
            >
              <span>🇻🇳</span>
              <span className="text-[11px]">VI</span>
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 rounded-xl transition-all flex items-center gap-1 cursor-pointer ${
                language === 'en'
                  ? 'bg-[#7c9eb2] text-white shadow-xs'
                  : 'text-[#718096] hover:text-[#2d3748]'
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
          className="neu-btn-primary w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold"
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
      <aside className="hidden lg:block fixed top-0 left-0 bottom-0 w-64 z-40 bg-[#f0f4f8]/95 backdrop-blur-md shadow-[6px_0_20px_rgba(163,177,198,0.28)]">
        {renderSidebarBody()}
      </aside>

      {/* Mobile / Tablet Compact Top Bar */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-14 z-40 bg-[#f0f4f8]/95 backdrop-blur-md px-4 flex items-center justify-between shadow-[0_4px_14px_rgba(163,177,198,0.25)]">
        <a
          href="#about"
          onClick={() => handleNavClick('about')}
          className="flex items-center gap-2.5"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#7c9eb2] to-[#b8a9c9] flex items-center justify-center text-white font-bold text-sm">
            TĐ
          </div>
          <div>
            <div className="text-sm font-bold text-[#2d3748] leading-tight">Trung Đức</div>
            <div className="text-[10px] text-[#718096] font-semibold">TDTU · Cử nhân SWE (8.34)</div>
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
