import React from 'react';
import {
  Sparkles,
  BarChart3,
  Bot,
  GraduationCap,
  Building2,
  MapPin,
  Cpu,
  MousePointerClick,
  Workflow,
  GitBranch,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { ScreenInScreenFrame } from './ScreenInScreenFrame';
import { ExamTrustScreenInScreen } from './ExamTrustScreenInScreen';
import type { ExamTrustSubScreen } from './ExamTrustScreenInScreen';
import { NetVietScreenInScreen } from './NetVietScreenInScreen';
import { N8nWorkflowScreenInScreen } from './N8nWorkflowScreenInScreen';

export type ActiveDemoProject = 'examtrust' | 'netviet' | 'n8n-ats';

interface InteractiveShowcaseSectionProps {
  activeProject: ActiveDemoProject;
  examTrustScreen: ExamTrustSubScreen;
  onSelectProject: (project: ActiveDemoProject, subScreen?: ExamTrustSubScreen) => void;
}

export const InteractiveShowcaseSection: React.FC<InteractiveShowcaseSectionProps> = ({
  activeProject,
  examTrustScreen,
  onSelectProject,
}) => {
  const { language, t } = useLanguage();

  const isExamTrust = activeProject === 'examtrust';
  const isNetViet = activeProject === 'netviet';
  const isN8nAts = activeProject === 'n8n-ats';

  const currentAddressUrl = isExamTrust
    ? examTrustScreen === 'analytics'
      ? 'https://exam-trust.vercel.app/lecturer/analytics'
      : 'https://exam-trust.vercel.app/lecturer/upload-doc-ai'
    : isN8nAts
      ? 'https://netviet-hr-n8n.onrender.com/workflow/FMzYUjyb6jeerrCT  (3 Workflows Active)'
      : 'https://nexrall-hr-demo.netviet-hr-ios.workers.dev/#/dashboard  (AI Copilot Active)';

  return (
    <section
      id="live-demo"
      className="scroll-mt-20 py-16 sm:py-20 relative bg-gradient-to-b from-white via-slate-50/90 to-slate-50/70 border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200 mb-3 shadow-xs">
              <MousePointerClick className="w-3.5 h-3.5 text-red-600" />
              {t('liveDemoBadge')}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              {t('liveDemoTitle')}
            </h2>
            <p className="mt-2.5 text-slate-600 text-sm sm:text-base leading-relaxed">
              {t('liveDemoSubtitle')}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs self-start lg:self-auto">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>
              {language === 'en'
                ? 'Click tabs, charts, GPS check-in & AI chat directly below'
                : 'Bấm trực tiếp biểu đồ, tạo câu hỏi AI, radar GPS & chatbot bên dưới'}
            </span>
          </div>
        </div>

        {/* Flagship Project Switcher Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: ExamTrust */}
          <div
            onClick={() => onSelectProject('examtrust')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onSelectProject('examtrust');
            }}
            className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
              isExamTrust
                ? 'bg-white border-teal-600 shadow-lg shadow-teal-600/10 ring-1 ring-teal-600/20'
                : 'bg-white/80 border-slate-200 hover:border-slate-300 hover:bg-white'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    isExamTrust ? 'bg-[#148296] text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base sm:text-lg font-black text-slate-900">
                      ExamTrust — AI Assessment
                    </h3>
                    {isExamTrust && (
                      <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200 text-[10px] font-extrabold">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {language === 'en'
                      ? 'Capstone Project · NestJS + Redis BullMQ + LLM-as-a-Judge'
                      : 'Khóa luận Tốt nghiệp TDTU · NestJS + Redis BullMQ + LLM-as-a-Judge'}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Sub-screen Shortcut Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectProject('examtrust', 'analytics');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 transition-all cursor-pointer ${
                  isExamTrust && examTrustScreen === 'analytics'
                    ? 'bg-[#0F1D2C] text-white border-[#0F1D2C]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-400'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Trang Analyze &amp; AI Diff</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectProject('examtrust', 'ai-gen');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 transition-all cursor-pointer ${
                  isExamTrust && examTrustScreen === 'ai-gen'
                    ? 'bg-[#0F1D2C] text-white border-[#0F1D2C]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-400'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Trang Tạo câu hỏi bằng AI</span>
              </button>
            </div>
          </div>

          {/* Card 2: NetViet HR Pro */}
          <div
            onClick={() => onSelectProject('netviet')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onSelectProject('netviet');
            }}
            className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
              isNetViet
                ? 'bg-white border-[#EE4D2D] shadow-lg shadow-orange-500/10 ring-1 ring-[#EE4D2D]/20'
                : 'bg-white/80 border-slate-200 hover:border-slate-300 hover:bg-white'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    isNetViet ? 'bg-[#EE4D2D] text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base sm:text-lg font-black text-slate-900">
                      NetViet HR Pro &amp; AI Copilot
                    </h3>
                    {isNetViet && (
                      <span className="px-2 py-0.5 rounded-full bg-orange-50 text-[#EE4D2D] border border-orange-200 text-[10px] font-extrabold">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {language === 'en'
                      ? 'Production SME System · 40+ Users · $0/mo Cloudflare Serverless'
                      : 'Dự án Doanh nghiệp · 40+ Nhân sự · $0/tháng Cloudflare Serverless'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 ${
                  isNetViet
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                <MapPin className="w-3.5 h-3.5 text-[#EE4D2D]" />
                <span>Trang chủ + Radar GPS</span>
              </span>
              <span
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 ${
                  isNetViet
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                <Bot className="w-3.5 h-3.5 text-indigo-400" />
                <span>Chatbot AI + RBAC</span>
              </span>
              <span className="px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                <Cpu className="w-3 h-3" />
                24 Tools
              </span>
            </div>
          </div>

          {/* Card 3: n8n AI Recruitment Automation */}
          <div
            onClick={() => onSelectProject('n8n-ats')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onSelectProject('n8n-ats');
            }}
            className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
              isN8nAts
                ? 'bg-white border-purple-600 shadow-lg shadow-purple-600/10 ring-1 ring-purple-600/20'
                : 'bg-white/80 border-slate-200 hover:border-slate-300 hover:bg-white'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    isN8nAts ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <Workflow className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base sm:text-lg font-black text-slate-900">
                      n8n AI Recruitment ATS
                    </h3>
                    {isN8nAts && (
                      <span className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-extrabold">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {language === 'en'
                      ? 'Self-Host n8n + Gemini 2.0 + Supabase PG · Interactive Canvas'
                      : 'n8n Self-Host + Gemini 2.0 + Supabase PG · Mô phỏng tương tác'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 ${
                  isN8nAts
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                <GitBranch className="w-3.5 h-3.5 text-emerald-400" />
                <span>IF/ELSE Đa tầng (18 Nodes)</span>
              </span>
              <span className="px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-bold bg-purple-50 text-purple-700 border border-purple-200">
                5 Demo Cases
              </span>
            </div>
          </div>
        </div>

        {/* Active Screen-in-Screen Window */}
        {isExamTrust ? (
          <ScreenInScreenFrame
            title="ExamTrust · AI-Assisted Academic Assessment"
            addressUrl={currentAddressUrl}
            liveUrl="https://exam-trust.vercel.app/"
            techStatusText="NestJS · Redis BullMQ · Multi-LLM (Gemini/DeepSeek/Ollama) · LLM-as-a-Judge"
            accentColor="teal"
          >
            <ExamTrustScreenInScreen
              activeScreen={examTrustScreen}
              onChangeScreen={(screen) => onSelectProject('examtrust', screen)}
            />
          </ScreenInScreenFrame>
        ) : isN8nAts ? (
          <ScreenInScreenFrame
            title="NetViet HR · Interactive n8n AI Recruitment & Auto-Onboarding Simulator"
            addressUrl={currentAddressUrl}
            liveUrl="https://nexrall-hr-demo.netviet-hr-ios.workers.dev/#/apply"
            techStatusText="n8n Self-Host (Render + Supabase PG) · Gemini 2.0 Flash · Gmail OAuth2 · HMAC Callback"
            accentColor="orange"
          >
            <N8nWorkflowScreenInScreen />
          </ScreenInScreenFrame>
        ) : (
          <ScreenInScreenFrame
            title="NetViet HR Pro · Dashboard & Enterprise AI Copilot"
            addressUrl={currentAddressUrl}
            liveUrl="https://nexrall-hr-demo.netviet-hr-ios.workers.dev/"
            techStatusText="Cloudflare Workers + D1 ($0/mo) · Haversine GPS Radar · Hybrid RAG · Tool-Layer RBAC"
            accentColor="orange"
            credentials={[
              { role: 'Admin', user: 'admin@company.com', pass: 'Admin@123' },
              { role: 'Nhân viên', user: 'nhanvien', pass: 'Pass@123' },
            ]}
          >
            <NetVietScreenInScreen />
          </ScreenInScreenFrame>
        )}
      </div>
    </section>
  );
};
