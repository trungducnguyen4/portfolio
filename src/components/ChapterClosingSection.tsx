import React, { useState } from 'react';
import {
  Rocket,
  Award,
  Mail,
  Copy,
  Check,
  ZoomIn,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import type {
  ProfileInfo,
  CertificationItem,
  ActivityItem,
  AcademicAchievementItem,
} from '../types/portfolio';
import { useLanguage } from '../contexts/LanguageContext';

interface ChapterClosingSectionProps {
  profile: ProfileInfo;
  certifications?: CertificationItem[];
  activities?: ActivityItem[];
  highSchoolAchievement?: AcademicAchievementItem;
  onOpenMediaModal?: (media: { type: 'video' | 'image'; url: string; title: string }) => void;
}

const AI_WORKFLOW_BEATS = [
  {
    num: '01',
    titleVi: 'Ý tưởng & Spec',
    titleEn: 'Idea & Spec',
    descVi: 'Chuẩn hóa bài toán nghiệp vụ & kiến trúc dữ liệu trước khi viết dòng code đầu tiên.',
    descEn: 'Clarify domain logic & data schemas before writing the first line of code.',
  },
  {
    num: '02',
    titleVi: 'AI Coding',
    titleEn: 'AI Coding',
    descVi: 'Pair-programming với Cursor, Claude & Antigravity để sinh boilerplate sạch, tập trung logic cốt lõi.',
    descEn: 'Pair-program with Cursor, Claude & Antigravity for clean boilerplate while focusing on core logic.',
  },
  {
    num: '03',
    titleVi: 'Kiểm chứng trực quan',
    titleEn: 'Visual Proof PR',
    descVi: 'Test edge-case, tối ưu Lighthouse 99/100, kiểm soát bảo mật RBAC & ảnh chứng minh mọi PR.',
    descEn: 'Verify edge cases, Lighthouse 99/100, RBAC security & visual proof on every PR.',
  },
  {
    num: '04',
    titleVi: 'Ship Production',
    titleEn: 'Ship Production',
    descVi: 'Đưa sản phẩm chạy thật trên Serverless $0/tháng, đo lường tác động và cải tiến liên tục.',
    descEn: 'Deploy to $0/mo serverless production, measure real impact, and iterate fast.',
  },
];

export const ChapterClosingSection: React.FC<ChapterClosingSectionProps> = ({
  profile,
  certifications = [],
  activities = [],
  highSchoolAchievement,
  onOpenMediaModal,
}) => {
  const { language } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const aptis = certifications[0];
  const vco = activities[0];

  const milestones: Array<{
    title: string;
    subtitle: string;
    logo?: string;
    bgClass: string;
    media?: { type: 'image' | 'video'; url: string; title: string };
    url?: string;
  }> = [
    {
      title: 'DataCamp AI Engineer',
      subtitle: language === 'en' ? 'Associate · Valid 2026–2028' : 'Associate · 10/2026–10/2028',
      logo: '/logos/datacamp-logo.svg',
      bgClass: 'bg-[#f0fdf4] border-[#4ade80]',
      media: {
        type: 'image',
        url: '/images/datacamp-ai-engineer-cert.png',
        title: 'DataCamp — AI Engineer For Developers Associate (ID: AIEDA0013230479916 · 25/10/2026 – 24/10/2028)',
      },
      url: 'https://www.datacamp.com/certificate/AIEDA0013230479916',
    },
    {
      title: 'TDTU · GPA 8.34',
      subtitle: language === 'en' ? 'B.S. SE (Honors)' : 'Cử nhân KTPM Giỏi',
      logo: '/logos/tdtu-logo.png',
      bgClass: 'bg-[#fff4ed] border-[#fdba74]',
      media: {
        type: 'image',
        url: '/images/tdtu-bachelor-degree.jpg',
        title: language === 'en' ? 'Bachelor of Software Engineering — TDTU (GPA 8.34)' : 'Bằng Cử nhân Kỹ thuật Phần mềm — ĐH Tôn Đức Thắng (GPA 8.34)',
      },
    },
    {
      title: 'AISC 2024 · UIT',
      subtitle: language === 'en' ? 'Favorite Project · Lead Dev' : 'Đề tài Yêu thích nhất · Dev chính',
      logo: '/logos/uit-logo.png',
      bgClass: 'bg-[#ecfdf5] border-[#6ee7b7]',
      media: {
        type: 'image',
        url: '/images/aisc_2024.jpg',
        title: 'AISC 2024 (UIT ĐHQG-HCM) — Giải Khuyến khích & Đề tài Yêu thích nhất (Team 5 người, Dev chính)',
      },
    },
    {
      title: aptis ? `Aptis ${aptis.level}` : 'Aptis ESOL B2',
      subtitle: aptis ? aptis.score : 'British Council',
      logo: '/logos/aptis-logo.jpg',
      bgClass: 'bg-[#eef2ff] border-[#a5b4fc]',
      media: aptis?.image
        ? {
            type: 'image',
            url: aptis.image,
            title: `${aptis.name} — ${aptis.issuer} (${aptis.score})`,
          }
        : undefined,
    },
    {
      title: vco?.organization || 'VCO Group',
      subtitle: language === 'en' ? 'External Relations · Events' : 'Đối ngoại · Tổ chức Workshop',
      logo: '/logos/vco-group-logo.png',
      bgClass: 'bg-[#fff1f2] border-[#fda4af]',
      media: vco?.media?.imageUrl
        ? {
            type: 'image',
            url: vco.media.imageUrl,
            title: `${vco.organization} — ${vco.role}`,
          }
        : undefined,
    },
    {
      title: highSchoolAchievement?.school || 'THPT Võ Trường Toản',
      subtitle: highSchoolAchievement
        ? `A01: ${highSchoolAchievement.scores.totalA01}/30 · Anh ${highSchoolAchievement.scores.english}`
        : 'A01 Top Honors',
      logo: '/logos/vtt-school-logo.jpg',
      bgClass: 'bg-[#eff6ff] border-[#93c5fd]',
      media: highSchoolAchievement?.scoreImage
        ? {
            type: 'image',
            url: highSchoolAchievement.scoreImage,
            title: 'Bảng vàng vinh danh NQH · STT 121: Nguyễn Trung Đức',
          }
        : undefined,
    },
  ];

  return (
    <section id="chapter-closing" className="scroll-mt-20 py-10 lg:py-12 relative">
      <div className="w-[92%] max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT COLUMN (6 cols): Bold Electric Indigo Storytelling Workflow Card */}
          <div className="lg:col-span-6 rounded-[24px] bg-gradient-to-br from-[#5b4bff] via-[#4f46e5] to-[#4338ca] border-[1.5px] border-slate-900 p-6 sm:p-7 text-white shadow-[0_6px_0_rgba(15,23,42,0.12),0_20px_40px_-14px_rgba(79,70,229,0.45)] flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[11px] font-black uppercase tracking-wider text-white mb-3">
                <Rocket className="w-3.5 h-3.5" />
                {language === 'en' ? 'CHAPTER 04 · AI WORKFLOW' : 'CHƯƠNG 04 · QUY TRÌNH'}
              </span>

              <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                {language === 'en'
                  ? 'Verifiable AI-Augmented Workflow'
                  : 'Quy trình AI-Augmented có kiểm chứng'}
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {AI_WORKFLOW_BEATS.map((beat) => (
                <div
                  key={beat.num}
                  className="rounded-2xl bg-white/12 hover:bg-white/18 border border-white/20 p-4 backdrop-blur-xs transition-colors"
                >
                  <div className="text-xs font-black tracking-wide text-amber-300">
                    {beat.num} · {language === 'en' ? beat.titleEn : beat.titleVi}
                  </div>
                  <p className="mt-1.5 text-xs text-indigo-50/95 leading-relaxed font-medium">
                    {language === 'en' ? beat.descEn : beat.descVi}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN (6 cols): Trophy Shelf + Vibrant Closing CTA Banner */}
          <div
            id="contact"
            className="scroll-mt-20 lg:col-span-6 story-card p-6 sm:p-7 bg-white flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-800">
                  <Award className="w-4 h-4 text-[#ff5e3a]" />
                  <span>{language === 'en' ? 'MILESTONES & HONORS' : 'CỘT MỐC & THÀNH TỰU'}</span>
                </span>
                <span className="text-[11px] font-bold text-slate-500">
                  {language === 'en' ? 'Click any card to view proof' : 'Bấm thẻ để xem ảnh minh chứng'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
                {milestones.map((m, idx) => (
                  <div
                    key={idx}
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      if (m.media && onOpenMediaModal) {
                        onOpenMediaModal(m.media);
                      }
                    }}
                    onKeyDown={(e) => {
                      if ((e.key === 'Enter' || e.key === ' ') && m.media && onOpenMediaModal) {
                        e.preventDefault();
                        onOpenMediaModal(m.media);
                      }
                    }}
                    className={`group rounded-2xl border p-3 text-left transition-all hover:-translate-y-0.5 cursor-pointer ${m.bgClass}`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <div className="flex items-center gap-2 min-w-0">
                        {m.logo && (
                          <img
                            src={m.logo}
                            alt=""
                            className="w-6 h-6 rounded-md object-contain bg-white p-0.5 border border-slate-900/10 shrink-0"
                          />
                        )}
                        <span className="text-xs font-black text-slate-900 truncate">
                          {m.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {m.url && (
                          <a
                            href={m.url}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-0.5 rounded hover:bg-white/70 text-emerald-700 hover:text-emerald-900 transition-colors"
                            title={language === 'en' ? 'Verify credential' : 'Xác minh chứng chỉ'}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {m.media && (
                          <ZoomIn className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-900" />
                        )}
                      </div>
                    </div>
                    <div className="text-[11px] font-semibold text-slate-600 mt-1 line-clamp-1">
                      {m.subtitle}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* VIBRANT CLOSING CTA BANNER */}
            <div className="rounded-2xl bg-gradient-to-r from-[#ff5e3a] via-[#a855f7] to-[#4f46e5] border-[1.5px] border-slate-900 p-5 text-white shadow-[0_4px_0_#0f172a]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-[10.5px] font-black uppercase tracking-widest text-white/85">
                    {language === 'en' ? 'CONNECT NOW' : 'KẾT NỐI NGAY'}
                  </div>
                  <h3 className="text-lg sm:text-xl font-black leading-snug">
                    {language === 'en'
                      ? 'Ready to write the next chapter with your team'
                      : 'Sẵn sàng viết tiếp chương mới cùng đội ngũ của bạn'}
                  </h3>
                </div>

                <a
                  href={`mailto:${profile.email}`}
                  className="shrink-0 w-11 h-11 rounded-full bg-white text-slate-900 border-[1.5px] border-slate-900 flex items-center justify-center shadow-[0_3px_0_#0f172a] hover:scale-105 transition-transform"
                  aria-label="Send Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>

              <div className="mt-4 pt-3 border-t border-white/20 flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white text-slate-900 text-xs font-extrabold hover:bg-slate-100 transition-colors"
                >
                  <span>{profile.email}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/35 hover:bg-slate-900/55 border border-white/25 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? (language === 'en' ? 'Copied!' : 'Đã chép!') : 'Copy'}</span>
                </button>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900/35 hover:bg-slate-900/55 border border-white/25 text-white text-xs font-bold transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900/35 hover:bg-slate-900/55 border border-white/25 text-white text-xs font-bold transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
