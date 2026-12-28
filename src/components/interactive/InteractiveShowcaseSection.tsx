import React from 'react';
import {
  GraduationCap,
  Building2,
  Workflow,
  Target,
  UserCheck,
  Layers,
  AlertCircle,
  ExternalLink,
  Award,
  ArrowRight,
  ZoomIn,
  Image as ImageIcon,
  GitBranch,
  FolderKanban,
  KeyRound,
  Briefcase,
  Calendar,
  MapPin,
  Play,
} from 'lucide-react';
import { Card, Chip, Separator, buttonVariants } from '@heroui/react';
import type { TimelineItem } from '../../types/portfolio';
import { GithubIcon } from '../Icons';
import { RichText } from '../RichText';
import { useLanguage } from '../../contexts/LanguageContext';
import type { ExamTrustSubScreen } from './ExamTrustScreenInScreen';
import { N8nWorkflowScreenInScreen } from './N8nWorkflowScreenInScreen';
import { NetVietLiveChatbot } from './NetVietLiveChatbot';
import { ExamTrustAiServiceVisualizer } from './ExamTrustAiServiceVisualizer';
import { AnimatedCounter, SpotlightCard } from '../ui/MotionPrimitives';
import { RadialScoreGauge, ImpactComparisonBars, MiniSparkline } from '../ui/DynamicCharts';
import { computeJobDuration, formatDurationLabel } from '../../utils/experienceDuration';

export type ActiveDemoProject = 'examtrust' | 'netviet' | 'n8n-ats';

interface FlowStep {
  step: string;
  titleVi: string;
  titleEn: string;
  detailVi: string;
  detailEn: string;
}

interface ProjectScreenshot {
  url: string;
  captionVi: string;
  captionEn: string;
}

interface ProductCaseStudy {
  id: ActiveDemoProject;
  anchorId: string;
  number: string;
  accent: 'teal' | 'orange' | 'purple';
  title: string;
  subtitle: string;
  liveUrl: string;
  liveLabelVi: string;
  liveLabelEn: string;
  githubUrl: string;
  demoCredentials?: string;
  context: { vi: string; en: string };
  goal: { vi: string; en: string };
  role: { vi: string; en: string };
  solution: { vi: string; en: string };
  diagramTitle: { vi: string; en: string };
  flowSteps: FlowStep[];
  screenshots: ProjectScreenshot[];
  metrics: { labelVi: string; labelEn: string; value: string }[];
  techTags: string[];
}

