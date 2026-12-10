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
  Target,
  UserCheck,
  Layers,
  AlertCircle,
  ExternalLink,
  Award,
} from 'lucide-react';
import { GithubIcon } from '../Icons';
import { useLanguage } from '../../contexts/LanguageContext';
import { ScreenInScreenFrame } from './ScreenInScreenFrame';
import { ExamTrustScreenInScreen } from './ExamTrustScreenInScreen';
import type { ExamTrustSubScreen } from './ExamTrustScreenInScreen';
import { NetVietScreenInScreen } from './NetVietScreenInScreen';
import { N8nWorkflowScreenInScreen } from './N8nWorkflowScreenInScreen';

export type ActiveDemoProject = 'examtrust' | 'netviet' | 'n8n-ats';

interface ProductCaseStudy {
  title: string;
  subtitle: string;
  liveUrl: string;
  githubUrl: string;
  context: { vi: string; en: string };
  goal: { vi: string; en: string };
  role: { vi: string; en: string };
  solution: { vi: string; en: string };
  metrics: { labelVi: string; labelEn: string; value: string }[];
}

const PRODUCT_CASE_STUDIES: Record<ActiveDemoProject, ProductCaseStudy> = {
  examtrust: {
    title: 'ExamTrust — AI-Assisted Academic Assessment Platform',
    subtitle: 'Khóa luận Tốt nghiệp TDTU (9.0+) · NestJS · Next.js · Redis BullMQ · Multi-LLM',
    liveUrl: 'https://exam-trust.vercel.app/',
    githubUrl: 'https://github.com/trungducnguyen4',
    context: {
      vi: 'Giảng viên đại học mất nhiều giờ soạn đề trắc nghiệm từ tài liệu dài (PDF/Word), dễ lặp câu hỏi hoặc sai độ khó Bloom; đồng thời việc chấm phân tích lỗi sai và chống gian lận thi trực tuyến còn rời rạc, thủ công.',
      en: 'University lecturers spend hours authoring MCQ exams from lengthy PDFs/Word docs with inconsistent Bloom difficulty, while post-exam error analysis and online proctoring remain fragmented and manual.',
    },
    goal: {
      vi: 'Xây dựng hệ thống khảo thí trực tuyến tích hợp AI sinh câu hỏi chuẩn thang Bloom, kiểm định chất lượng bằng LLM-as-a-Judge, chấm điểm thang 10 có trọng số và phân tích trực quan lỗ hổng kiến thức sinh viên.',
      en: 'Build an end-to-end online assessment platform with Bloom-aligned AI question generation, LLM-as-a-Judge quality verification, weighted 10-point grading, and actionable student mastery analytics.',
    },
    role: {
      vi: 'Full-stack & AI Lead Developer — thiết kế kiến trúc NestJS + Redis BullMQ hàng đợi bất đồng bộ, pipeline Multi-LLM (Gemini / DeepSeek / Ollama), cơ chế Anti-Cheat giám sát phiên thi và giao diện phân tích bài làm giảng viên.',
      en: 'Full-stack & AI Lead Developer — architected the NestJS + Redis BullMQ async job pipeline, Multi-LLM gateway (Gemini / DeepSeek / Ollama), exam anti-cheat telemetry, and lecturer analytics dashboard.',
    },
    solution: {
      vi: '1) Upload giáo trình PDF/DOCX → chia chunk ngữ cảnh → AI sinh câu hỏi kèm đáp án & giải thích, sau đó qua tầng LLM-as-a-Judge đối chiếu và đề xuất tinh chỉnh (AI Diff). 2) Phòng thi trực tuyến ghi nhận sự kiện rời tab/camera + chấm tự động & điều chỉnh điểm có Audit Log.',
      en: '1) Upload PDF/DOCX syllabus → semantic chunking → AI generates questions with rationales, validated by an LLM-as-a-Judge diff layer. 2) Live exam room tracks proctoring events with weighted auto-grading and full score-adjustment audit logs.',
    },
    metrics: [
      { labelVi: 'Giảm thời gian soạn đề', labelEn: 'Exam Authoring Time', value: '-75%' },
      { labelVi: 'LLM Fallback Providers', labelEn: 'LLM Fallback Providers', value: '3 Models' },
      { labelVi: 'Độ chính xác Judge Diff', labelEn: 'Judge Verification', value: '95%+' },
      { labelVi: 'Hàng đợi xử lý bất đồng bộ', labelEn: 'Async Queue Engine', value: 'BullMQ' },
    ],
  },
  netviet: {
    title: 'NetViet HR Pro & Enterprise AI Copilot',
    subtitle: 'Production SME ERP · 40+ Nhân sự · Cloudflare Workers + D1 SQLite ($0/tháng)',
    liveUrl: 'https://nexrall-hr-demo.netviet-hr-ios.workers.dev/',
    githubUrl: 'https://github.com/trungducnguyen4/nexrall-hr-manager---marketing',
    context: {
      vi: 'Doanh nghiệp Marketing 40+ nhân sự quản lý chấm công, đơn nghỉ phép, tính lương 51 cột và giao việc trên nhiều file Excel rời rạc — gây sai lệch kỳ công, chậm phê duyệt và khó kiểm soát quyền xem dữ liệu lương nhạy cảm.',
      en: 'A 40+ person marketing agency managed attendance, leave requests, 51-column payroll, and tasks across fragmented spreadsheets—causing payroll discrepancies, slow approvals, and sensitive salary exposure risks.',
    },
    goal: {
      vi: 'Xây dựng hệ thống HR & Vận hành nội bộ (PWA Mobile + Desktop) vận hành thực tế với chi phí hạ tầng $0/tháng, tích hợp AI Copilot gọi trực tiếp 24 công cụ nghiệp vụ kèm phân quyền chặt 5 cấp vai trò (Zero-Trust RBAC).',
      en: 'Deliver a production PWA HR & Operations platform at $0/month infrastructure cost, featuring an Enterprise AI Copilot with 24 native function-calling tools guarded by 5-tier Zero-Trust RBAC.',
    },
    role: {
      vi: 'End-to-End Full-stack & AI Engineer — thiết kế kiến trúc Cloudflare Workers + D1 SQLite (85+ bảng) + Durable Objects Realtime, chấm công GPS Haversine, công thức lương Single Source of Truth, Enterprise Audit Log và Multi-Provider AI Gateway.',
      en: 'End-to-End Full-stack & AI Engineer — built the Cloudflare Workers + D1 SQLite (85+ tables) + Durable Objects realtime backend, Haversine GPS geofencing, Single-Source-of-Truth payroll engine, Audit Logs, and Multi-Provider AI Gateway.',
    },
    solution: {
      vi: '1) Backend Serverless trên Cloudflare Workers + D1 với Circuit Breaker 30s cho AI Gateway (Gemini / OpenAI / Workers AI) và SSE Streaming. 2) Chấm công GPS radar bán kính văn phòng, phê duyệt đơn từ/tăng ca đa bằng chứng, phát hành phiếu lương và trợ lý AI thực thi 24 tools theo đúng quyền DB của từng vai trò.',
      en: '1) Serverless Cloudflare Workers + D1 backend with a 30s Circuit Breaker AI Gateway (Gemini / OpenAI / Workers AI) and SSE streaming. 2) Haversine GPS check-in radar, multi-proof WFH/OT approvals, automated payslips, and a 24-tool RBAC-enforced AI Copilot.',
    },
    metrics: [
      { labelVi: 'Nhân sự vận hành thực tế', labelEn: 'Active Production Users', value: '40+ users' },
      { labelVi: 'Native AI Function Tools', labelEn: 'Native AI Tools', value: '24 tools' },
      { labelVi: 'Chi phí hạ tầng Serverless', labelEn: 'Cloud Infra Cost', value: '$0/tháng' },
      { labelVi: 'Kiểm thử RBAC & Logic', labelEn: 'Automated Test Suites', value: '100% PASS' },
    ],
  },
  'n8n-ats': {
    title: 'NetViet HR — AI Recruitment & n8n Automation',
    subtitle: 'Zero-Touch ATS · n8n Self-Host (Render + Supabase PG) · Gemini 2.0 Flash · Gmail OAuth2',
    liveUrl: 'https://nexrall-hr-demo.netviet-hr-ios.workers.dev/#/apply',
    githubUrl: 'https://github.com/trungducnguyen4/nexrall-hr-manager---marketing',
    context: {
      vi: 'Phòng HCNS nhận CV rải rác từ Gmail, TopCV và form tuyển dụng: mất 15–20 phút/hồ sơ để đọc CV, dễ bỏ sót ứng viên xuất sắc, có rủi ro click nhầm gửi email từ chối/Offer hoặc để lọt ghi chú nội bộ ra ngoài, và phải tạo tài khoản onboarding thủ công.',
      en: 'HR received CVs across Gmail, TopCV, and web forms—spending 15–20 minutes per resume, risking missed top candidates, accidental rejection/offer emails, internal note leaks, and repetitive manual onboarding account creation.',
    },
    goal: {
      vi: 'Tự động hóa khép kín 24/7 toàn bộ vòng đời tuyển dụng (Nộp CV → AI sàng lọc đa tầng → Mời PV / Đính kèm Offer Letter → Tự tạo tài khoản nhân viên khi đồng ý Offer) với chi phí $0/tháng và cơ chế chống sai sót ở tầng UI/API.',
      en: 'Automate the complete 24/7 recruitment lifecycle (CV intake → multi-tier AI triage → Interview/Offer Letter attachment → Zero-Touch employee onboarding) at $0/month with strict anti-misclick UI/API safeguards.',
    },
    role: {
      vi: 'AI Automation Architect & Full-stack Engineer — tách rạch ròi App (quản lý state, mẫu email, Split-Screen Drawer 85%, RBAC) và n8n (vận chuyển, AI bóc tách, SLA timers); tự deploy n8n Docker trên Render 512MB RAM + Supabase PostgreSQL + Cloudflare Cron Keep-Alive 10 phút.',
      en: 'AI Automation Architect & Full-stack Engineer — separated App ownership (state, templates, 85% Split-Screen Drawer, RBAC) from n8n orchestration (transport, AI parsing, SLA timers); deployed Dockerized n8n on Render 512MB + Supabase PostgreSQL + 10-min Cloudflare Cron Keep-Alive.',
    },
    solution: {
      vi: '1) Cổng ứng tuyển công khai (#/apply) bắt buộc tải CV + Split-Screen Detail Drawer 85% (58% xem PDF CV/Portfolio, 42% Đánh giá Leader, cảnh báo trùng SĐT/Email & Popup xem trước HTML chống gửi nhầm). 2) 3 workflow n8n Active song song: Smart AI ATS Triage (18 node IF/Switch/Wait SLA 48h), V2 Outbound Router (đính kèm Offer Letter + Delay từ chối 12h + Callback trạng thái), và Auto-Onboard Offer Accepted.',
      en: '1) Public Apply Portal (#/apply) with mandatory CV upload + 85% Split-Screen Detail Drawer (58% inline PDF/Portfolio, 42% Leader Evaluation, duplicate alert & Anti-Misclick HTML email preview popup). 2) 3 live n8n workflows: Smart AI ATS Triage (18-node IF/Switch/48h SLA), V2 Outbound Router (Offer Letter attachment + 12h rejection delay + status callback), and Auto-Onboard Offer Accepted.',
    },
    metrics: [
      { labelVi: 'Giảm thời gian sàng lọc CV', labelEn: 'CV Screening Reduced', value: '-80%' },
      { labelVi: 'Phản hồi ứng viên tự động', labelEn: 'Auto Response Time', value: '< 60s' },
      { labelVi: 'Chi phí vận hành 24/7', labelEn: '24/7 Infra Cost', value: '$0/tháng' },
      { labelVi: 'Workflow n8n đang chạy', labelEn: 'Live n8n Workflows', value: '3 Active' },
    ],
  },
};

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

        {/* Global Case Study Structured Sheet for Active Product */}
        {(() => {
          const cs = PRODUCT_CASE_STUDIES[activeProject];
          const isEn = language === 'en';
          return (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Header + Metrics Bar */}
              <div className="p-5 sm:p-6 border-b border-slate-200 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 text-white">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-300 border border-red-400/30 text-[11px] font-bold mb-2">
                      <Award className="w-3.5 h-3.5" />
                      <span>{isEn ? 'Global Case Study Format' : 'Hồ sơ Dự án chuẩn Global'}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black tracking-tight">{cs.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">{cs.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <a
                      href={cs.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EE4D2D] hover:bg-[#d94326] text-white text-xs font-bold shadow-md transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                    <a
                      href={cs.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>

                {/* 6. Kết quả / Số liệu đo lường (Impact & Metrics) */}
                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {cs.metrics.map((m, idx) => (
                    <div key={idx} className="px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15">
                      <div className="text-lg sm:text-xl font-black text-[#FF8A65] tabular-nums">{m.value}</div>
                      <div className="text-[11px] text-slate-200 font-medium mt-0.5">{isEn ? m.labelEn : m.labelVi}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4 Core Case Study Pillars Grid */}
              <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50/60">
                <div className="p-4 rounded-xl bg-white border border-slate-200/90">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-1.5">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{isEn ? '1. Context & Problem' : '1. Bối cảnh & Bài toán'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{isEn ? cs.context.en : cs.context.vi}</p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200/90">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-1.5">
                    <Target className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{isEn ? '2. Objective & Goal' : '2. Mục tiêu'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{isEn ? cs.goal.en : cs.goal.vi}</p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200/90">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-1.5">
                    <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{isEn ? '3. Role & Contribution' : '3. Vai trò & Đóng góp'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{isEn ? cs.role.en : cs.role.vi}</p>
                </div>

                <div className="p-4 rounded-xl bg-orange-50/50 border border-orange-200/90">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-1.5">
                    <Layers className="w-4 h-4 text-[#EE4D2D] shrink-0" />
                    <span>{isEn ? '4. Process & Architecture' : '4. Quy trình & Giải pháp'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{isEn ? cs.solution.en : cs.solution.vi}</p>
                </div>
              </div>
            </div>
          );
        })()}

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
