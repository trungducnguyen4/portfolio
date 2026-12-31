import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { ScrollProgressBar } from './ui/MotionPrimitives';

interface NavbarProps {
  onOpenCustomizer?: () => void;
}

const SECTION_IDS = [
  'about',
  'live-demo',
  'chapter-closing',
  'contact',
] as const;

type SectionId = (typeof SECTION_IDS)[number];

export const Navbar: React.FC<NavbarProps> = () => {
  const { language, setLanguage } = useLanguage();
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

  const chapters: Array<{ id: SectionId; num: string; label: string; dotColor: string; activeText: string; barColor: string }> = [
    {
      id: 'about',
      num: '01',
      label: language === 'en' ? 'Origin' : 'Khởi nguồn',
      dotColor: 'bg-[#ff5e3a]',
      activeText: 'text-[#e11d48]',
      barColor: 'bg-[#ff5e3a]',
    },
    {
      id: 'live-demo',
      num: '02',
      label: language === 'en' ? 'Real Projects' : 'Dự án thực chiến',
      dotColor: 'bg-[#5b4bff]',
      activeText: 'text-[#4f46e5]',
      barColor: 'bg-[#5b4bff]',
    },
    {
      id: 'chapter-closing',
      num: '03',
      label: language === 'en' ? 'AI Craft & Honors' : 'Quy trình & Thành tựu',
      dotColor: 'bg-[#10b981]',
      activeText: 'text-[#059669]',
      barColor: 'bg-[#10b981]',
    },
    {
      id: 'contact',
      num: '04',
      label: language === 'en' ? 'Next Chapter' : 'Chương tiếp theo',
      dotColor: 'bg-[#f59e0b]',
      activeText: 'text-[#d97706]',
      barColor: 'bg-[#f59e0b]',
    },
  ];

  const handleNavClick = (id: SectionId) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 z-40 bg-[#fffdf8]/92 backdrop-blur-md border-b border-slate-900/10 shadow-[0_4px_24px_rgba(15,23,42,0.05)]">
      <ScrollProgressBar />
      <div className="w-[92%] max-w-[1440px] mx-auto h-full flex items-center justify-between gap-4">
        {/* Left: Story Brand Mark */}
        <a
          href="#about"
          onClick={() => handleNavClick('about')}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ff5e3a] to-[#ff8552] border-[1.5px] border-slate-900 flex items-center justify-center text-white font-black text-xs shadow-[0_3px_0_#0f172a] group-hover:-translate-y-0.5 transition-transform">
            TĐ
          </span>
          <span className="font-extrabold text-sm sm:text-base text-slate-900 tracking-tight">
            {language === 'en' ? "Trung Duc's Story" : 'TĐ · Câu chuyện Trung Đức'}
          </span>
        </a>

        {/* Center: Visual 4-Chapter Story Stepper */}
        <nav className="hidden lg:flex items-center gap-2" aria-label="Story Chapters">
          {chapters.map((ch, idx) => {
            const isActive = activeSection === ch.id;
            return (
              <React.Fragment key={ch.id}>
                <a
                  href={`#${ch.id}`}
                  onClick={() => handleNavClick(ch.id)}
                  className={`relative inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    isActive
                      ? `bg-white border border-slate-900/15 shadow-xs ${ch.activeText}`
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-900/[0.04]'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${ch.dotColor} ${
                      isActive ? 'scale-125 ring-4 ring-current/15' : 'opacity-65'
                    } transition-all`}
                  />
                  <span className="font-mono text-[11px] opacity-70">{ch.num}.</span>
                  <span>{ch.label}</span>
                  {isActive && (
                    <span className={`absolute -bottom-[11px] left-3 right-3 h-[2.5px] rounded-full ${ch.barColor}`} />
                  )}
                </a>
                {idx < chapters.length - 1 && (
                  <span className="w-5 h-[1.5px] bg-slate-300/80 rounded-full" aria-hidden="true" />
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Right: Language Toggle + Vibrant Story CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setLanguage(language === 'vi' ? 'en' : 'vi')}
            className="px-3 py-1.5 rounded-full border border-slate-900/15 bg-white text-xs font-extrabold text-slate-700 hover:border-slate-900/35 hover:text-slate-900 transition-colors cursor-pointer"
            title={language === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
          >
            {language === 'vi' ? 'VI / EN' : 'EN / VI'}
          </button>

          <a
            href="#contact"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold story-cta-btn"
          >
            <span>{language === 'en' ? 'Invite to Interview' : 'Mời phỏng vấn'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl border border-slate-900/15 bg-white text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 right-0 bg-[#fffdf8] border-b-2 border-slate-900 shadow-xl px-5 py-4 space-y-2">
          {chapters.map((ch) => {
            const isActive = activeSection === ch.id;
            return (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                onClick={() => handleNavClick(ch.id)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                  isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${ch.dotColor}`} />
                <span className="font-mono text-xs opacity-75">{ch.num}.</span>
                <span>{ch.label}</span>
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={() => handleNavClick('contact')}
            className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-extrabold story-cta-btn"
          >
            <span>{language === 'en' ? 'Invite to Interview' : 'Mời phỏng vấn'}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
};
