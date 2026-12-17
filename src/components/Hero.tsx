import React from 'react';
import type { ProfileInfo, EducationItem } from '../types/portfolio';
import { ArrowRight, Mail, MapPin, GraduationCap, Trophy } from 'lucide-react';
import { Card, Chip, Separator, buttonVariants } from '@heroui/react';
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
      className="relative pt-10 lg:pt-14 pb-16 overflow-hidden bg-white border-b border-slate-200/80"
    >
      {/* Blurred Translucent Bachelor Degree Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src="/images/tdtu-bachelor-degree.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center scale-105 blur-[2.5px] opacity-[0.16]"
        />
        {/* Soft readability veil so text stays razor sharp */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/75 to-white/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/45 via-transparent to-white/95" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left Column: Introductions + Concise Merged Education */}
          <div className="flex-1 text-center lg:text-left">
            {/* Status Chip (HeroUI v3 — calm, no frantic ping) */}
            <div className="mb-5 flex justify-center lg:justify-start">
              <Chip
                variant="soft"
                color="danger"
                size="sm"
                className="px-3 py-1 font-semibold tracking-tight border border-red-200/70 bg-red-50/80 text-red-700"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 mr-1.5 inline-block" />
                {profile.status}
              </Chip>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black tracking-[-0.03em] text-zinc-950 leading-[1.08]">
              {t('heroGreeting')}{' '}
              <span className="text-red-600 block mt-1">{profile.name}</span>
            </h1>

            {/* Sub-headline / Persona */}
            <div className="mt-3.5 flex items-center justify-center lg:justify-start gap-2 text-lg sm:text-xl font-bold text-zinc-800 tracking-tight">
              <span className="text-red-600 font-mono font-extrabold">❯</span>
              <span>{profile.title}</span>
            </div>

            {/* Bio paragraph */}
            <p className="mt-4 text-sm sm:text-[15px] text-zinc-600 max-w-2xl leading-relaxed font-normal">
              <RichText text={profile.bio} />
            </p>

            {/* Concise Merged Education Card (HeroUI Card) */}
            {education && (
              <Card className="mt-6 max-w-2xl mx-auto lg:mx-0 text-left bg-white/95 backdrop-blur-md border border-zinc-200/90 shadow-xs rounded-2xl">
                <Card.Content className="p-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-white p-1.5 border border-zinc-200/80 shadow-2xs flex items-center justify-center shrink-0">
                      <img
                        src={education.logo}
                        alt={education.school}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <Chip
                          variant="soft"
                          color="danger"
                          size="sm"
                          className="h-5 px-2 text-[10px] font-bold uppercase tracking-wider bg-red-50 text-red-700"
                        >
                          <GraduationCap className="w-3 h-3 mr-1 inline-block" />
                          {language === 'en' ? 'Education' : 'Học vấn'}
                        </Chip>
                        <span className="text-[11px] font-semibold text-zinc-500 font-mono tabular-nums">
                          {education.period}
                        </span>
                      </div>
                      <h2 className="text-sm sm:text-base font-extrabold text-zinc-950 mt-0.5 truncate tracking-tight">
                        {education.school}
                      </h2>
                      <p className="text-xs font-medium text-zinc-600">
                        {education.degree} ·{' '}
                        <span className="text-red-600 font-bold">
                          {education.classification} (GPA {education.gpa})
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Compact Honors Row */}
                  <Separator className="my-3 bg-zinc-100" />
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] font-medium text-zinc-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      {language === 'en'
                        ? '4th Place & Most Favorite Project — AISC 2024 (UIT VNU-HCM)'
                        : 'Giải Khuyến Khích & Đề tài Yêu thích nhất — AISC 2024 (UIT ĐHQG-HCM)'}
                    </span>
                  </div>
                </Card.Content>
              </Card>
            )}

            {/* Key stats row (HeroUI Cards with tabular-nums) */}
            <div className="mt-5 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto lg:mx-0">
              <Card className="bg-white/95 border border-zinc-200/90 shadow-2xs rounded-2xl">
                <Card.Content className="p-3.5 text-center">
                  <div className="text-2xl sm:text-3xl font-black text-red-600 font-mono tabular-nums tracking-tight">
                    {profile.stats.gpa}
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-0.5 font-semibold">
                    {profile.stats.gpaNote}
                  </div>
                </Card.Content>
              </Card>
              <Card className="bg-white/95 border border-zinc-200/90 shadow-2xs rounded-2xl">
                <Card.Content className="p-3.5 text-center">
                  <div className="text-2xl sm:text-3xl font-black text-zinc-950 font-mono tabular-nums tracking-tight">
                    {profile.stats.experienceMonths}
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-0.5 font-semibold">
                    {profile.stats.experienceNote}
                  </div>
                </Card.Content>
              </Card>
              <Card className="bg-white/95 border border-zinc-200/90 shadow-2xs rounded-2xl">
                <Card.Content className="p-3.5 text-center">
                  <div className="text-2xl sm:text-3xl font-black text-red-600 font-mono tabular-nums tracking-tight">
                    {profile.stats.aiDeliveryRate}
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-0.5 font-semibold">
                    {profile.stats.aiDeliveryNote}
                  </div>
                </Card.Content>
              </Card>
            </div>

            {/* Action Buttons (HeroUI buttonVariants) */}
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="#live-demo"
                className={buttonVariants({
                  variant: 'primary',
                  size: 'md',
                  className:
                    'rounded-xl px-5 h-11 font-bold text-sm bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-600/20',
                })}
              >
                <span>{t('heroBtnLiveDemo')}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#experience"
                className={buttonVariants({
                  variant: 'secondary',
                  size: 'md',
                  className:
                    'rounded-xl px-5 h-11 font-bold text-sm bg-white hover:bg-zinc-100 text-zinc-900 border border-zinc-300',
                })}
              >
                {t('heroBtnExperience')}
              </a>
            </div>

            {/* Social and Location meta */}
            <Separator className="mt-6 mb-4 bg-zinc-200/80" />
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm font-medium text-zinc-600">
              <div className="inline-flex items-center gap-1.5 text-zinc-700">
                <MapPin className="w-4 h-4 text-red-600 flex-shrink-0" />
                <span>{profile.location}</span>
              </div>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({
                  variant: 'tertiary',
                  size: 'sm',
                  className:
                    'rounded-lg h-8 px-3 bg-white border border-zinc-200 text-zinc-800 hover:border-zinc-300 hover:text-red-600 font-semibold text-xs',
                })}
                title="GitHub: trungducnguyen4"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({
                  variant: 'tertiary',
                  size: 'sm',
                  className:
                    'rounded-lg h-8 px-3 bg-white border border-zinc-200 text-zinc-800 hover:border-zinc-300 hover:text-red-600 font-semibold text-xs',
                })}
                title="LinkedIn: trungducnguyen1407"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-[#0A66C2]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-1.5 text-zinc-700 hover:text-red-600 transition-colors"
                title={profile.email}
              >
                <Mail className="w-4 h-4 text-red-600 flex-shrink-0" />
                <span className="font-semibold text-zinc-800 group-hover:text-red-600">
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
