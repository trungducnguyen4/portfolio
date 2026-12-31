import React from 'react';
import type { AgenticWorkflowData } from '../types/portfolio';
import {
  Workflow,
  GitPullRequest,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { Card, Chip, Separator } from '@heroui/react';
import { RichText } from './RichText';
import { useLanguage } from '../contexts/LanguageContext';
import { AnimatedCounter } from './ui/MotionPrimitives';

interface AgenticWorkflowSectionProps {
  data?: AgenticWorkflowData;
  onOpenMediaModal?: (media: { type: 'video' | 'image'; url: string; title: string }) => void;
}

export const AgenticWorkflowSection: React.FC<AgenticWorkflowSectionProps> = ({
  data,
}) => {
  const { language, t } = useLanguage();

  if (!data) return null;

  const comparison = data.comparisons?.[0];

  return (
    <section id="agentic-workflow" className="py-20 relative bg-[#f0f4f8]/45">
      <div className="w-[92%] max-w-[1600px] mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="mb-3 flex justify-center">
            <div className="neu-badge inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-bold tracking-wide uppercase text-[#5b7f95]">
              <Workflow className="w-3.5 h-3.5 text-[#7c9eb2]" />
              <span>{data.badge || t('workflowBadge')}</span>
            </div>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2d3748] tracking-tight leading-tight">
            {data.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#718096] leading-relaxed font-medium">
            <RichText text={data.subtitle} />
          </p>
        </div>

        {/* Engineering Manifesto Banner (HeroUI Card) */}
        {data.manifesto && (
          <Card className="relative mb-12 rounded-3xl heroui-surface overflow-hidden">
            <Card.Content className="p-6 sm:p-8">
              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex-1 space-y-2.5">
                  <Chip
                    variant="soft"
                    color="danger"
                    size="sm"
                    className="px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider bg-red-50 text-red-700 border border-red-200/70"
                  >
                    <GitPullRequest className="w-3.5 h-3.5 text-red-600 mr-1 inline-block" />
                    <span>{t('workflowManifestoTag')}</span>
                  </Chip>
                  <p className="text-sm sm:text-base text-zinc-800 leading-relaxed font-semibold">
                    &ldquo;<RichText text={data.manifesto} strongClassName="font-black text-zinc-950" />&rdquo;
                  </p>
                </div>
                <div className="flex-shrink-0 flex items-center gap-2.5 bg-zinc-50 px-4 py-2.5 rounded-2xl border border-zinc-200/90">
                  <ShieldCheck className="w-5 h-5 text-red-600 flex-shrink-0" />
                  <div className="text-left">
                    <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">{t('workflowCommitment')}</div>
                    <div className="text-xs font-black text-zinc-950">{t('workflowCommitmentVal')}</div>
                  </div>
                </div>
              </div>

              {/* Quick Metrics Grid */}
              {data.stats && data.stats.length > 0 && (
                <>
                  <Separator className="my-6 bg-zinc-100" />
                  <div className="relative z-10 neu-inset p-3.5">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {data.stats.map((stat, sIdx) => (
                        <div key={sIdx} className="kpi-card fx-sheen px-3 py-2.5">
                          <div className="kpi-value text-lg sm:text-xl xl:text-2xl font-extrabold font-mono tabular-nums">
                            <AnimatedCounter value={stat.val} />
                          </div>
                          <div className="kpi-label text-[11px] font-bold mt-0.5 truncate">{stat.label}</div>
                          <div className="kpi-desc text-[10.5px] mt-0.5 line-clamp-1">{stat.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </Card.Content>
          </Card>
        )}

        {/* HERO COMPARISON: TRADITIONAL AI USAGE VS PR PROOF OF WORK */}
        {comparison && (
          <div className="mb-14">
            <div className="text-center mb-6">
              <span className="text-xs font-black uppercase text-slate-500 tracking-wider">
                {t('workflowComparisonTitle')}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              
              {/* LEFT CARD: NAIVE AI / TRADITIONAL WAY */}
              <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7 flex flex-col justify-between shadow-xs transition-all hover:border-slate-300">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-200 text-slate-700">
                      {t('workflowTradTitle')}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                      Zero Verification
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-slate-800 flex items-center gap-2">
                      <XCircle className="w-5 h-5 text-slate-400 flex-shrink-0" />
                      <span>{comparison.traditionalWay.title}</span>
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {comparison.traditionalWay.desc}
                    </p>
                  </div>

                  {comparison.traditionalWay.bullets && (
                    <div className="space-y-2 pt-2">
                      <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                        {t('workflowTradRisks')}
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {comparison.traditionalWay.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <XCircle className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200">
                  <div className="flex items-start gap-2 text-xs text-amber-800 font-semibold bg-amber-50/90 border border-amber-200/80 p-3.5 rounded-2xl">
                    <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>{t('workflowTradDrawback')} {comparison.traditionalWay.drawback}</span>
                  </div>
                </div>
              </div>

              {/* RIGHT CARD: PR PROOF OF WORK (HERO CARD MATCHING USER'S SCREENSHOT) */}
              <div className="rounded-3xl border-2 border-red-200/90 bg-white p-6 sm:p-7 flex flex-col justify-between shadow-lg shadow-red-500/5 relative overflow-hidden transition-all hover:border-red-300">
                <div className="absolute top-0 right-0 w-2.5 h-full bg-red-600" />

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-red-50 text-red-700 border border-red-200">
                      {t('workflowAgenticTitle')}
                    </span>
                    <span className="text-xs font-bold text-red-600 flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-red-600" />
                      100% Verified
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-red-600 flex-shrink-0" />
                      <span>{comparison.agenticWay.title}</span>
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                      {comparison.agenticWay.desc}
                    </p>
                  </div>

                  {comparison.agenticWay.bullets && (
                    <div className="space-y-2 pt-2">
                      <div className="text-[11px] font-bold text-slate-900 uppercase tracking-wider">
                        {t('workflowAgenticStandards')}
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {comparison.agenticWay.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-red-600 mt-0.5 flex-shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-red-100">
                  <div className="flex items-start gap-2 text-xs text-red-800 font-semibold bg-red-50/80 border border-red-200/80 p-3.5 rounded-2xl">
                    <CheckCircle2 className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                    <span>{comparison.agenticWay.advantage}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 4-STEP PR PIPELINE / CHECKLIST */}
        {data.pipeline && data.pipeline.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-red-600" />
                <h4 className="text-sm sm:text-base font-black text-slate-900 uppercase tracking-wider">
                  {t('workflowPipelineTitle')}
                </h4>
              </div>
              <span className="text-xs font-mono text-slate-500 hidden sm:inline">
                Zero-Break Guarantee
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
              {data.pipeline.map((stage, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl bg-slate-50/70 border border-slate-200 hover:border-red-300 p-5 shadow-xs transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    {/* Stage Header */}
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 rounded-xl bg-red-600 text-white font-mono font-black text-xs flex items-center justify-center shadow-xs">
                        {stage.step}
                      </span>
                      {stage.proofLabel && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-slate-700 border border-slate-200 shadow-2xs">
                          {stage.proofLabel}
                        </span>
                      )}
                    </div>

                    <div>
                      <h5 className="text-sm font-extrabold text-slate-900 group-hover:text-red-600 transition-colors leading-snug">
                        {stage.title}
                      </h5>
                      {stage.subtitle && (
                        <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                          {stage.subtitle}
                        </div>
                      )}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      <RichText text={stage.desc} />
                    </p>

                    {/* Core Action Items */}
                    {stage.actionItems && (
                      <div className="space-y-1.5 pt-1">
                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-wider">
                          {t('workflowActionItems')}
                        </div>
                        <ul className="space-y-1 text-xs text-slate-600">
                          {stage.actionItems.map((act, aIdx) => (
                            <li key={aIdx} className="flex items-start gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-1.5 flex-shrink-0" />
                              <span><RichText text={act} /></span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-500 font-semibold">
                    <span>{language === 'en' ? `Stage ${stage.step}/04` : `Giai đoạn ${stage.step}/04`}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-red-600 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