const PRODUCT_CASE_STUDIES: ProductCaseStudy[] = [
  {
    id: 'examtrust',
    anchorId: 'project-examtrust',
    number: '01',
    accent: 'teal',
    title: 'ExamTrust — AI-Assisted Academic Assessment Platform',
    subtitle: 'Khóa luận Tốt nghiệp TDTU (GPA 8.34 · Giỏi) · NestJS · Next.js · Redis BullMQ · Multi-LLM',
    liveUrl: 'https://exam-trust.vercel.app/',
    liveLabelVi: 'Mở Live Demo ExamTrust',
    liveLabelEn: 'Open ExamTrust Demo',
    githubUrl: 'https://github.com/trungducnguyen4/ExamTrust',
    context: {
      vi: 'Giảng viên đại học mất nhiều giờ soạn đề trắc nghiệm từ tài liệu dài (PDF/Word), dễ lặp câu hỏi hoặc sai độ khó thang Bloom; đồng thời việc chấm phân tích lỗi sai sau kỳ thi và giám sát chống gian lận trực tuyến còn rời rạc, thủ công.',
      en: 'University lecturers spend hours authoring MCQ exams from lengthy PDFs/Word docs with inconsistent Bloom difficulty, while post-exam error analysis and online proctoring remain fragmented and manual.',
    },
    goal: {
      vi: 'Xây dựng hệ thống khảo thí trực tuyến tích hợp AI sinh câu hỏi chuẩn thang Bloom từ tài liệu giảng dạy, kiểm định chất lượng bằng LLM-as-a-Judge, chống trùng lặp bằng Vector Embeddings và phân tích trực quan lỗ hổng kiến thức sinh viên.',
      en: 'Build an end-to-end online assessment platform with Bloom-aligned AI question generation, LLM-as-a-Judge verification, vector deduplication, and actionable student mastery analytics.',
    },
    role: {
      vi: 'Lead Full-stack & AI Systems Developer — trực tiếp thiết kế kiến trúc phân tách Web API (NestJS) và AI Worker độc lập (Redis + BullMQ), Multi-LLM Gateway (Gemini / DeepSeek / Ollama), cơ chế Immutable Exam Snapshot và giao diện phân tích bài làm giảng viên.',
      en: 'Lead Full-stack & AI Systems Developer — architected the decoupled NestJS API and Redis BullMQ AI Worker pipeline, Multi-LLM gateway (Gemini / DeepSeek / Ollama), Immutable Exam Snapshots, and lecturer analytics dashboard.',
    },
    solution: {
      vi: '1) Upload giáo trình → chia chunk ngữ cảnh → AI Worker sinh 7+ dạng câu hỏi kèm giải thích, chạy JSON Repair & lọc trùng Cosine Similarity, sau đó qua tầng LLM-as-a-Judge chấm điểm & đề xuất chỉnh sửa (AI Diff) trước khi giảng viên duyệt. 2) Phòng thi khóa cứng đề bằng Snapshot bất biến, thu thập 10 tín hiệu giám sát liêm chính và phân tích chủ đề yếu.',
      en: '1) Upload syllabus → semantic chunking → AI Worker generates 7+ question types with JSON Repair, cosine deduplication, and LLM-as-a-Judge diff proposals awaiting lecturer approval. 2) Live exams freeze Immutable Snapshots, log 10 integrity telemetry signals, and visualize weak-topic analytics.',
    },
    diagramTitle: {
      vi: 'Sơ đồ kiến trúc & Luồng xử lý AI bất đồng bộ (ExamTrust)',
      en: 'System Architecture & Async AI Pipeline Diagram (ExamTrust)',
    },
    flowSteps: [
      {
        step: '01',
        titleVi: 'Tài liệu Giáo trình',
        titleEn: 'Course Material',
        detailVi: 'Upload DOCX / TXT / MD & trích xuất ngữ cảnh',
        detailEn: 'Upload DOCX / TXT / MD & extract context',
      },
      {
        step: '02',
        titleVi: 'NestJS + Redis BullMQ',
        titleEn: 'NestJS + Redis BullMQ',
        detailVi: 'Tách tác vụ AI sang hàng đợi Worker không nghẽn HTTP',
        detailEn: 'Offload AI jobs to async worker queue (non-blocking)',
      },
      {
        step: '03',
        titleVi: 'Multi-LLM & JSON Repair',
        titleEn: 'Multi-LLM & JSON Repair',
        detailVi: 'Gemini / DeepSeek / Ollama + tự sửa lỗi cấu trúc JSON',
        detailEn: 'Gemini / DeepSeek / Ollama + self-healing JSON repair',
      },
      {
        step: '04',
        titleVi: 'Dedup & LLM-as-a-Judge',
        titleEn: 'Dedup & LLM-as-a-Judge',
        detailVi: 'Lọc trùng Vector Cosine + chấm chất lượng & AI Diff',
        detailEn: 'Vector cosine deduplication + Judge quality scoring',
      },
      {
        step: '05',
        titleVi: 'Giảng viên duyệt & Thi',
        titleEn: 'Lecturer Gate & Exam',
        detailVi: 'Immutable Snapshot + 10 tín hiệu Anti-Cheat + Phân tích',
        detailEn: 'Immutable Snapshot + 10 integrity signals + Analytics',
      },
    ],
    screenshots: [
      {
        url: '/images/examtrust-dashboard.png',
        captionVi: 'Tổng quan Giảng viên, Trợ lý AI & Ngân hàng câu hỏi theo học phần',
        captionEn: 'Lecturer Overview, AI Assistant & Course Question Banks',
      },
      {
        url: '/images/examtrust-question-bank.png',
        captionVi: 'Ngân hàng câu hỏi đa dạng (513+ câu, lọc trùng & phân độ khó)',
        captionEn: 'Multi-type Question Bank (513+ items, deduplication & difficulty)',
      },
      {
        url: '/images/examtrust-integrity-monitor.png',
        captionVi: 'Giám sát liêm chính phòng thi & Phân tích tín hiệu rủi ro',
        captionEn: 'Exam Integrity Monitor & Risk Signal Analytics',
      },
    ],
    metrics: [
      { labelVi: 'Giảm thời gian soạn đề', labelEn: 'Exam Authoring Time', value: '-75%' },
      { labelVi: 'LLM Fallback Providers', labelEn: 'LLM Fallback Providers', value: '3 Models' },
      { labelVi: 'Độ chính xác Judge Diff', labelEn: 'Judge Verification', value: '95%+' },
      { labelVi: 'Pull Requests minh chứng', labelEn: 'Verified GitHub PRs', value: '28 PRs' },
    ],
    techTags: ['NestJS', 'Next.js', 'Redis & BullMQ', 'MySQL + Prisma', 'Gemini / DeepSeek / Ollama', 'Vector Cosine', 'LLM-as-a-Judge'],
  },
  {
    id: 'netviet',
    anchorId: 'project-netviet',
    number: '02',
    accent: 'orange',
    title: 'NetViet — ERP, Enterprise AI Copilot & n8n Automation',
    subtitle: 'ERP & AI Systems Developer (07/2026 – 11/2026 · On-site) · 40+ Nhân sự · Cloudflare Workers + D1 + Workers AI + n8n ($0/tháng)',
    liveUrl: 'https://nexrall-hr-demo.netviettv-hr-manager.workers.dev/',
    liveLabelVi: 'Mở Live Demo NetViet HR',
    liveLabelEn: 'Open NetViet HR Demo',
    githubUrl: 'https://github.com/trungducnguyen4/nexrall-hr-manager---marketing',
    demoCredentials: 'Admin: admin / 123456 · Nhân viên (Chatbot): nhanvien / 123456',
    context: {
      vi: 'Công ty Marketing **40+ nhân sự (7 phòng ban)** quản lý chấm công, lương 51 cột, tuyển dụng và duyệt đơn trên Excel/Gmail rời rạc — dễ sai lệch, sót ứng viên trùng lặp, quên duyệt đơn quá hạn và tốn ~**8.4 triệu/năm** thuê VPS/IP tĩnh.',
      en: 'A **40+ person marketing agency (7 departments)** managed attendance, 51-col payroll, hiring, and approvals via scattered Excel/Gmail—risking errors, duplicate applicants, missed SLAs, and ~**8.4M VND/yr** in VPS/static-IP costs.',
    },
    goal: {
      vi: 'Số hóa trọn vẹn **12 phân hệ HR** + tự động hóa khép kín **Tuyển dụng ATS & Phê duyệt SLA 24/7** với chi phí hạ tầng **$0/tháng**, đảm bảo bảo mật phân quyền lương chặt chẽ ở tầng mã nguồn.',
      en: 'Digitize **12 HR modules** and automate **24/7 ATS hiring & approval SLAs** at **$0/month** cloud cost with strict code-level salary RBAC.',
    },
    role: {
      vi: '**ERP & AI Systems Developer** — khảo sát trực tiếp BGĐ & HCNS; thiết kế & triển khai trọn gói **Cloudflare Workers + D1 SQLite (85+ bảng) + R2**, **Multi-Provider AI Gateway** và **n8n Self-Host** trên Render + Supabase PG.',
      en: '**ERP & AI Systems Developer** — led discovery with directors & HR; architected **Cloudflare Workers + D1 SQLite (85+ tables) + R2**, **Multi-Provider AI Gateway**, and **self-hosted n8n** on Render + Supabase PG.',
    },
    solution: {
      vi: '**1) ERP & AI Copilot (Refactored):** Radar GPS 150m, **24 Native Tools**, **Hybrid Guardrails** (deterministic pre-LLM block, 24/24 unit & 28/28 monkey tests), **RAG Control UI**, **AI Chat History Tracker** & **Role Permission Matrix (#/permissions)**. **2) n8n v2 Automation:** Chuyển node AI sang **Cloudflare Workers AI (`@cf/meta/llama-3.1-8b-instruct` + `AI.toMarkdown`)**, **batch-safe dedup/status**, **offer-declined callback**, **48h pending-offers SLA**, **n8n Wait 24h/48h** & Auto Attendance Sync.',
      en: '**1) ERP & AI Copilot (Refactored):** 150m GPS Radar, **24 Native Tools**, **Hybrid Guardrails** (pre-LLM scope block, 24/24 unit & 28/28 monkey tests), **RAG Control UI**, **AI Chat History Tracker** & **Role Permission Matrix (#/permissions)**. **2) n8n v2 Automation:** Migrated AI node to **Cloudflare Workers AI (`@cf/meta/llama-3.1-8b-instruct` + `AI.toMarkdown`)**, **batch-safe dedup/status**, **offer-declined callback**, **48h pending-offers SLA**, **n8n Wait 24h/48h** & Auto Attendance Sync.',
    },
    diagramTitle: {
      vi: 'Sơ đồ Luồng Tự động hóa Tuyển dụng & Phê duyệt SLA v2 (n8n + Cloudflare Workers AI)',
      en: 'AI Recruitment & Approval SLA Automation Pipeline v2 (n8n + Cloudflare Workers AI)',
    },
    flowSteps: [
      {
        step: '01',
        titleVi: 'Gmail / TopCV / #/apply',
        titleEn: 'Gmail / TopCV / #/apply',
        detailVi: 'Tiếp nhận CV PDF tự động & Transitive Duplicate Clustering',
        detailEn: 'Ingest PDF resumes & run Transitive Duplicate Clustering',
      },
      {
        step: '02',
        titleVi: 'Gemini 2.0 & Shortlist',
        titleEn: 'Gemini 2.0 & Shortlist',
        detailVi: 'Chấm Fit Score, lọc quy tắc cứng & kiểm trần lương',
        detailEn: 'Score AI Fit, enforce hard rules & verify salary budget',
      },
      {
        step: '03',
        titleVi: 'Switch & n8n Wait 24h',
        titleEn: 'Switch & n8n Wait 24h',
        detailVi: '≥80 Fast-Track · Vượt lương → BGĐ · ≤40 Wait 24h & Hard-Delete',
        detailEn: '≥80 Fast-Track · Over-budget → Exec · ≤40 Wait 24h Hard-Delete',
      },
      {
        step: '04',
        titleVi: 'Approval SLA 24h/48h',
        titleEn: 'Approval SLA 24h/48h',
        detailVi: 'Đơn Nghỉ/OT/WFH: 24h nhắc duyệt → 48h leo thang HCNS/BGĐ',
        detailEn: 'Leave/OT/WFH: 24h remind → 48h auto-escalate to HR/Exec',
      },
      {
        step: '05',
        titleVi: 'Auto-Sync & Onboard',
        titleEn: 'Auto-Sync & Onboard',
        detailVi: 'Duyệt phép → Đồng bộ bảng công · Đồng ý Offer → Tạo mã NV',
        detailEn: 'Leave approved → Sync attendance · Offer accepted → Provision user',
      },
    ],
    screenshots: [
      {
        url: '/images/netviet-hr-dashboard.png',
        captionVi: 'Tổng quan Vận hành NetViet HR Pro & Radar Check-in GPS (HCM & Hà Nội)',
        captionEn: 'NetViet HR Pro Dashboard & Multi-Office GPS Check-in Radar',
      },
      {
        url: '/images/netviet-ai-copilot-chat.png',
        captionVi: 'HR AI Chatbot (Copilot): Hybrid RAG, 24 Tools, Hybrid Guardrails & AI Chat History',
        captionEn: 'HR AI Chatbot (Copilot): Hybrid RAG, 24 Tools, Hybrid Guardrails & Chat History',
      },
      {
        url: '/images/netviet-recruitment-duplicate-cluster.png',
        captionVi: 'Tuyển dụng ATS: Gom cụm trùng SĐT/Email & Approval Auto-Escalation 24h/48h',
        captionEn: 'ATS Hiring: Duplicate Applicant Clustering & 24h/48h Approval Escalation',
      },
    ],
    metrics: [
      { labelVi: 'Nhân sự vận hành thực tế', labelEn: 'Active Production Users', value: '40+ users' },
      { labelVi: 'Chi phí hạ tầng 24/7', labelEn: '24/7 Cloud Infra Cost', value: '$0/tháng' },
      { labelVi: 'Giảm thời gian lọc CV', labelEn: 'CV Screening Reduced', value: '-80%' },
      { labelVi: 'Tiết kiệm chi phí cố định', labelEn: 'Annual Infra Savings', value: '8.4tr/năm' },
    ],
    techTags: ['Cloudflare Workers', 'D1 SQLite', 'Hybrid RAG', 'Tool-Layer RBAC', 'n8n Self-Host', 'Gemini 2.0 Flash', 'Gmail OAuth2'],
  },
];

