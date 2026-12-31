import React from 'react';
import { ArrowUp } from 'lucide-react';
import type { ProfileInfo } from '../types/portfolio';
import { useLanguage } from '../contexts/LanguageContext';

interface FooterProps {
  profile: ProfileInfo;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const { language } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-900/10 bg-[#fffdf8]/90 py-6">
      <div className="w-[92%] max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-slate-600">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#ff5e3a] to-[#5b4bff] border border-slate-900 flex items-center justify-center text-white font-black text-[11px]">
            TĐ
          </span>
          <span className="text-slate-900 font-extrabold">{profile.name}</span>
          <span className="text-slate-400">·</span>
          <span>AI-Augmented Software Engineer</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a href="#about" className="hover:text-slate-900 transition-colors">
            {language === 'en' ? '01. Origin' : '01. Khởi nguồn'}
          </a>
          <a href="#live-demo" className="hover:text-[#ff5e3a] transition-colors">
            {language === 'en' ? '02. Projects' : '02. Dự án'}
          </a>
          <a href="#chapter-closing" className="hover:text-[#5b4bff] transition-colors">
            {language === 'en' ? '03. Workflow' : '03. Quy trình'}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-slate-900 transition-colors">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-slate-900 transition-colors">
            LinkedIn
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'Top' : 'Đầu trang'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
