import React from 'react';
import {
  BookOpen,
  Zap,
  CheckCircle2,
  Cloud,
  Trophy,
  ArrowRight,
  MapPin,
  Sparkles,
} from 'lucide-react';
import type { ProfileInfo, EducationItem, TimelineItem } from '../types/portfolio';
import { useLanguage } from '../contexts/LanguageContext';
import { AnimatedCounter } from './ui/MotionPrimitives';
import { computeTotalExperienceMonths } from '../utils/experienceDuration';

export type StoryChapterKey = 'lean-solutions' | 'examtrust' | 'netviet' | 'rikkeisoft';

interface HeroProps {
  profile: ProfileInfo;
  education?: EducationItem;
  experiences?: TimelineItem[];
  onOpenCustomizer?: () => void;
  onOpenMediaModal?: (media: { type: 'video' | 'image'; url: string; title: string }) => void;
  onJumpToChapter?: (chapter: StoryChapterKey) => void;
}

const HOOK_TICKER_ITEMS = [
  { labelVi: 'DataCamp Certified AI Engineer', labelEn: 'DataCamp Certified AI Engineer', color: 'bg-green-100 text-green-900 border-green-400' },
  { labelVi: 'Lighthouse 99/100', labelEn: 'Lighthouse 99/100', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  { labelVi: '40+ Users thực tế', labelEn: '40+ Active Users', color: 'bg-indigo-100 text-indigo-800 border-indigo-300' },
  { labelVi: '$0/tháng Serverless', labelEn: '$0/mo Serverless', color: 'bg-violet-100 text-violet-800 border-violet-300' },
  { labelVi: '24 AI Tools + Hybrid RAG', labelEn: '24 AI Tools + Hybrid RAG', color: 'bg-orange-100 text-orange-800 border-orange-300' },
  { labelVi: '-75% thời gian soạn đề', labelEn: '-75% Exam Authoring', color: 'bg-teal-100 text-teal-800 border-teal-300' },
  { labelVi: '-80% thời gian lọc CV', labelEn: '-80% CV Screening', color: 'bg-rose-100 text-rose-800 border-rose-300' },
  { labelVi: '95%+ LLM-as-a-Judge', labelEn: '95%+ LLM-as-a-Judge', color: 'bg-sky-100 text-sky-800 border-sky-300' },
  { labelVi: 'AISC 2024 Favorite Project', labelEn: 'AISC 2024 Favorite Project', color: 'bg-amber-100 text-amber-900 border-amber-300' },
];

export const Hero: React.FC<HeroProps> = ({
  profile,
  education,
  experiences = [],
  onJumpToChapter,
}) => {
  const { language } = useLanguage();
  const totalExpMonths = computeTotalExperienceMonths(experiences);
  const expLabel = language === 'en' ? `${totalExpMonths}+ mos` : `${totalExpMonths}+ Th.`;

  const jumpAndScroll = (chapter?: StoryChapterKey, anchor = 'live-demo') => {
    if (chapter && onJumpToChapter) {
      onJumpToChapter(chapter);
    }
    const el = document.getElementById(anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const milestones: Array<{
    num: string;
    title: string;
    year: string;
    sub: string;
    logo: string;
    imgClass?: string;
    active?: boolean;
    onClick: () => void;
  }> = [
    {
      num: '1',
      title: 'TDTU 8.34',
      year: '2022–2026',
      sub: language === 'en' ? 'Honors SE' : 'KTPM Giỏi',
      logo: '/logos/tdtu-logo.png',
      imgClass: 'h-10 sm:h-11 max-w-[96px]',
      onClick: () => jumpAndScroll(undefined, 'chapter-closing'),
    },
    {
      num: '2',
      title: 'AISC 2024',
      year: '2024',
      sub: 'UIT · Lead Dev',
      logo: '/logos/uit-logo.png',
      imgClass: 'h-10 sm:h-11 max-w-[96px]',
      onClick: () => jumpAndScroll(undefined, 'chapter-closing'),
    },
    {
      num: '3',
      title: 'Rikkeisoft',
      year: '01–04/2026',
      sub: 'Java Intern',
      logo: '/logos/rikkei-logo.png',
      imgClass: 'h-11 sm:h-12 max-w-[120px]',
      onClick: () => jumpAndScroll('rikkeisoft', 'live-demo'),
    },
    {
      num: '4',
      title: 'NetVietTV',
      year: '07–10/2026',
      sub: 'HR AI & n8n',
      logo: '/logos/netviet-logo.svg',
      imgClass: 'h-9 sm:h-10 max-w-[124px]',
      onClick: () => jumpAndScroll('netviet', 'live-demo'),
    },
    {
      num: '5',
      title: 'Lean Solutions',
      year: language === 'en' ? '12/2026–Now' : '12/2026–Nay',
      sub: language === 'en' ? 'Current' : 'Hiện tại',
      logo: '/logos/lean-solutions-logo.png',
      imgClass: 'h-10 sm:h-11 max-w-[124px]',
      active: true,
      onClick: () => jumpAndScroll('lean-solutions', 'live-demo'),
    },
  ];

  return (
    <section id="about" className="relative pt-8 pb-6 lg:pt-10 lg:pb-8 overflow-hidden">
      <div className="w-[92%] max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT COLUMN (7 cols): Editorial Storytelling Opening */}
          <div className="lg:col-span-7 space-y-5 text-left">
            {/* Chapter Pill + Live Status */}
            <div className="animate-fade-up flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-[11px] font-black uppercase tracking-wider text-indigo-700">
                <BookOpen className="w-3.5 h-3.5" />
                {language === 'en' ? 'CHAPTER 01 · PROLOGUE' : 'CHƯƠNG 01 · MỞ ĐẦU'}
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {profile.status}
              </span>
            </div>

            {/* Expressive Storytelling Headline (Grounded, Humble & Clear) */}
            <h1 className="animate-fade-up animate-delay-1 text-3xl sm:text-5xl xl:text-[50px] font-black tracking-tight text-slate-900 leading-[1.14]">
              {language === 'en' ? (
                <>
                  Building practical software & AI for{' '}
                  <span className="story-highlight text-slate-950">real-world operations</span>
                </>
              ) : (
                <>
                  Xây dựng phần mềm & ứng dụng AI cho{' '}
                  <span className="story-highlight text-slate-950">bài toán vận hành thực tế</span>
                </>
              )}
            </h1>

            {/* Crisp Identity Subline */}
            <p className="animate-fade-up animate-delay-2 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl font-medium">
              <strong className="font-extrabold text-slate-900">{profile.name}</strong> ·{' '}
              {language === 'en'
                ? 'B.S. Software Engineering (Honors, GPA 8.34 — Ton Duc Thang University) · AI-Augmented Software Engineer building Multi-LLM Gateways, Hybrid RAG & n8n automation with verifiable engineering rigor.'
                : 'Cử nhân Kỹ thuật Phần mềm loại Giỏi ĐH Tôn Đức Thắng (GPA 8.34) · AI-Augmented Software Engineer chuyên kiến trúc Multi-LLM, Hybrid RAG & tự động hóa n8n với quy trình kiểm chứng chặt chẽ.'}
            </p>

            {/* VISUAL JOURNEY MAP (5 Clickable Story Milestones) */}
            <div className="animate-fade-up animate-delay-2 story-card p-4 sm:p-5 bg-white/95">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-slate-500">
                  <Sparkles className="w-3.5 h-3.5 text-[#ff5e3a]" />
                  <span>
                    {language === 'en'
                      ? '5-MILESTONE JOURNEY MAP (CLICK TO JUMP)'
                      : 'BẢN ĐỒ HÀNH TRÌNH 5 CỘT MỐC (BẤM ĐỂ XEM)'}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10.5px] font-extrabold">
                  {language === 'en' ? 'Now: Lean Solutions' : 'Hiện tại: Lean Solutions'}
                </span>
              </div>

              <div className="relative">
                {/* Curving Dotted Journey Line (Desktop) */}
                <svg
                  className="hidden sm:block absolute top-[26px] left-8 right-8 w-[calc(100%-4rem)] h-8 pointer-events-none z-0"
                  viewBox="0 0 600 40"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 10 22 Q 110 4, 210 22 T 410 18 T 590 20"
                    stroke="#6366f1"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                    opacity="0.65"
                  />
                </svg>

                <div className="relative z-10 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {milestones.map((m) => (
                    <button
                      key={m.num}
                      type="button"
                      onClick={m.onClick}
                      className={`group flex flex-col items-center text-center px-2 py-2.5 rounded-2xl transition-all cursor-pointer ${
                        m.active
                          ? 'bg-emerald-50/95 border-[1.5px] border-emerald-400 shadow-xs'
                          : 'bg-white/90 hover:bg-slate-50 border border-slate-200/70 hover:border-slate-300'
                      }`}
                    >
                      <div className="h-12 w-full flex items-center justify-center px-1 group-hover:scale-110 transition-transform">
                        <img
                          src={m.logo}
                          alt={m.title}
                          className={`${m.imgClass || 'h-10 max-w-[110px]'} w-auto object-contain drop-shadow-[0_2px_4px_rgba(15,23,42,0.08)]`}
                        />
                      </div>
                      <span className="mt-1.5 text-xs font-extrabold text-slate-900 leading-tight">
                        {m.title}
                      </span>
                      <span className="mt-0.5 text-[10px] font-mono font-bold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded-md">
                        {m.year}
                      </span>
                      <span className="text-[10.5px] font-semibold text-slate-500 mt-0.5">
                        {m.sub}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action CTAs + Quick Social Row */}
            <div className="animate-fade-up animate-delay-3 flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => jumpAndScroll('netviet', 'live-demo')}
                className="story-cta-btn inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-extrabold cursor-pointer"
              >
                <span>{language === 'en' ? 'Flip Through Projects' : 'Lật trang dự án thực tế'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => jumpAndScroll('examtrust', 'live-demo')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-indigo-50 hover:bg-indigo-100 border-[1.5px] border-slate-900 text-xs sm:text-sm font-extrabold text-indigo-900 shadow-[0_3px_0_#0f172a] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-[#5b4bff]" />
                <span>ExamTrust AI</span>
              </button>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-bold text-slate-600 pl-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#5b4bff] underline decoration-slate-300 underline-offset-4 transition-colors"
                >
                  GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#5b4bff] underline decoration-slate-300 underline-offset-4 transition-colors"
                >
                  LinkedIn
                </a>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-[#ff5e3a]" />
                  {profile.location}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (5 cols): Editorial Portrait Stage + 4 Floating Story Stickers */}
          <div className="animate-fade-up animate-delay-2 lg:col-span-5 relative flex justify-center lg:justify-end pt-4 lg:pt-0">
            <div className="relative w-full max-w-[440px]">
              {/* Top-Left Coral Sticker */}
              <div className="story-sticker animate-orbit-1 hidden sm:inline-flex items-center gap-1.5 absolute -top-3.5 -left-4 z-20 px-3.5 py-1.5 rounded-full bg-[#ff5e3a] text-white text-xs font-black -rotate-3">
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>24 AI Tools · RAG</span>
              </div>

              {/* Top-Right Emerald Sticker */}
              <div className="story-sticker animate-orbit-2 hidden sm:inline-flex items-center gap-1.5 absolute top-8 -right-4 z-20 px-3.5 py-1.5 rounded-full bg-[#10b981] text-white text-xs font-black rotate-2">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Lighthouse 99/100</span>
              </div>

              {/* Bottom-Left Indigo Sticker */}
              <div className="story-sticker animate-orbit-2 hidden sm:inline-flex items-center gap-1.5 absolute bottom-20 -left-5 z-20 px-3.5 py-1.5 rounded-full bg-[#5b4bff] text-white text-xs font-black -rotate-2">
                <Cloud className="w-3.5 h-3.5" />
                <span>$0/tháng Serverless</span>
              </div>

              {/* Bottom-Right Peach Sticker */}
              <div className="story-sticker animate-orbit-1 hidden sm:inline-flex items-center gap-1.5 absolute -bottom-3 -right-3 z-20 px-3.5 py-1.5 rounded-full bg-[#fed7aa] text-slate-900 text-xs font-black rotate-2">
                <Trophy className="w-3.5 h-3.5 text-[#ea580c]" />
                <span>AISC 2024 Favorite</span>
              </div>

              {/* Main Portrait Story Card */}
              <div className="story-card overflow-hidden bg-white">
                {/* Portrait Illustration Canvas */}
                <div className="relative h-[300px] sm:h-[330px] bg-white flex items-end justify-center overflow-hidden border-b-[1.5px] border-slate-900">
                  {/* Decorative Soft Ring behind Portrait */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 rounded-full border-2 border-dashed border-indigo-200/80" />

                  <img
                    src="/images/trungduc-portrait-hero.jpg"
                    alt="Nguyễn Trung Đức"
                    className="relative z-10 h-[98%] w-auto object-contain object-bottom transition-transform duration-500 hover:scale-105"
                  />

                  {/* Subtle TDTU Badge bottom-left inside stage */}
                  {education?.logo && (
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-2 px-2.5 py-1 rounded-xl bg-white/90 border border-slate-900/15 shadow-xs">
                      <img src={education.logo} alt="TDTU" className="h-5 w-auto object-contain" />
                      <span className="text-[10.5px] font-extrabold text-slate-800">TDTU · 2022–2026</span>
                    </div>
                  )}
                </div>

                {/* Compact 3 Colorful Stat Tiles */}
                <div className="p-4 grid grid-cols-3 gap-2.5 bg-white">
                  <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-2.5 text-center">
                    <div className="text-xl sm:text-2xl font-black font-mono text-indigo-700 tabular-nums">
                      <AnimatedCounter value={profile.stats.gpa} />
                    </div>
                    <div className="text-[10.5px] font-extrabold text-indigo-900/80 mt-0.5">
                      GPA {language === 'en' ? 'Honors' : 'Loại Giỏi'}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-2.5 text-center">
                    <div className="text-xl sm:text-2xl font-black font-mono text-emerald-700 tabular-nums">
                      <AnimatedCounter value={expLabel} />
                    </div>
                    <div className="text-[10.5px] font-extrabold text-emerald-900/80 mt-0.5">
                      {language === 'en' ? 'Real-time Exp' : 'Thực chiến'}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-orange-50 border border-orange-200 p-2.5 text-center">
                    <div className="text-xl sm:text-2xl font-black font-mono text-orange-600 tabular-nums">
                      <AnimatedCounter value="40+" />
                    </div>
                    <div className="text-[10.5px] font-extrabold text-orange-900/80 mt-0.5">
                      {language === 'en' ? 'Active Users' : 'Users thực tế'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* KINETIC HR HOOK TICKER STRIP (Continuous Visual Hook without vertical bloat) */}
        <div className="mt-8 rounded-2xl border-[1.5px] border-slate-900 bg-white/90 py-2.5 overflow-hidden shadow-[0_4px_0_rgba(15,23,42,0.06)]">
          <div className="animate-ticker gap-3 px-3">
            {[...HOOK_TICKER_ITEMS, ...HOOK_TICKER_ITEMS].map((item, idx) => (
              <span
                key={idx}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border text-xs font-extrabold whitespace-nowrap ${item.color}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-75" />
                {language === 'en' ? item.labelEn : item.labelVi}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
