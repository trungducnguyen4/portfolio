import React from 'react';
import type { ProfileInfo, EducationItem } from '../types/portfolio';
import { ArrowRight, Mail, MapPin, Sparkles, GraduationCap, Trophy, ZoomIn, Award } from 'lucide-react';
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

export const Hero: React.FC<HeroProps> = ({ profile, education, onOpenMediaModal }) => {
  const { language, t } = useLanguage();

  return (
    <section
      id="about"
      className="relative pt-10 lg:pt-14 pb-16 overflow-hidden bg-white border-b border-slate-200/80"
    >
      {/* Blurred Translucent Bachelor Degree Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src="/images/tdtu-bachelor-degree.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center scale-105 blur-[2px] opacity-[0.34]"
        />
        {/* Soft readability veil so text stays razor sharp */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/75 to-white/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/45 via-transparent to-white/95" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left Column: Introductions + Concise Merged Education */}
          <div className="flex-1 text-center lg:text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-red-50/90 text-red-700 border border-red-200 mb-5 shadow-xs backdrop-blur-xs">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
              <span className="w-2 h-2 rounded-full bg-red-600 -ml-3" />
              <span>{profile.status}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-950 leading-tight">
              {t('heroGreeting')}{' '}
              <span className="text-gradient-red block mt-1">{profile.name}</span>
            </h1>

            {/* Sub-headline / Persona */}
            <div className="mt-3 flex items-center justify-center lg:justify-start gap-2 text-lg sm:text-xl font-bold text-slate-800">
              <span className="text-red-600 font-mono font-extrabold">❯</span>
              <span>{profile.title}</span>
            </div>

            {/* Bio paragraph */}
            <p className="mt-4 text-sm sm:text-base text-slate-700 max-w-2xl leading-relaxed font-normal">
              <RichText text={profile.bio} />
            </p>

            {/* Concise Merged Education Card (Học vấn gộp gọn trong Giới thiệu) */}
            {education && (
              <div className="mt-6 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-md max-w-2xl mx-auto lg:mx-0 text-left">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-white p-1.5 border border-slate-200 shadow-2xs flex items-center justify-center shrink-0">
                      <img
                        src={education.logo}
                        alt={education.school}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-red-700 bg-red-50 px-2 py-0.5 rounded-md border border-red-200">
                          <GraduationCap className="w-3 h-3" />
                          {language === 'en' ? 'Education' : 'Học vấn'}
                        </span>
                        <span className="text-[11px] font-bold text-slate-500 font-mono">
                          {education.period}
                        </span>
                      </div>
                      <h2 className="text-sm sm:text-base font-black text-slate-900 mt-0.5 truncate">
                        {education.school}
                      </h2>
                      <p className="text-xs font-semibold text-slate-600">
                        {education.degree} ·{' '}
                        <span className="text-red-600 font-extrabold">
                          {education.classification} (GPA {education.gpa})
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Clickable Real Bachelor Degree Thumbnail */}
                  <button
                    type="button"
                    onClick={() =>
                      onOpenMediaModal?.({
                        type: 'image',
                        url: '/images/tdtu-bachelor-degree.jpg',
                        title:
                          language === 'en'
                            ? 'Bachelor of Science in Software Engineering (Very Good — GPA 8.34) · TDTU'
                            : 'Bằng Cử nhân Kỹ thuật Phần mềm (Tốt nghiệp hạng Giỏi — GPA 8.34) · ĐH Tôn Đức Thắng',
                      })
                    }
                    className="group relative flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 hover:bg-red-600 text-white text-xs font-bold transition-all cursor-pointer shrink-0 self-start sm:self-center shadow-xs"
                    title={language === 'en' ? 'View Bachelor Degree' : 'Xem ảnh Bằng Cử nhân'}
                  >
                    <Award className="w-3.5 h-3.5 text-amber-300 group-hover:text-white shrink-0" />
                    <span>{language === 'en' ? 'View Degree' : 'Xem Bằng Cử nhân'}</span>
                    <ZoomIn className="w-3.5 h-3.5 opacity-80" />
                  </button>
                </div>

                {/* Compact Honors Row */}
                <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    {language === 'en'
                      ? '4th Place & Most Favorite Project — AISC 2024 (UIT VNU-HCM)'
                      : 'Giải Khuyến Khích & Đề tài Yêu thích nhất — AISC 2024 (UIT ĐHQG-HCM)'}
                  </span>
                </div>
              </div>
            )}

            {/* Key stats row */}
            <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-2xl text-center border border-slate-200/90 shadow-xs hover:border-red-200 transition-colors">
                <div className="text-2xl sm:text-3xl font-black text-red-600 font-mono">
                  {profile.stats.gpa}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5 font-semibold">
                  {profile.stats.gpaNote}
                </div>
              </div>
              <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-2xl text-center border border-slate-200/90 shadow-xs hover:border-red-200 transition-colors">
                <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">
                  {profile.stats.experienceMonths}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5 font-semibold">
                  {profile.stats.experienceNote}
                </div>
              </div>
              <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-2xl text-center border border-slate-200/90 shadow-xs hover:border-red-200 transition-colors">
                <div className="text-2xl sm:text-3xl font-black text-red-600 font-mono">
                  {profile.stats.aiDeliveryRate}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5 font-semibold">
                  {profile.stats.aiDeliveryNote}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="#live-demo"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-600/25 transition-all hover:scale-105"
              >
                <Sparkles className="w-4 h-4" />
                {t('heroBtnLiveDemo')}
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#experience"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-slate-900 bg-white/90 border-2 border-slate-900 hover:bg-slate-900 hover:text-white transition-all shadow-xs"
              >
                {t('heroBtnExperience')}
              </a>
            </div>

            {/* Social and Location meta */}
            <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm font-semibold text-slate-700">
              <div className="inline-flex items-center gap-1.5 text-slate-800">
                <MapPin className="w-4 h-4 text-red-600 flex-shrink-0" />
                <span>{profile.location}</span>
              </div>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/90 hover:bg-slate-50 text-slate-900 hover:text-red-600 border border-slate-200 hover:border-red-300 shadow-2xs transition-all font-bold"
                title="GitHub: trungducnguyen4"
              >
                <GithubIcon className="w-4 h-4 text-slate-900 group-hover:text-red-600 flex-shrink-0 transition-colors" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/90 hover:bg-slate-50 text-slate-900 hover:text-red-600 border border-slate-200 hover:border-red-300 shadow-2xs transition-all font-bold"
                title="LinkedIn: trungducnguyen1407"
              >
                <LinkedinIcon className="w-4 h-4 text-[#0A66C2] group-hover:text-red-600 flex-shrink-0 transition-colors" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-1.5 text-slate-800 hover:text-red-600 transition-colors"
                title={profile.email}
              >
                <Mail className="w-4 h-4 text-red-600 flex-shrink-0" />
                <span className="font-bold text-slate-900 group-hover:text-red-600">
                  {profile.email}
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: 3D Mascot */}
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