interface InteractiveShowcaseSectionProps {
  activeProject?: ActiveDemoProject;
  examTrustScreen?: ExamTrustSubScreen;
  onSelectProject?: (project: ActiveDemoProject, subScreen?: ExamTrustSubScreen) => void;
  onOpenMediaModal?: (media: { type: 'video' | 'image'; url: string; title: string }) => void;
  experiences?: TimelineItem[];
}

export const InteractiveShowcaseSection: React.FC<InteractiveShowcaseSectionProps> = ({
  onOpenMediaModal,
  experiences = [],
}) => {
  const { language } = useLanguage();
  const visibleExperiences = experiences.filter((item) => item.id !== 'vco' && item.id !== 'netviet');
  const topExperiences = visibleExperiences.filter((item) => item.id === 'lean-solutions');
  const laterExperiences = visibleExperiences.filter((item) => item.id !== 'lean-solutions');

  const renderExperienceCard = (exp: TimelineItem, numLabel: string) => {
    const liveDuration = computeJobDuration(exp);
    const durationText = formatDurationLabel(liveDuration.months, liveDuration.isOngoing, language);
    return (
      <Card
        key={exp.id}
        id={`exp-${exp.id}`}
        className="scroll-mt-16 heroui-surface rounded-3xl overflow-hidden"
      >
        <Card.Content className="p-6 sm:p-8 space-y-6">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-zinc-100">
            <div className="flex items-start gap-4 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#7c9eb2] to-[#b8a9c9] text-white flex items-center justify-center shrink-0 shadow-xs overflow-hidden">
                {exp.logo ? (
                  <img
                    src={exp.logo}
                    alt={exp.company}
                    className="w-full h-full object-contain bg-white p-1"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <Briefcase className="w-5 h-5" />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <Chip
                    variant="soft"
                    size="sm"
                    className="h-5 px-2 text-[10.5px] font-bold border font-mono bg-[#edf3f7] text-[#456072] border-[#c3d6e3]"
                  >
                    {language === 'en' ? `EXPERIENCE ${numLabel}` : `KINH NGHIỆM ${numLabel}`}
                  </Chip>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5b7f95]">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period} · {durationText}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500">
                    <MapPin className="w-3.5 h-3.5" />
                    {exp.location}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-[-0.02em]">
                  {exp.role} — {exp.company}
                </h3>
                <p className="text-xs font-semibold text-zinc-500 mt-0.5">{exp.workType}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {exp.media?.videoUrl && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenMediaModal?.({
                      type: 'video',
                      url: exp.media!.videoUrl!,
                      title: exp.media!.videoTitle || `${exp.company} - ${exp.role}`,
                    })
                  }
                  className={buttonVariants({
                    variant: 'primary',
                    size: 'sm',
                    className: 'rounded-xl h-9 px-4 text-xs font-bold shadow-xs neu-btn-primary text-white',
                  })}
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Video</span>
                </button>
              )}
              {exp.media?.projectUrl && (
                <a
                  href={exp.media.projectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonVariants({
                    variant: 'primary',
                    size: 'sm',
                    className: 'rounded-xl h-9 px-4 text-xs font-bold shadow-xs neu-btn-primary text-white',
                  })}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Website</span>
                </a>
              )}
              {exp.media?.repoUrl && (
                <a
                  href={exp.media.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonVariants({
                    variant: 'secondary',
                    size: 'sm',
                    className:
                      'rounded-xl h-9 px-3.5 text-xs font-semibold bg-zinc-100 hover:bg-zinc-200/80 text-zinc-800 border border-zinc-200/80',
                  })}
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>

          {/* Description & Responsibilities in unified neu-inset grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="neu-inset p-4 space-y-1.5">
              <div className="text-xs font-bold text-[#2d3748] uppercase tracking-wider flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-[#7c9eb2] shrink-0" />
                {language === 'en' ? 'Role Overview' : 'Tổng quan vai trò'}
              </div>
              <p className="text-xs sm:text-sm text-[#4a5568] leading-relaxed">
                <RichText text={exp.description} />
              </p>
            </div>

            <div className="neu-inset p-4 space-y-1.5">
              <div className="text-xs font-bold text-[#2d3748] uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#7c9eb2] shrink-0" />
                {language === 'en' ? 'Key Contributions' : 'Đóng góp chính'}
              </div>
              <ul className="space-y-1.5">
                {exp.responsibilities.map((resp, rIdx) => (
                  <li key={rIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#4a5568]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7c9eb2] mt-2 shrink-0" />
                    <span className="leading-relaxed">
                      <RichText text={resp} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Experience Images (Clickable Zoom Gallery) */}
          {exp.media?.images && exp.media.images.length > 0 && (
            <div className="space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-[#7c9eb2]" />
                {language === 'en'
                  ? 'Real Photos (Click to Enlarge)'
                  : 'Hình ảnh thực tế (Bấm để phóng to)'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {exp.media.images.map((img, imgIdx) => (
                  <button
                    key={imgIdx}
                    type="button"
                    onClick={() =>
                      onOpenMediaModal?.({
                        type: 'image',
                        url: img.url,
                        title: `${exp.company} — ${img.caption}`,
                      })
                    }
                    className="group text-left rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 hover:border-[#7c9eb2] hover:shadow-md transition-all cursor-pointer flex flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                      <img
                        src={img.url}
                        alt={img.caption}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-slate-950/15 group-hover:bg-slate-950/40 transition-colors flex items-center justify-center">
                        <span className="p-2 rounded-full bg-white/95 text-[#5b7f95] shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                          <ZoomIn className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                    <div className="p-3 bg-white flex-1 border-t border-slate-100">
                      <p className="text-xs font-semibold text-slate-700 leading-snug group-hover:text-[#5b7f95] transition-colors">
                        {img.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </Card.Content>
      </Card>
    );
  };

  const getAccentStyles = (accent: ProductCaseStudy['accent']) => {
    if (accent === 'teal') {
      return {
        borderTop: '',
        badgeBg: 'bg-[#edf3f7] text-[#456072] border-[#c3d6e3]',
        iconBox: 'bg-gradient-to-br from-[#7c9eb2] to-[#8fafc4] text-white',
        stepBadge: 'bg-[#7c9eb2] text-white',
        btnPrimary: 'neu-btn-primary text-white',
        metricText: 'text-[#55768b]',
      };
    }
    if (accent === 'orange') {
      return {
        borderTop: '',
        badgeBg: 'bg-[#edf3f7] text-[#456072] border-[#c3d6e3]',
        iconBox: 'bg-gradient-to-br from-[#7c9eb2] to-[#b8a9c9] text-white',
        stepBadge: 'bg-[#7c9eb2] text-white',
        btnPrimary: 'neu-btn-primary text-white',
        metricText: 'text-[#55768b]',
      };
    }
    return {
      borderTop: '',
      badgeBg: 'bg-[#f2eff7] text-[#5e4f78] border-[#d8cfe6]',
      iconBox: 'bg-gradient-to-br from-[#9f8fb8] to-[#b8a9c9] text-white',
      stepBadge: 'bg-[#8b7ba8] text-white',
      btnPrimary: 'neu-btn-primary text-white',
      metricText: 'text-[#6c5c8a]',
    };
  };

  const getProjectIcon = (id: ActiveDemoProject) => {
    if (id === 'examtrust') return GraduationCap;
    if (id === 'netviet') return Building2;
    return Workflow;
  };

  return (
    <section
      id="live-demo"
      className="scroll-mt-16 py-16 sm:py-20 relative bg-[#e8eef4]"
    >
      <div className="w-[92%] max-w-[1600px] mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="mb-3">
              <div className="neu-badge inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-bold text-[#5b7f95]">
                <FolderKanban className="w-3.5 h-3.5 text-[#7c9eb2]" />
                {language === 'en' ? 'Projects & Work Experience' : 'Dự án & Kinh nghiệm làm việc'}
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2d3748] tracking-tight">
              {language === 'en' ? 'Projects & Experience' : 'Dự án & Kinh nghiệm làm việc'}
            </h2>
            <p className="mt-2.5 text-[#718096] text-sm sm:text-base leading-relaxed font-medium">
              {language === 'en'
                ? 'Flagship product case studies and hands-on work experience presented in one unified format: Context, Role, Process/Solution, Diagrams, Demos & Impact.'
                : 'Toàn bộ dự án tiêu biểu và kinh nghiệm làm việc thực chiến được gộp chung theo cấu trúc Case Study thống nhất: Bối cảnh, Vai trò, Giải pháp, Sơ đồ, Demo và Kết quả.'}
            </p>
          </div>

          {/* Quick Jump Pills: Most recent first (Lean Solutions -> Projects -> Earlier Exp) */}
          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
            {topExperiences.map((exp, idx) => (
              <a
                key={exp.id}
                href={`#exp-${exp.id}`}
                className="neu-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold"
              >
                <span className="font-mono text-[10px] text-[#7c9eb2] font-bold">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{exp.company}</span>
              </a>
            ))}
            {PRODUCT_CASE_STUDIES.map((p, idx) => (
              <a
                key={p.id}
                href={`#${p.anchorId}`}
                className="neu-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold"
              >
                <span className="font-mono text-[10px] text-[#7c9eb2] font-bold">
                  {String(topExperiences.length + idx + 1).padStart(2, '0')}
                </span>
                <span>
                  {p.id === 'examtrust'
                    ? 'ExamTrust'
                    : p.id === 'netviet'
                      ? 'NetViet (ERP · AI · n8n)'
                      : 'AI Recruitment & n8n'}
                </span>
              </a>
            ))}
            {laterExperiences.map((exp, idx) => (
              <a
                key={exp.id}
                href={`#exp-${exp.id}`}
                className="neu-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold"
              >
                <span className="font-mono text-[10px] text-[#8b7ba8] font-bold">
                  {String(topExperiences.length + PRODUCT_CASE_STUDIES.length + idx + 1).padStart(2, '0')}
                </span>
                <span>{exp.company}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Stacked Cards ordered newest -> oldest */}
        <div className="space-y-8">
          {topExperiences.map((exp, idx) =>
            renderExperienceCard(exp, String(idx + 1).padStart(2, '0'))
          )}
          {PRODUCT_CASE_STUDIES.map((project, projectIdx) => {
            const displayNum = String(topExperiences.length + projectIdx + 1).padStart(2, '0');
            const styles = getAccentStyles(project.accent);
            const Icon = getProjectIcon(project.id);

            return (
              <Card
                key={project.id}
                id={project.anchorId}
                className="scroll-mt-16 heroui-surface rounded-3xl overflow-hidden"
              >
                <Card.Content className="p-6 sm:p-8 space-y-6">
                  {/* 1. Project Header + Demo & GitHub Links */}
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-zinc-100">
                    <div className="flex items-start gap-4 min-w-0">
                      <div
                        className={`w-11 h-11 rounded-2xl ${styles.iconBox} flex items-center justify-center shrink-0 shadow-xs`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <Chip
                            variant="soft"
                            size="sm"
                            className={`h-5 px-2 text-[10.5px] font-bold border font-mono ${styles.badgeBg}`}
                          >
                            {language === 'en' ? `PROJECT ${displayNum}` : `DỰ ÁN ${displayNum}`}
                          </Chip>
                          <span className="text-xs font-medium text-zinc-500">
                            {project.subtitle}
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-[-0.02em]">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={buttonVariants({
                          variant: 'primary',
                          size: 'sm',
                          className: `rounded-xl h-9 px-4 text-xs font-bold shadow-xs ${styles.btnPrimary}`,
                        })}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{language === 'en' ? project.liveLabelEn : project.liveLabelVi}</span>
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={buttonVariants({
                          variant: 'secondary',
                          size: 'sm',
                          className:
                            'rounded-xl h-9 px-3.5 text-xs font-semibold bg-zinc-100 hover:bg-zinc-200/80 text-zinc-800 border border-zinc-200/80',
                        })}
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>

                  {/* Optional Demo Account Hint */}
                  {project.demoCredentials && (
                    <div className="px-4 py-2.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950 flex flex-wrap items-center gap-2">
                      <KeyRound className="w-4 h-4 text-amber-700 shrink-0" />
                      <strong className="font-extrabold">
                        {language === 'en' ? 'Demo Accounts:' : 'Tài khoản trải nghiệm Live Demo:'}
                      </strong>
                      <span className="font-mono font-semibold">{project.demoCredentials}</span>
                    </div>
                  )}

                  {/* 2. Kết quả & Số liệu đo lường (Quantified Metrics Row) */}
                  <div className="space-y-2.5">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-red-600" />
                      {language === 'en'
                        ? 'Measured Impact & Key Metrics'
                        : 'Kết quả & Số liệu đo lường'}
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                      {project.metrics.map((m, idx) => (
                        <div
                          key={idx}
                          className="neu-inset fx-sheen p-3.5 flex flex-col justify-center"
                        >
                          <div className={`text-xl sm:text-2xl font-bold font-mono tabular-nums ${styles.metricText}`}>
                            <AnimatedCounter value={m.value} />
                          </div>
                          <div className="text-xs font-semibold text-[#718096] mt-0.5">
                            {language === 'en' ? m.labelEn : m.labelVi}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Dynamic Animated Impact Charts (Zero-Dependency SVG/CSS) */}
                    <SpotlightCard className="neu-inset p-4 sm:p-5 mt-3">
                      {project.id === 'examtrust' ? (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center gap-4">
                            <RadialScoreGauge
                              value={95}
                              max={100}
                              displayValue="95%+"
                              label={language === 'en' ? 'Judge Verification' : 'Độ chính xác Judge'}
                              sublabel={language === 'en' ? 'LLM-as-a-Judge + AI Diff' : 'Kiểm định tự động câu hỏi'}
                              strokeColor="#7c9eb2"
                              size={72}
                            />
                            <div className="flex-1 w-full">
                              <MiniSparkline
                                label={language === 'en' ? 'Authoring Velocity' : 'Tốc độ soạn đề'}
                                badge="3.2x faster"
                                points={[18, 24, 38, 52, 69, 88, 95]}
                                color="#7c9eb2"
                              />
                            </div>
                          </div>
                          <div className="lg:col-span-8">
                            <ImpactComparisonBars
                              beforeTitle={language === 'en' ? 'Manual' : 'Thủ công'}
                              afterTitle="ExamTrust AI"
                              items={[
                                {
                                  label: language === 'en' ? 'Exam Authoring (60 MCQs)' : 'Soạn đề thi (60 câu hỏi)',
                                  beforeLabel: '180p',
                                  afterLabel: '45p (-75%)',
                                  beforePct: 100,
                                  afterPct: 25,
                                },
                                {
                                  label: language === 'en' ? 'Duplicate Check & Difficulty Tag' : 'Lọc trùng & gán độ khó Bloom',
                                  beforeLabel: '60p',
                                  afterLabel: '5p (-92%)',
                                  beforePct: 80,
                                  afterPct: 10,
                                  color: 'linear-gradient(90deg, #9f8fb8 0%, #7c9eb2 100%)',
                                },
                              ]}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center gap-4">
                            <RadialScoreGauge
                              value={99}
                              max={100}
                              displayValue="99"
                              label="Lighthouse Perf"
                              sublabel="LCP 0.8s · TBT 0ms"
                              strokeColor="#a8d5ba"
                              size={72}
                            />
                            <div className="flex-1 w-full">
                              <MiniSparkline
                                label={language === 'en' ? 'SLA On-Time Rate' : 'Tỉ lệ duyệt đơn đúng hạn'}
                                badge="24h/48h SLA"
                                points={[54, 62, 71, 80, 89, 94, 98]}
                                color="#8fafc4"
                              />
                            </div>
                          </div>
                          <div className="lg:col-span-8">
                            <ImpactComparisonBars
                              beforeTitle={language === 'en' ? 'Excel / Gmail' : 'Thủ công (Excel)'}
                              afterTitle="NetViet AI + n8n"
                              items={[
                                {
                                  label: language === 'en' ? 'CV Screening Time' : 'Thời gian sàng lọc mỗi CV',
                                  beforeLabel: '18p',
                                  afterLabel: '3.5p (-80%)',
                                  beforePct: 100,
                                  afterPct: 20,
                                },
                                {
                                  label: language === 'en' ? 'Monthly Cloud Infra Cost' : 'Chi phí hạ tầng / tháng',
                                  beforeLabel: '700k đ',
                                  afterLabel: '0 đ (-100%)',
                                  beforePct: 90,
                                  afterPct: 4,
                                  color: 'linear-gradient(90deg, #a8d5ba 0%, #7c9eb2 100%)',
                                },
                              ]}
                            />
                          </div>
                        </div>
                      )}
                    </SpotlightCard>
                  </div>

                  {/* 3. Bối cảnh, Mục tiêu, Vai trò & Đóng góp, Quy trình / Giải pháp */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="neu-inset p-4 space-y-1.5">
                      <div className="text-xs font-bold text-[#2d3748] uppercase tracking-wider flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 text-[#7c9eb2] shrink-0" />
                        {language === 'en' ? 'Context & Problem' : 'Bối cảnh & Bài toán'}
                      </div>
                      <p className="text-xs sm:text-sm text-[#4a5568] leading-relaxed">
                        <RichText text={language === 'en' ? project.context.en : project.context.vi} />
                      </p>
                    </div>

                    <div className="neu-inset p-4 space-y-1.5">
                      <div className="text-xs font-bold text-[#2d3748] uppercase tracking-wider flex items-center gap-1.5">
                        <Target className="w-4 h-4 text-[#7c9eb2] shrink-0" />
                        {language === 'en' ? 'Objective' : 'Mục tiêu'}
                      </div>
                      <p className="text-xs sm:text-sm text-[#4a5568] leading-relaxed">
                        <RichText text={language === 'en' ? project.goal.en : project.goal.vi} />
                      </p>
                    </div>

                    <div className="neu-inset p-4 space-y-1.5">
                      <div className="text-xs font-bold text-[#2d3748] uppercase tracking-wider flex items-center gap-1.5">
                        <UserCheck className="w-4 h-4 text-[#7c9eb2] shrink-0" />
                        {language === 'en' ? 'Role & Contributions' : 'Vai trò & Đóng góp'}
                      </div>
                      <p className="text-xs sm:text-sm text-[#4a5568] leading-relaxed">
                        <RichText text={language === 'en' ? project.role.en : project.role.vi} />
                      </p>
                    </div>

                    <div className="neu-inset p-4 space-y-1.5">
                      <div className="text-xs font-bold text-[#2d3748] uppercase tracking-wider flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-[#7c9eb2] shrink-0" />
                        {language === 'en' ? 'Process & Solution' : 'Quy trình / Giải pháp'}
                      </div>
                      <p className="text-xs sm:text-sm text-[#4a5568] leading-relaxed">
                        <RichText text={language === 'en' ? project.solution.en : project.solution.vi} />
                      </p>
                    </div>
                  </div>

                  {/* 4. Sơ đồ mô tả Kiến trúc & Luồng xử lý (NetViet: Diễn giải AI Chatbot + Interactive n8n Flow Canvas) */}
                  {project.id === 'netviet' || project.id === 'n8n-ats' ? (
                    <div className="space-y-4">
                      {/* Dedicated HR AI Chatbot / Copilot Breakdown */}
                      <div className="neu-inset p-4 sm:p-5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="text-xs font-bold uppercase tracking-wider text-[#2d3748] flex items-center gap-1.5">
                            <Layers className="w-4 h-4 text-[#7c9eb2]" />
                            {language === 'en'
                              ? 'HR AI Chatbot (Copilot) — Architecture & Safety'
                              : 'Diễn giải HR AI Chatbot (Copilot) — Kiến trúc & Bảo mật'}
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-[#edf3f7] text-[#456072] border border-[#c3d6e3]">
                            24 Native Tools · SSE · $0/tháng
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                          <div className="p-3 rounded-xl bg-white/80 space-y-1">
                            <div className="text-xs font-bold text-[#2d3748]">
                              {language === 'en' ? 'Multi-Provider Gateway' : 'Multi-Provider AI Gateway'}
                            </div>
                            <p className="text-[11.5px] text-[#4a5568] leading-relaxed">
                              <RichText
                                text={
                                  language === 'en'
                                    ? 'Resilient routing across **Google Gemini**, **OpenAI** & **Cloudflare Workers AI** with a **30s Circuit Breaker** and fallback.'
                                    : 'Điều phối dự phòng giữa **Google Gemini**, **OpenAI** và **Cloudflare Workers AI** kèm **Circuit Breaker 30s** chống gián đoạn.'
                                }
                              />
                            </p>
                          </div>

                          <div className="p-3 rounded-xl bg-white/80 space-y-1">
                            <div className="text-xs font-bold text-[#2d3748]">
                              {language === 'en' ? 'Hybrid RAG & Control UI' : 'Hybrid RAG & Control UI'}
                            </div>
                            <p className="text-[11.5px] text-[#4a5568] leading-relaxed">
                              <RichText
                                text={
                                  language === 'en'
                                    ? 'Combines **Vector Similarity + Keyword + RRF**, plus module toggles and knowledge doc manager in **RAG Control UI**.'
                                    : 'Kết hợp **Vector Similarity + Keyword + RRF**, kèm giao diện **RAG Control UI** bật/tắt module và quản lý tài liệu.'
                                }
                              />
                            </p>
                          </div>

                          <div className="p-3 rounded-xl bg-white/80 space-y-1">
                            <div className="text-xs font-bold text-[#2d3748]">
                              {language === 'en' ? '24 Tools & Tool-Layer RBAC' : '24 Tools & Tool-Layer RBAC'}
                            </div>
                            <p className="text-[11.5px] text-[#4a5568] leading-relaxed">
                              <RichText
                                text={
                                  language === 'en'
                                    ? 'Queries attendance/payroll, **job_openings** & drafts leave requests; **JWT checks run in code** before tool execution.'
                                    : 'Tra cứu công/lương, **job_openings**, soạn đơn nghỉ phép; kiểm quyền **JWT ở tầng mã nguồn** chặn Prompt Injection.'
                                }
                              />
                            </p>
                          </div>

                          <div className="p-3 rounded-xl bg-white/80 space-y-1">
                            <div className="text-xs font-bold text-[#2d3748]">
                              {language === 'en' ? 'Guardrails & Chat History' : 'Guardrails & Theo dõi lịch sử'}
                            </div>
                            <p className="text-[11.5px] text-[#4a5568] leading-relaxed">
                              <RichText
                                text={
                                  language === 'en'
                                    ? 'Pre-LLM deterministic scope block (**24/24 unit**, **28/28 monkey tests**) + Admin/Director **AI Chat History Tracker**.'
                                    : 'Chặn ngoài phạm vi **pre-LLM** (**24/24 unit**, **28/28 monkey tests**) + **AI Chat History Tracker** cho Admin/BGĐ.'
                                }
                              />
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Live Interactive HR AI Chatbot calling NetViet Cloudflare Workers API */}
                      <NetVietLiveChatbot />

                      <div className="rounded-2xl overflow-hidden border border-zinc-200/90 shadow-2xs bg-white">
                        <N8nWorkflowScreenInScreen />
                      </div>
                    </div>
                  ) : project.id === 'examtrust' ? (
                    <ExamTrustAiServiceVisualizer />
                  ) : (
                    <div className="p-5 rounded-2xl bg-zinc-50/90 border border-zinc-200/90 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-extrabold uppercase tracking-wider text-zinc-800 flex items-center gap-1.5">
                          <GitBranch className="w-4 h-4 text-red-600" />
                          {language === 'en' ? project.diagramTitle.en : project.diagramTitle.vi}
                        </div>
                        <span className="text-[10.5px] font-mono text-zinc-500">
                          End-to-End Architecture Flow
                        </span>
                      </div>

                      <Separator className="bg-zinc-200/70" />

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                        {project.flowSteps.map((step, idx) => (
                          <div key={step.step} className="relative flex flex-col">
                            <div className="flex-1 p-3.5 rounded-xl bg-white border border-zinc-200/90 shadow-2xs flex flex-col justify-between gap-2">
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold ${styles.stepBadge}`}
                                >
                                  STEP {step.step}
                                </span>
                                {idx < project.flowSteps.length - 1 && (
                                  <ArrowRight className="w-3.5 h-3.5 text-zinc-400 hidden lg:block" />
                                )}
                              </div>
                              <div>
                                <div className="text-xs font-bold text-zinc-900 leading-snug">
                                  {language === 'en' ? step.titleEn : step.titleVi}
                                </div>
                                <p className="text-[11px] text-zinc-600 mt-1 leading-relaxed">
                                  {language === 'en' ? step.detailEn : step.detailVi}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 5. Hình ảnh Thực tế (Clickable Zoom Gallery) */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <ImageIcon className="w-4 h-4 text-red-600" />
                        {language === 'en'
                          ? 'Real System Screenshots (Click to Enlarge)'
                          : 'Hình ảnh thực tế hệ thống (Bấm để phóng to)'}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {project.screenshots.map((shot, sIdx) => (
                        <button
                          key={sIdx}
                          type="button"
                          onClick={() =>
                            onOpenMediaModal?.({
                              type: 'image',
                              url: shot.url,
                              title: `${project.title} — ${language === 'en' ? shot.captionEn : shot.captionVi}`,
                            })
                          }
                          className="group text-left rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 hover:border-red-400 hover:shadow-md transition-all cursor-pointer flex flex-col"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                            <img
                              src={shot.url}
                              alt={language === 'en' ? shot.captionEn : shot.captionVi}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-slate-950/15 group-hover:bg-slate-950/40 transition-colors flex items-center justify-center">
                              <span className="p-2 rounded-full bg-white/95 text-red-600 shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                                <ZoomIn className="w-4 h-4" />
                              </span>
                            </div>
                          </div>
                          <div className="p-3 bg-white flex-1 border-t border-slate-100">
                            <p className="text-xs font-semibold text-slate-700 leading-snug group-hover:text-red-600 transition-colors">
                              {language === 'en' ? shot.captionEn : shot.captionVi}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </Card.Content>
              </Card>
            );
          })}

          {/* Earlier Work Experience Cards */}
          {laterExperiences.map((exp, idx) =>
            renderExperienceCard(
              exp,
              String(topExperiences.length + PRODUCT_CASE_STUDIES.length + idx + 1).padStart(2, '0')
            )
          )}
        </div>
      </div>
    </section>
  );
};
