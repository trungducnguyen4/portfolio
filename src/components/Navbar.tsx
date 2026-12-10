import React from 'react';
import { Sparkles, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface NavbarProps {
  onOpenCustomizer?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-white/90 border-b border-slate-200/80 transition-colors shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-red-600 to-red-700 flex items-center justify-center text-white font-extrabold text-base shadow-md shadow-red-500/25 group-hover:scale-105 transition-transform shrink-0">
              TĐ
            </div>
            <div className="min-w-0">
              <div className="font-bold text-slate-900 group-hover:text-red-600 transition-colors flex items-center gap-1.5 whitespace-nowrap">
                <span>Trung Đức</span>
                <span className="hidden xl:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-red-50 text-red-700 border border-red-200">
                  <Sparkles className="w-2.5 h-2.5 mr-1 text-red-600" />
                  AI Engineer
                </span>
              </div>
              <div className="text-[11px] text-slate-500 font-medium whitespace-nowrap">TDTU · SWE (8.34)</div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-4 text-[13px] font-semibold text-slate-700 shrink-0">
            <a href="#about" className="hover:text-red-600 transition-colors px-1.5 py-1 whitespace-nowrap">{t('navAbout')}</a>
            <a href="#live-demo" className="hover:text-red-600 transition-colors px-2.5 py-1 rounded-lg bg-red-50/80 text-red-700 border border-red-200 flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              <span>{t('navLiveDemo')}</span>
            </a>
            <a href="#education" className="hover:text-red-600 transition-colors px-1.5 py-1 whitespace-nowrap">{t('navEducation')}</a>
            <a href="#agentic-workflow" className="hover:text-red-600 transition-colors px-1.5 py-1 flex items-center gap-1 whitespace-nowrap">
              <span>{t('navAgentic')}</span>
              <span className="text-[10px] font-black bg-red-50 text-red-700 px-1.5 py-0.5 rounded-full border border-red-200">{t('navPrs')}</span>
            </a>
            <a href="#experience" className="hover:text-red-600 transition-colors px-1.5 py-1 whitespace-nowrap">{t('navExperience')}</a>
            <a href="#achievements" className="hover:text-red-600 transition-colors px-1.5 py-1 whitespace-nowrap">{t('navAchievements')}</a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Language Switcher Toggle */}
            <div className="flex items-center rounded-xl bg-slate-100 p-0.5 border border-slate-300/80 text-xs font-bold shadow-2xs shrink-0">
              <button
                type="button"
                onClick={() => setLanguage('vi')}
                className={`px-2 py-1 rounded-lg transition-all flex items-center gap-1 cursor-pointer whitespace-nowrap ${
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
                className={`px-2 py-1 rounded-lg transition-all flex items-center gap-1 cursor-pointer whitespace-nowrap ${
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

            {/* Contact CTA */}
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-red-600 text-white hover:bg-red-700 transition-all shadow-md shadow-red-600/25 hover:scale-105 whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>{t('navContact')}</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
