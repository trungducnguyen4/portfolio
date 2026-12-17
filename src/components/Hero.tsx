import React from 'react';
import type { ProfileInfo, EducationItem } from '../types/portfolio';
import { ArrowRight, Mail, MapPin, GraduationCap, Trophy } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { SectionMascot } from './SectionMascot';
import { useLanguage } from '../contexts/LanguageContext';
import { RichText } from './RichText';

interface HeroProps {
  profile: ProfileInfo;
  education?: EducationItem;
  onOpenCustomizer?: () => void;
  onOpenMediaModal?: (media: { type: 'video' | 'image'; url: string; title: string }) => void;
}

export const Hero: React.FC<HeroProps> = ({ profile, education }) => {
  const { language, t } = useLanguage();

  return (
    <section
      id="about"
      className="relative pt-10 lg:pt-14 pb-16 overflow-hidden bg-[#f0f4f8]"
    >
      {/* Subtle Pastel Ambient Circles (Serenity Soft UI signature) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-[#a8d5ba]/20 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-[#ffdab9]/25 blur-3xl" />
        <div className="absolute -bottom-16 right-10 w-96 h-96 rounded-full bg-[#b8a9c9]/20 blur-3xl" />
        <img
          src="/images/tdtu-bachelor-degree.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center scale-105 blur-[3px] opacity-[0.11] mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f0f4f8]/92 via-[#f0f4f8]/78 to-[#f0f4f8]/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f0f4f8]/50 via-transparent to-[#f0f4f8]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left Column: Introductions + Concise Merged Education */}
          <div className="flex-1 text-center lg:text-left">
            {/* Status Badge (Neumorphic Pill) */}
            <div className="mb-5 flex justify-center lg:justify-start">
              <div className="neu-badge inline-flex items-center gap-2 px-4 py-1.5 text-xs font-bold text-[#4a6b82]">
                <span className="w-2 h-2 rounded-full bg-[#7c9eb2]" />
                <span>{profile.status}</span>
              </div>
            </div>

            {/* Main Headline (Quicksand + Serenity Steel-Blue to Lavender Gradient) */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-[#2d3748] leading-[1.12]">
              {t('heroGreeting')}{' '}
              <span className="neu-gradient-text block mt-1">{profile.name}</span>
            </h1>

            {/* Sub-headline / Persona */}
            <div className="mt-3.5 flex items-center justify-center lg:justify-start gap-2 text-lg sm:text-xl font-bold text-[#4a5568]">
              <span className="text-[#7c9eb2] font-mono font-extrabold">❯</span>
              <span>{profile.title}</span>
            </div>

            {/* Bio paragraph */}
            <p className="mt-4 text-sm sm:text-[15.5px] text-[#718096] max-w-2xl leading-relaxed font-medium">
              <RichText text={profile.bio} strongClassName="font-bold text-[#2d3748]" />
            </p>

            {/* Concise Merged Education Card (Neumorphic Card) */}
            {education && (
              <div className="neu-card mt-6 p-5 max-w-2xl mx-auto lg:mx-0 text-left">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-[#f0f4f8] p-2 neu-inset flex items-center justify-center shrink-0">
                    <img
                      src={education.logo}
                      alt={education.school}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="neu-badge inline-flex items-center gap-1 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#5b7f95]">
                        <GraduationCap className="w-3 h-3" />
                        {language === 'en' ? 'Education' : 'Học vấn'}
                      </span>
                      <span className="text-[11px] font-semibold text-[#718096] font-mono tabular-nums">
                        {education.period}
                      </span>
                    </div>
                    <h2 className="text-sm sm:text-base font-bold text-[#2d3748] mt-1 truncate">
                      {education.school}
                    </h2>
                    <p className="text-xs font-semibold text-[#718096]">
                      {education.degree} ·{' '}
                      <span className="text-[#5b7f95] font-bold">
                        {education.classification} (GPA {education.gpa})
                      </span>
                    </p>
                  </div>
                </div>

                {/* Compact Honors Row (Neumorphic Inset) */}
                <div className="neu-inset mt-3.5 px-3.5 py-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] font-semibold text-[#4a5568]">
                  <span className="inline-flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5 text-[#d99b66] shrink-0" />
                    {language === 'en'
                      ? '4th Place & Most Favorite Project — AISC 2024 (UIT VNU-HCM)'
                      : 'Giải Khuyến Khích & Đề tài Yêu thích nhất — AISC 2024 (UIT ĐHQG-HCM)'}
                  </span>
                </div>
              </div>
            )}

            {/* Key stats row (Neumorphic Cards with tabular-nums) */}
            <div className="mt-6 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="neu-card neu-card-hover p-4 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-[#5b7f95] font-mono tabular-nums">
                  {profile.stats.gpa}
                </div>
                <div className="text-[11px] text-[#718096] mt-1 font-semibold">
                  {profile.stats.gpaNote}
                </div>
              </div>
              <div className="neu-card neu-card-hover p-4 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-[#2d3748] font-mono tabular-nums">
                  {profile.stats.experienceMonths}
                </div>
                <div className="text-[11px] text-[#718096] mt-1 font-semibold">
                  {profile.stats.experienceNote}
                </div>
              </div>
              <div className="neu-card neu-card-hover p-4 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-[#8b7ba8] font-mono tabular-nums">
                  {profile.stats.aiDeliveryRate}
                </div>
                <div className="text-[11px] text-[#718096] mt-1 font-semibold">
                  {profile.stats.aiDeliveryNote}
                </div>
              </div>
            </div>

            {/* Action Buttons (Neumorphic Primary + Secondary) */}
            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#live-demo"
                className="neu-btn-primary inline-flex items-center gap-2 px-6 py-3 font-bold text-sm"
              >
                <span>{t('heroBtnLiveDemo')}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#experience"
                className="neu-btn-secondary inline-flex items-center gap-2 px-6 py-3 font-bold text-sm"
              >
                {t('heroBtnExperience')}
              </a>
            </div>

            {/* Social and Location meta */}
            <div className="mt-7 pt-5 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm font-semibold text-[#718096]">
              <div className="inline-flex items-center gap-1.5 text-[#4a5568]">
                <MapPin className="w-4 h-4 text-[#7c9eb2] flex-shrink-0" />
                <span>{profile.location}</span>
              </div>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="neu-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold"
                title="GitHub: trungducnguyen4"
              >
                <GithubIcon className="w-3.5 h-3.5 text-[#2d3748]" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="neu-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold"
                title="LinkedIn: trungducnguyen1407"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-[#7c9eb2]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-1.5 text-[#4a5568] hover:text-[#5b7f95] transition-colors"
                title={profile.email}
              >
                <Mail className="w-4 h-4 text-[#7c9eb2] flex-shrink-0" />
                <span className="font-bold text-[#2d3748] group-hover:text-[#5b7f95]">
                  {profile.email}
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: 3D Mascot in Soft Neumorphic Frame */}
          <div className="w-full max-w-md lg:w-[420px] flex flex-col items-center justify-center shrink-0">
            <SectionMascot
              image="/avatar3d/avatar_welcome.png"
              alt="3D Mascot Trung Duc"
              speechTitle={t('heroMascotTitle')}
              speechText={t('heroMascotSpeech')}
              size="xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
