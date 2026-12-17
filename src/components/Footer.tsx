import React, { useState } from 'react';
import type { ProfileInfo } from '../types/portfolio';
import { useLanguage } from '../contexts/LanguageContext';

interface FooterProps {
  profile: ProfileInfo;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Serenity-Style 2-Column Contact Card Section (Matches reference screenshot) */}
      <section id="contact" className="py-16 sm:py-24 bg-[#e8eef4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="neu-card p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Headline & Primary/Secondary Action Buttons */}
            <div className="lg:col-span-6 space-y-5 text-left">
              <span className="neu-badge inline-flex items-center px-3.5 py-1 text-xs font-bold text-[#5b7f95]">
                {t('footerBannerTag')}
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#2d3748] tracking-tight leading-tight">
                {t('footerBannerTitle')}
              </h2>

              <p className="text-sm sm:text-base text-[#718096] leading-relaxed font-medium">
                {t('footerBannerText')}
              </p>

              <div className="pt-2 space-y-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="neu-btn-primary w-full inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold"
                >
                  {t('footerBtnEmail')} ({profile.email})
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="neu-btn-secondary w-full inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold cursor-pointer"
                >
                  {copied
                    ? language === 'en'
                      ? 'Email Copied!'
                      : 'Đã sao chép Email!'
                    : language === 'en'
                      ? 'Copy Email Address'
                      : 'Sao chép địa chỉ Email'}
                </button>
              </div>
            </div>

            {/* Right Column: Direct Channels List (Like Serenity's Additional Resources) */}
            <div className="lg:col-span-6 space-y-3.5 text-left">
              <div className="text-sm font-bold text-[#2d3748] mb-2">
                {language === 'en' ? 'Direct Channels' : 'Kênh kết nối trực tiếp'}
              </div>

              <a
                href={`mailto:${profile.email}`}
                className="neu-card neu-card-hover block p-4"
              >
                <div className="text-sm font-bold text-[#2d3748]">Email</div>
                <div className="text-xs font-semibold text-[#5b7f95] mt-0.5">{profile.email}</div>
                <div className="text-xs text-[#718096] mt-0.5">
                  {language === 'en' ? 'Fast response for interviews & technical discussions' : 'Phản hồi nhanh cho phỏng vấn & trao đổi kỹ thuật'}
                </div>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="neu-card neu-card-hover block p-4"
              >
                <div className="text-sm font-bold text-[#2d3748]">GitHub</div>
                <div className="text-xs font-semibold text-[#5b7f95] mt-0.5">github.com/trungducnguyen4</div>
                <div className="text-xs text-[#718096] mt-0.5">
                  {language === 'en' ? 'Source code, 28+ ExamTrust PRs & NetViet HR Pro' : 'Mã nguồn thực tế, 28+ PRs ExamTrust & NetViet HR Pro'}
                </div>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="neu-card neu-card-hover block p-4"
              >
                <div className="text-sm font-bold text-[#2d3748]">LinkedIn</div>
                <div className="text-xs font-semibold text-[#5b7f95] mt-0.5">linkedin.com/in/trungducnguyen1407</div>
                <div className="text-xs text-[#718096] mt-0.5">
                  {language === 'en' ? 'Professional profile & career timeline' : 'Hồ sơ nghề nghiệp & kết nối trực tiếp'}
                </div>
              </a>

              <div className="neu-inset p-4">
                <div className="text-sm font-bold text-[#2d3748]">
                  {language === 'en' ? 'Location' : 'Khu vực làm việc'}
                </div>
                <div className="text-xs font-semibold text-[#5b7f95] mt-0.5">{profile.location}</div>
                <div className="text-xs text-[#718096] mt-0.5">
                  {language === 'en' ? 'Available for On-site / Hybrid / Remote roles' : 'Sẵn sàng làm việc On-site / Hybrid / Remote'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serenity Dark Slate Footer (#4a5568) */}
      <footer className="bg-[#4a5568] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7c9eb2] to-[#b8a9c9] flex items-center justify-center text-white font-bold text-xs">
              TĐ
            </span>
            <span className="font-bold">Nguyễn Trung Đức</span>
            <span className="text-white/60">· AI-Augmented Software Engineer</span>
          </div>

          <div className="flex items-center gap-5 text-white/80 font-semibold">
            <a href="#about" className="hover:text-white transition-colors">
              {language === 'en' ? 'About' : 'Giới thiệu'}
            </a>
            <a href="#live-demo" className="hover:text-white transition-colors">
              {language === 'en' ? 'Projects' : 'Dự án'}
            </a>
            <a href="#experience" className="hover:text-white transition-colors">
              {language === 'en' ? 'Experience' : 'Kinh nghiệm'}
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-colors cursor-pointer"
            >
              {language === 'en' ? 'Back to top' : 'Lên đầu trang'}
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
