import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { ScrollProgressBar } from './ui/MotionPrimitives';

interface NavbarProps {
  onOpenCustomizer?: () => void;
}

const SECTION_IDS = [
  'about',
  'live-demo',
  'agentic-workflow',
  'achievements',
  'contact',
] as const;

type SectionId = (typeof SECTION_IDS)[number];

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

      const offsetThreshold = 160;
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

  const navLinks: Array<{ id: SectionId; label: string }> = [
    { id: 'about', label: language === 'en' ? 'About' : 'Giới thiệu' },
    { id: 'live-demo', label: language === 'en' ? 'Projects & Exp' : 'Dự án & Kinh nghiệm' },
    { id: 'agentic-workflow', label: language === 'en' ? 'Workflow' : 'Quy trình' },
    { id: 'achievements', label: language === 'en' ? 'Achievements' : 'Thành tích' },
  ];

  const handleNavClick = (id: SectionId) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 z-40 bg-[#f0f4f8]/95 backdrop-blur-md shadow-[0_2px_16px_rgba(163,177,198,0.22)]">
      <ScrollProgressBar />
      <div className="w-[92%] max-w-[1600px] mx-auto h-full flex items-center justify-between gap-4">
        {/* Left: Minimal Brand */}
        <a
          href="#about"
          onClick={() => handleNavClick('about')}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7c9eb2] to-[#b8a9c9] flex items-center justify-center text-white font-bold text-sm shadow-[-2px_-2px_6px_rgba(255,255,255,0.85),2px_2px_6px_rgba(163,177,198,0.45)]">
            TĐ
          </span>
          <span className="font-bold text-base text-[#2d3748] group-hover:text-[#5b7f95] transition-colors">
            Trung Đức
          </span>
        </a>

        {/* Center: Clean Icon-Free Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main Navigation">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ease-out ${
                  isActive
                    ? 'neu-inset text-[#4a6b82] font-bold fx-pop'
                    : 'text-[#718096] hover:text-[#2d3748] hover:bg-white/40'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Language Switch + Primary CTA */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <div className="neu-inset flex items-center p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setLanguage('vi')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                language === 'vi'
                  ? 'bg-[#7c9eb2] text-white'
                  : 'text-[#718096] hover:text-[#2d3748]'
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                language === 'en'
                  ? 'bg-[#7c9eb2] text-white'
                  : 'text-[#718096] hover:text-[#2d3748]'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#contact"
            onClick={() => handleNavClick('contact')}
            className="neu-btn-primary px-5 py-2 text-sm font-bold"
          >
            {t('navContact')}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="md:hidden neu-btn-secondary p-2 text-[#2d3748]"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#f0f4f8] px-4 pb-5 pt-2 shadow-lg space-y-2">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`block px-4 py-2.5 rounded-xl text-sm font-bold ${
                activeSection === item.id ? 'neu-inset text-[#4a6b82]' : 'text-[#4a5568]'
              }`}
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 flex items-center justify-between gap-3">
            <div className="neu-inset flex items-center p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setLanguage('vi')}
                className={`px-3 py-1 rounded-lg ${
                  language === 'vi' ? 'bg-[#7c9eb2] text-white' : 'text-[#718096]'
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-lg ${
                  language === 'en' ? 'bg-[#7c9eb2] text-white' : 'text-[#718096]'
                }`}
              >
                EN
              </button>
            </div>
            <a
              href="#contact"
              onClick={() => handleNavClick('contact')}
              className="neu-btn-primary flex-1 text-center py-2.5 text-sm font-bold"
            >
              {t('navContact')}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
