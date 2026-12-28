import React from 'react';
import type { ProfileInfo, EducationItem, TimelineItem } from '../types/portfolio';
import { useLanguage } from '../contexts/LanguageContext';
import { RichText } from './RichText';
import { AnimatedCounter, SpotlightCard } from './ui/MotionPrimitives';
import { computeTotalExperienceMonths } from '../utils/experienceDuration';

interface HeroProps {
  profile: ProfileInfo;
  education?: EducationItem;
  experiences?: TimelineItem[];
  onOpenCustomizer?: () => void;
  onOpenMediaModal?: (media: { type: 'video' | 'image'; url: string; title: string }) => void;
}

export const Hero: React.FC<HeroProps> = ({ profile, education, experiences = [] }) => {
  const { language, t } = useLanguage();
  const totalExpMonths = computeTotalExperienceMonths(experiences);
  const expLabel = language === 'en' ? `${totalExpMonths}+ mos` : `${totalExpMonths} Th.`;

  return (
    <section
      id="about"
      className="relative min-h-[calc(100vh-4rem)] flex items-center py-14 lg:py-20 overflow-hidden bg-[#f0f4f8]"
    >
      {/* Subtle Pastel Ambient Circles + Soft Degree Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="animate-blob-drift absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#a8d5ba]/25 blur-3xl" />
        <div className="animate-blob-drift absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-[#ffdab9]/25 blur-3xl" style={{ animationDelay: '-4s' }} />
        <div className="animate-blob-drift absolute -bottom-20 right-10 w-96 h-96 rounded-full bg-[#b8a9c9]/25 blur-3xl" style={{ animationDelay: '-8s' }} />
        <img
          src="/images/tdtu-bachelor-degree.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center scale-105 blur-[3px] opacity-[0.09] mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f0f4f8]/92 via-[#f0f4f8]/80 to-[#f0f4f8]/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f0f4f8]/40 via-transparent to-[#f0f4f8]" />
      </div>

      <div className="relative z-10 w-[92%] max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Clean Landing Page Hero Copy & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Soft Status Pill with affectUI twinkle dot */}
            <div className="animate-fade-up animate-delay-1 mb-6 flex justify-center lg:justify-start">
              <span className="neu-badge inline-flex items-center gap-2 px-4 py-1.5 text-xs font-bold text-[#5b7f95]">
                <span className="w-2 h-2 rounded-full bg-[#7c9eb2] fx-twinkle shrink-0" />
                {profile.status}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="animate-fade-up animate-delay-2 text-4xl sm:text-5xl lg:text-[60px] font-bold tracking-tight text-[#2d3748] leading-[1.14]">
              {t('heroGreeting')}{' '}
              <span className="neu-gradient-text block mt-1">{profile.name}</span>
            </h1>

            {/* Role Line */}
            <p className="animate-fade-up animate-delay-2 mt-4 text-lg sm:text-xl font-bold text-[#4a5568]">
              {profile.title}
            </p>

            {/* Bio Paragraph */}
            <p className="animate-fade-up animate-delay-3 mt-4 text-sm sm:text-base text-[#718096] max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              <RichText text={profile.bio} strongClassName="font-bold text-[#2d3748]" />
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-fade-up animate-delay-4 mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#live-demo"
                className="neu-btn-primary inline-flex items-center justify-center px-7 py-3.5 font-bold text-sm"
              >
                {t('heroBtnLiveDemo')}
              </a>

              <a
                href="#exp-lean-solutions"
                className="neu-btn-secondary inline-flex items-center justify-center px-7 py-3.5 font-bold text-sm"
              >
                {t('heroBtnExperience')}
              </a>
            </div>

            {/* Clean Trust / Quick Links Row (Like Serenity's 3-item trust row) */}
            <div className="animate-fade-up animate-delay-5 mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#718096]">
              <span>{profile.location}</span>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#5b7f95] transition-colors underline decoration-[#cbd5e1] underline-offset-4"
              >
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#5b7f95] transition-colors underline decoration-[#cbd5e1] underline-offset-4"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="hover:text-[#5b7f95] transition-colors"
              >
                {profile.email}
              </a>
            </div>
          </div>

          {/* Right Column: Enlarged Serenity-Style Neumorphic Profile & Portrait Card */}
          <div className="animate-fade-up animate-delay-3 lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg lg:max-w-[540px]">
              {/* Floating Top-Right Pill (Gentle floating transition) */}
              <div className="animate-float-gentle hidden sm:flex neu-badge absolute -top-4 -right-3 z-20 px-4 py-2 text-xs sm:text-sm font-bold text-[#4a6b82]">
                GPA 8.34 · {language === 'en' ? 'Very Good' : 'Loại Giỏi'}
              </div>

              <SpotlightCard className="neu-card neu-card-hover p-7 sm:p-9 space-y-6 text-left group">
                {/* Portrait Cutout + Header */}
                <div className="flex items-center gap-5">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl neu-inset overflow-hidden shrink-0 flex items-end justify-center pt-1.5">
                    <img
                      src="/images/trungduc-portrait-cutout.png"
                      alt="Nguyễn Trung Đức"
                      className="w-full h-full object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs sm:text-sm font-semibold text-[#718096]">
                      {language === 'en' ? 'Academic Profile' : 'Hồ sơ Học vấn'}
                    </div>
                    <div className="text-lg sm:text-2xl font-bold text-[#2d3748] mt-0.5 leading-snug">
                      {education?.school || 'ĐH Tôn Đức Thắng'}
                    </div>
                    {education?.logo && (
                      <div className="mt-2 inline-flex items-center gap-1.5">
                        <img
                          src={education.logo}
                          alt=""
                          className="h-6 w-auto object-contain opacity-90"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Inset Degree & Honor Summary */}
                <div className="neu-inset p-4 sm:p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[#718096]">
                    <span>{education?.degree}</span>
                    <span className="font-mono tabular-nums">{education?.period}</span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#4a5568] leading-relaxed">
                    {language === 'en'
                      ? '4th Place & Most Favorite Project — AISC 2024 (UIT VNU-HCM) · Team of 5, Lead Developer'
                      : 'Giải Khuyến Khích & Đề tài Yêu thích nhất — AISC 2024 (UIT ĐHQG-HCM) · Team 5 người, Dev chính'}
                  </p>
                </div>

                {/* 3 Enlarged Neumorphic Stat Tiles with Real-Time Experience Counter */}
                <div className="grid grid-cols-3 gap-3.5">
                  <div className="neu-inset fx-sheen p-4 text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-[#5b7f95] font-mono tabular-nums">
                      <AnimatedCounter value={profile.stats.gpa} />
                    </div>
                    <div className="text-xs font-semibold text-[#718096] mt-1">
                      GPA
                    </div>
                  </div>
                  <div className="neu-inset fx-sheen p-4 text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-[#2d3748] font-mono tabular-nums">
                      <AnimatedCounter value={expLabel} />
                    </div>
                    <div className="text-xs font-semibold text-[#718096] mt-1">
                      {language === 'en' ? 'Real-time Exp' : 'Thực chiến'}
                    </div>
                  </div>
                  <div className="neu-inset fx-sheen p-4 text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-[#8b7ba8] font-mono tabular-nums">
                      <AnimatedCounter value={profile.stats.aiDeliveryRate} />
                    </div>
                    <div className="text-xs font-semibold text-[#718096] mt-1">
                      {language === 'en' ? 'AI Speed' : 'Tốc độ AI'}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
