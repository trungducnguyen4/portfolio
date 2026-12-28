import React, { useState } from 'react';
import type { CertificationItem, ActivityItem, AcademicAchievementItem } from '../types/portfolio';
import {
  Award,
  GraduationCap,
  ExternalLink,
  ZoomIn,
  Play,
  FileCheck2,
  Trophy,
  Globe2,
  ArrowUp,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { RadialScoreGauge } from './ui/DynamicCharts';

interface AchievementsSectionProps {
  certifications?: CertificationItem[];
  activities?: ActivityItem[];
  highSchoolAchievement?: AcademicAchievementItem;
  onOpenMediaModal?: (media: { type: 'video' | 'image'; url: string; title: string }) => void;
}

interface TimelineEntry {
  id: string;
  category: 'certifications' | 'achievements' | 'activities';
  date: string;
  title: string;
  subtitle: string;
  highlight: string;
  summary: string;
  icon: 'cert' | 'grad' | 'activity';
  logo?: string;
  logoAlt?: string;
  gauge?: { value: number; max: number; display: string; color: string };
  externalUrl?: string;
  externalLabel?: string;
  media?: { type: 'image' | 'video'; url: string; title: string; label: string };
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({
  certifications = [],
  activities = [],
  highSchoolAchievement,
  onOpenMediaModal,
}) => {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'all' | 'certifications' | 'achievements' | 'activities'>('all');

  const entries: TimelineEntry[] = [
    ...certifications.map((cert) => ({
      id: `cert-${cert.id}`,
      category: 'certifications' as const,
      date: cert.issuedDate,
      title: cert.name,
      subtitle: `${cert.issuer} · ${cert.level}`,
      highlight: cert.score,
      summary: `L: ${cert.skills.listening.split(' ')[0]} · R: ${cert.skills.reading.split(' ')[0]} · S: ${cert.skills.speaking.split(' ')[0]} · W: ${cert.skills.writing.split(' ')[0]} · G&V: ${cert.skills.grammarAndVocab}`,
      icon: 'cert' as const,
      logo: '/logos/aptis-logo.jpg',
      logoAlt: 'British Council Aptis',
      gauge: (() => {
        const m = cert.score.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);
        return m ? { value: Number(m[1]), max: Number(m[2]), display: m[1], color: '#7c9eb2' } : undefined;
      })(),
      externalUrl: cert.credentialUrl,
      externalLabel: language === 'en' ? 'Verify' : 'Xác minh',
      media: cert.image
        ? {
            type: 'image' as const,
            url: cert.image,
            title: `${cert.name} — ${cert.issuer} (${cert.score})`,
            label: language === 'en' ? 'Certificate' : 'Xem bằng',
          }
        : undefined,
    })),
    ...activities.map((act) => ({
      id: `act-${act.id}`,
      category: 'activities' as const,
      date: act.period,
      title: `${act.role} — ${act.organization}`,
      subtitle: [act.workType, act.location].filter(Boolean).join(' · '),
      highlight: act.duration || (language === 'en' ? 'Activity' : 'Hoạt động'),
      summary: act.description,
      icon: 'activity' as const,
      logo: '/logos/vco-group-logo.png',
      logoAlt: act.organization,
      externalUrl: act.media?.projectUrl,
      externalLabel: 'Website',
      media: act.media?.videoUrl
        ? {
            type: 'video' as const,
            url: act.media.videoUrl,
            title: act.media.videoTitle || `${act.role} - ${act.organization}`,
            label: 'Video',
          }
        : act.media?.imageUrl
          ? {
              type: 'image' as const,
              url: act.media.imageUrl,
              title: `${act.organization} - ${act.role}`,
              label: language === 'en' ? 'Photo' : 'Xem ảnh',
            }
          : undefined,
    })),
    ...(highSchoolAchievement
      ? [
          {
            id: 'hs-achievement',
            category: 'achievements' as const,
            date: highSchoolAchievement.period,
            title: highSchoolAchievement.school,
            subtitle: `${highSchoolAchievement.className} · SBD ${highSchoolAchievement.sbd}`,
            highlight: `A01: ${highSchoolAchievement.scores.totalA01}/30`,
            summary:
              language === 'en'
                ? `English ${highSchoolAchievement.scores.english}/10 (Top · NQH Honor Roll No. 121) · Math ${highSchoolAchievement.scores.math} · Physics ${highSchoolAchievement.scores.physics}`
                : `Tiếng Anh ${highSchoolAchievement.scores.english}/10 (Bảng vàng NQH STT 121) · Toán ${highSchoolAchievement.scores.math} · Lý ${highSchoolAchievement.scores.physics}`,
            icon: 'grad' as const,
            logo: '/logos/vtt-school-logo.jpg',
            logoAlt: highSchoolAchievement.school,
            gauge: {
              value: Number(highSchoolAchievement.scores.totalA01) || 26.8,
              max: 30,
              display: String(highSchoolAchievement.scores.totalA01),
              color: '#9f8fb8',
            },
            externalUrl: highSchoolAchievement.scoresUrl,
            externalLabel: language === 'en' ? 'Scores' : 'Tra cứu',
            media: highSchoolAchievement.scoreImage
              ? {
                  type: 'image' as const,
                  url: highSchoolAchievement.scoreImage,
                  title:
                    language === 'en'
                      ? 'NQH High School Honor Roll: Outstanding English Student - Class of 2K4'
                      : 'Bảng vàng vinh danh NQH · STT 121: Nguyễn Trung Đức',
                  label: language === 'en' ? 'Honor Roll' : 'Bảng vàng',
                }
              : undefined,
          },
        ]
      : []),
  ];

  const filteredEntries =
    activeTab === 'all' ? entries : entries.filter((item) => item.category === activeTab);

  const renderIcon = (icon: TimelineEntry['icon']) => {
    if (icon === 'cert') return <FileCheck2 className="w-4 h-4 text-[#5b7f95]" />;
    if (icon === 'grad') return <GraduationCap className="w-4 h-4 text-[#5b7f95]" />;
    return <Globe2 className="w-4 h-4 text-[#6c5c8a]" />;
  };

  return (
    <section id="achievements" className="scroll-mt-16 py-16 sm:py-20 relative bg-[#f0f4f8]/45">
      <div className="w-[92%] max-w-[1600px] mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="neu-badge inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-bold text-[#5b7f95] mb-3">
            <Trophy className="w-3.5 h-3.5 text-[#7c9eb2]" />
            {t('achieveBadge')}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2d3748] tracking-tight">
            {t('achieveTitle')}
          </h2>
          <p className="mt-2 text-[#718096] text-sm sm:text-base">
            {language === 'en'
              ? 'Concise timeline of certifications, activities, and academic honors.'
              : 'Dòng thời gian rút gọn các chứng chỉ, hoạt động và thành tích học thuật.'}
          </p>
        </div>

        {/* Compact Single Card containing ALL Achievements with Timeline Arrows */}
        <div className="heroui-surface rounded-3xl p-5 sm:p-8 max-w-5xl mx-auto">
          {/* Compact Filter Tabs inside the single card */}
          <div className="flex flex-wrap items-center justify-center gap-2 pb-6 mb-6 border-b border-slate-200/70">
            {[
              { id: 'all', label: t('achieveAllTab'), count: entries.length },
              {
                id: 'certifications',
                label: t('achieveTabCerts'),
                count: entries.filter((e) => e.category === 'certifications').length,
              },
              {
                id: 'achievements',
                label: t('achieveTabAcademic'),
                count: entries.filter((e) => e.category === 'achievements').length,
              },
              {
                id: 'activities',
                label: t('achieveTabActivities'),
                count: entries.filter((e) => e.category === 'activities').length,
              },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'neu-btn-primary text-white'
                      : 'neu-btn-secondary text-[#4a5568]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-extrabold ${
                      isActive ? 'bg-white/25 text-white' : 'bg-[#e8eef4] text-[#5b7f95]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Vertical Timeline with Arrows */}
          <div className="flex flex-col">
            {filteredEntries.map((item, idx) => (
              <React.Fragment key={item.id}>
                <div
                  className="fx-rise flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 p-4 rounded-2xl neu-inset transition-transform duration-200 hover:-translate-y-0.5"
                  style={{ animationDelay: `${idx * 70}ms` }}
                >
                  {/* Date Milestone Pill */}
                  <div className="flex items-center gap-2.5 sm:w-44 shrink-0">
                    {item.gauge ? (
                      <RadialScoreGauge
                        value={item.gauge.value}
                        max={item.gauge.max}
                        displayValue={item.gauge.display}
                        label=""
                        size={44}
                        strokeColor={item.gauge.color}
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-xl bg-white shadow-xs flex items-center justify-center shrink-0">
                        {renderIcon(item.icon)}
                      </div>
                    )}
                    <span className="text-xs font-mono font-bold text-[#4a6b82] leading-tight">
                      {item.date}
                    </span>
                  </div>

                  {/* Main Concise Info with Brand Logo */}
                  <div className="flex-1 min-w-0 flex items-start gap-3">
                    {item.logo && (
                      <div className="w-12 h-12 rounded-xl bg-white border border-slate-200/90 shadow-xs flex items-center justify-center overflow-hidden shrink-0 p-1">
                        <img
                          src={item.logo}
                          alt={item.logoAlt || item.title}
                          className="w-full h-full object-contain rounded-lg"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm sm:text-base font-bold text-[#2d3748]">
                          {item.title}
                        </h3>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#edf3f7] text-[#456072] border border-[#c3d6e3]">
                          <Award className="w-3 h-3 text-[#7c9eb2]" />
                          {item.highlight}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#718096] mt-0.5">
                        {item.subtitle}
                      </p>
                      <p className="text-xs text-[#4a5568] mt-1 line-clamp-2 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  {/* Compact Action Buttons */}
                  <div className="flex items-center gap-2 shrink-0">
                    {item.media && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenMediaModal?.({
                            type: item.media!.type,
                            url: item.media!.url,
                            title: item.media!.title,
                          })
                        }
                        className="neu-btn-secondary inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-bold cursor-pointer"
                      >
                        {item.media.type === 'video' ? (
                          <Play className="w-3 h-3 text-[#7c9eb2] fill-[#7c9eb2]" />
                        ) : (
                          <ZoomIn className="w-3 h-3 text-[#7c9eb2]" />
                        )}
                        <span>{item.media.label}</span>
                      </button>
                    )}
                    {item.externalUrl && (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="neu-btn-primary inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-bold"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>{item.externalLabel}</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Timeline Arrow Connector (points UP: past -> present) */}
                {idx < filteredEntries.length - 1 && (
                  <div className="flex items-center justify-center sm:justify-start sm:pl-[26px] py-1.5 text-[#7c9eb2]">
                    <div className="flex flex-col items-center">
                      <ArrowUp className="w-4 h-4 -mb-1" />
                      <span className="w-0.5 h-3 bg-[#c3d6e3] rounded-full" />
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
