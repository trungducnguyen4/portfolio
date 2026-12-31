import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  AlertTriangle,
  Flag,
  Cpu,
  Sparkles,
  Image as ImageIcon,
  BookOpen,
  ZoomIn,
  KeyRound,
  ArrowRight,
  Clock,
  CheckCircle2,
  BarChart3,
  Workflow,
} from 'lucide-react';
import type { TimelineItem } from '../../types/portfolio';
import type { StoryChapterKey } from '../Hero';
import { GithubIcon } from '../Icons';
import { RichText } from '../RichText';
import { useLanguage } from '../../contexts/LanguageContext';
import type { ExamTrustSubScreen } from './ExamTrustScreenInScreen';
import { N8nWorkflowScreenInScreen } from './N8nWorkflowScreenInScreen';
import { NetVietChatbotArchitecture } from './NetVietChatbotArchitecture';
import { NetVietCvScannerDemo } from './NetVietCvScannerDemo';
import { ExamTrustAiServiceVisualizer } from './ExamTrustAiServiceVisualizer';
import { RadialScoreGauge, ImpactComparisonBars, MiniSparkline } from '../ui/DynamicCharts';
import { BentoRadarWidget, BentoModuleGrid, BentoQaBar } from '../bento/BentoPrimitives';
import { computeJobDuration, formatDurationLabel } from '../../utils/experienceDuration';

export type ActiveDemoProject = 'examtrust' | 'netviet' | 'n8n-ats';

type StorySubView = 'story' | 'gallery';

interface StoryChapterData {
  id: StoryChapterKey;
  tabLabel: string;
  chapterNum: string;
  periodStart: string;
  periodEnd?: string;
  periodLabelVi: string;
  periodLabelEn: string;
  dotColor: string;
  activeTabBg: string;
  badgeTextVi: string;
  badgeTextEn: string;
  title: string;
  subtitleVi: string;
  subtitleEn: string;
  liveUrl?: string;
  liveLabelVi?: string;
  liveLabelEn?: string;
  githubUrl?: string;
  demoCredentials?: string;
  act1Pain: { vi: string; en: string };
  act2Mission: { vi: string; en: string };
  act2Role: { vi: string; en: string };
  act3BreakthroughTitle: { vi: string; en: string };
  act3Bullets: Array<{ vi: string; en: string }>;
  act4Metrics: Array<{ value: string; labelVi: string; labelEn: string; colorClass: string }>;
  screenshots: Array<{ url: string; captionVi: string; captionEn: string }>;
  pipelineSteps?: Array<{ step: string; titleVi: string; titleEn: string; descVi: string; descEn: string }>;
}

const STORY_CHAPTERS: StoryChapterData[] = [
  {
    id: 'lean-solutions',
    tabLabel: 'Lean Solutions',
    chapterNum: '01',
    periodStart: '2026-12',
    periodLabelVi: '12/2026 – Hiện tại',
    periodLabelEn: 'Dec 2026 – Present',
    dotColor: 'bg-[#10b981]',
    activeTabBg: 'bg-[#10b981] text-white border-slate-900 shadow-[0_3px_0_#0f172a]',
    badgeTextVi: 'Full Stack Developer · On-site',
    badgeTextEn: 'Full Stack Developer · On-site',
    title: 'Giải Pháp Tinh Gọn (Lean Solutions) — Enterprise Suite',
    subtitleVi: 'Phát triển & tối ưu hệ thống phần mềm doanh nghiệp: Quản lý kho (WMS), HRM, CRM, ERP, POS & Timesheet',
    subtitleEn: 'Developing & optimizing enterprise business platforms: WMS, HRM, CRM, ERP, POS & Timesheet',
    liveUrl: 'https://intro.leansolutions.vn/',
    liveLabelVi: 'Website Công ty',
    liveLabelEn: 'Company Website',
    act1Pain: {
      vi: 'Doanh nghiệp SME Việt Nam vận hành rời rạc giữa nhiều bảng tính và công cụ rời, gây **chậm đối soát kho — nhân sự — đơn hàng** và phát sinh sai lệch dữ liệu.',
      en: 'Vietnamese SMEs operate across fragmented spreadsheets and disconnected tools, causing **slow warehouse/HR/order reconciliation** and data drift.',
    },
    act2Mission: {
      vi: 'Xây dựng các phân hệ **nghiệp vụ tinh gọn, tốc độ phản hồi cao**, đồng bộ dữ liệu thời gian thực và chuẩn hóa quy trình vận hành.',
      en: 'Build **lean, fast enterprise modules** with real-time synchronization and standardized operational workflows.',
    },
    act2Role: {
      vi: 'Full Stack Developer: phát triển tính năng end-to-end (UI, REST API, tối ưu truy vấn DB), tuân thủ Git Flow & code review chặt chẽ.',
      en: 'Full Stack Developer: end-to-end feature delivery (UI, REST APIs, DB query optimization) with strict Git Flow & code reviews.',
    },
    act3BreakthroughTitle: {
      vi: 'Kiến trúc Enterprise đa phân hệ',
      en: 'Multi-Module Enterprise Stack',
    },
    act3Bullets: [
      { vi: 'Phát triển module Quản lý kho (WMS), HRM, CRM, ERP, POS & Timesheet.', en: 'Shipping WMS, HRM, CRM, ERP, POS & Timesheet modules.' },
      { vi: 'Tối ưu SQL queries, chuẩn hóa API response & giảm độ trễ màn hình nặng.', en: 'Optimized SQL queries, standardized API contracts & cut heavy-view latency.' },
      { vi: 'Áp dụng quy trình AI-Augmented Coding & kiểm thử edge-case trước khi merge.', en: 'Applied AI-Augmented Coding & edge-case verification before every merge.' },
    ],
    act4Metrics: [
      { value: '6+', labelVi: 'Phân hệ ERP/WMS', labelEn: 'ERP/WMS Modules', colorClass: 'text-emerald-700' },
      { value: 'Full-stack', labelVi: 'UI · API · DB', labelEn: 'UI · API · DB', colorClass: 'text-indigo-700' },
      { value: '100%', labelVi: 'Git Flow & Review', labelEn: 'Git Flow & Review', colorClass: 'text-orange-600' },
      { value: 'Live', labelVi: 'Vận hành thực tế', labelEn: 'Active Production', colorClass: 'text-slate-900' },
    ],
    screenshots: [],
    pipelineSteps: [
      { step: '01', titleVi: 'Phân tích nghiệp vụ', titleEn: 'Domain Analysis', descVi: 'Làm rõ luồng Kho (WMS), Nhân sự, Đơn hàng & quyền hạn.', descEn: 'Clarify WMS, HR, Orders & role permissions.' },
      { step: '02', titleVi: 'Thiết kế API & DB', titleEn: 'API & Schema Design', descVi: 'Tối ưu chỉ mục truy vấn, đảm bảo tính toàn vẹn giao dịch.', descEn: 'Index optimization & transactional integrity.' },
      { step: '03', titleVi: 'UI Tốc độ cao', titleEn: 'High-Density UI', descVi: 'Giao diện nhập liệu nhanh, tabular-nums rõ ràng cho kế toán/kho.', descEn: 'Fast keyboard-first data entry with tabular-nums.' },
      { step: '04', titleVi: 'Review & Release', titleEn: 'Review & Release', descVi: 'Code review, kiểm thử hồi quy và bàn giao ổn định.', descEn: 'Code review, regression checks & smooth release.' },
    ],
  },
  {
    id: 'examtrust',
    tabLabel: 'ExamTrust AI',
    chapterNum: '02',
    periodStart: '2026-01',
    periodEnd: '2026-06',
    periodLabelVi: 'Khóa luận Tốt nghiệp TDTU',
    periodLabelEn: 'TDTU Capstone Thesis',
    dotColor: 'bg-[#5b4bff]',
    activeTabBg: 'bg-[#5b4bff] text-white border-slate-900 shadow-[0_3px_0_#0f172a]',
    badgeTextVi: 'AI Assessment · NestJS · Next.js · BullMQ',
    badgeTextEn: 'AI Assessment · NestJS · Next.js · BullMQ',
    title: 'ExamTrust — AI-Assisted Academic Assessment Platform',
    subtitleVi: 'Khóa luận Tốt nghiệp loại Giỏi (GPA 8.34) · Multi-LLM Gateway · LLM-as-a-Judge · Chống gian lận thi cử',
    subtitleEn: 'Honors Capstone Thesis (GPA 8.34) · Multi-LLM Gateway · LLM-as-a-Judge · Exam Integrity Telemetry',
    liveUrl: 'https://exam-trust.vercel.app/',
    liveLabelVi: 'Mở Live Demo',
    liveLabelEn: 'Open Live Demo',
    githubUrl: 'https://github.com/trungducnguyen4/ExamTrust',
    act1Pain: {
      vi: 'Giảng viên dạy môn mới mất hàng giờ soạn đề từ đầu; còn **giảng viên lâu năm** có sẵn ngân hàng câu hỏi lại gặp cảnh **lộ đề do tái sử dụng**, **trùng nghĩa** và **thiếu dữ liệu lọc câu hỏi yếu**.',
      en: 'New-course lecturers spend hours authoring exams; **veteran lecturers** with existing banks struggle with **question leakage**, **semantic duplicates**, and **no post-exam quality signals**.',
    },
    act2Mission: {
      vi: 'Biến kho đề tĩnh thành **ngân hàng câu hỏi sống**: sinh câu hỏi chuẩn Bloom, tạo biến thể chống lộ đề, lọc trùng Vector `< 50ms` và tự động kiểm định chất lượng.',
      en: 'Turn static files into a **living question bank**: Bloom-aligned drafting, anti-leakage variants, `< 50ms` vector dedup, and automated quality auditing.',
    },
    act2Role: {
      vi: 'Lead Full-stack & AI Systems Dev: thiết kế Web API (NestJS) tách biệt AI Worker (Redis BullMQ), Multi-LLM Fallback & Immutable Exam Snapshot.',
      en: 'Lead Full-stack & AI Systems Dev: architected decoupled NestJS API + Redis BullMQ AI Worker, Multi-LLM Fallback & Immutable Exam Snapshots.',
    },
    act3BreakthroughTitle: {
      vi: 'Multi-LLM Pipeline + LLM-as-a-Judge',
      en: 'Multi-LLM Pipeline + LLM-as-a-Judge',
    },
    act3Bullets: [
      { vi: '5 Providers (Gemini, DeepSeek, Groq, OpenAI, Ollama) phục vụ 9 tác vụ chuyên biệt.', en: '5 Providers (Gemini, DeepSeek, Groq, OpenAI, Ollama) across 9 specialized tasks.' },
      { vi: 'LLM-as-a-Judge tự chấm điểm câu hỏi & đề xuất AI Diff để giảng viên duyệt 1-click.', en: 'LLM-as-a-Judge scores items & proposes 1-click AI Diff improvements.' },
      { vi: 'Immutable Snapshot khóa cứng đề thi + 10 tín hiệu giám sát liêm chính.', en: 'Immutable Exam Snapshots + 10 integrity telemetry signals.' },
    ],
    act4Metrics: [
      { value: '-75%', labelVi: 'Thời gian soạn đề', labelEn: 'Authoring Time', colorClass: 'text-indigo-700' },
      { value: '95%+', labelVi: 'Độ chính xác Judge', labelEn: 'Judge Accuracy', colorClass: 'text-emerald-700' },
      { value: '<50ms', labelVi: 'Lọc trùng Vector', labelEn: 'Vector Dedup', colorClass: 'text-orange-600' },
      { value: '28 PRs', labelVi: 'Proof-of-Work', labelEn: 'Verified PRs', colorClass: 'text-slate-900' },
    ],
    screenshots: [
      { url: '/images/examtrust-dashboard.png', captionVi: 'Dashboard tổng quan & phân tích đề thi ExamTrust', captionEn: 'ExamTrust Analytics & Overview Dashboard' },
      { url: '/images/examtrust-question-bank.png', captionVi: 'Ngân hàng câu hỏi sống & AI Diff kiểm định', captionEn: 'Living Question Bank & AI Diff Audit' },
      { url: '/images/examtrust-integrity-monitor.png', captionVi: 'Giám sát liêm chính phòng thi (10 tín hiệu)', captionEn: '10-Signal Exam Integrity Monitor' },
      { url: '/images/examtrust-exam-experience.png', captionVi: 'Giao diện làm bài thi khóa cứng Immutable Snapshot', captionEn: 'Immutable Snapshot Exam Taking UI' },
    ],
  },
  {
    id: 'netviet',
    tabLabel: 'NetViet HR Pro + AI & n8n',
    chapterNum: '03',
    periodStart: '2026-07',
    periodEnd: '2026-10',
    periodLabelVi: '07/2026 – 10/2026 · Intern → Full-time',
    periodLabelEn: 'Jul 2026 – Oct 2026 · Intern → Full-time',
    dotColor: 'bg-[#ff5e3a]',
    activeTabBg: 'bg-[#ff5e3a] text-white border-slate-900 shadow-[0_3px_0_#0f172a]',
    badgeTextVi: 'ERP & AI Copilot · Cloudflare Serverless + n8n',
    badgeTextEn: 'ERP & AI Copilot · Cloudflare Serverless + n8n',
    title: 'NetViet HR Pro + AI Copilot & n8n Automation',
    subtitleVi: '12 phân hệ HR phục vụ 40+ nhân sự · Chi phí hạ tầng $0/tháng · 24 AI Tools + Hybrid RAG + JWT RBAC',
    subtitleEn: '12 HR modules serving 40+ staff · $0/mo Serverless infra · 24 AI Tools + Hybrid RAG + JWT RBAC',
    liveUrl: 'https://nexrall-hr-demo.netviettv-hr-manager.workers.dev/',
    liveLabelVi: 'Mở Live Demo',
    liveLabelEn: 'Open Live Demo',
    githubUrl: 'https://github.com/trungducnguyen4',
    demoCredentials: 'Demo Admin / Nhân viên trên Cloudflare Workers',
    act1Pain: {
      vi: '**40+ nhân sự across 7 phòng ban** kẹt giữa Excel thủ công, chấm công rời rạc, lọc hàng trăm CV bằng tay và chi phí **VPS/IP tĩnh ~8.4tr/năm**.',
      en: '**40+ staff across 7 departments** stuck on manual Excel sheets, fragmented attendance, slow manual CV screening, and **8.4M VND/yr VPS/static IP costs**.',
    },
    act2Mission: {
      vi: 'Xây dựng nền tảng **ERP/HRM 12 phân hệ** trên hạ tầng **$0/tháng**, tích hợp **AI Copilot trả lời tức thì** và **n8n tự động hóa tuyển dụng + SLA**.',
      en: 'Build a **12-module HR platform** on **$0/mo serverless infra**, integrating an **instant AI Copilot** and **n8n recruitment + SLA automation**.',
    },
    act2Role: {
      vi: 'ERP Solution Developer (Intern → Full-time): phỏng vấn trực tiếp BGĐ/HR, thiết kế 65+ bảng D1 SQLite, GPS 150m Geofencing, AI Copilot & n8n.',
      en: 'ERP Solution Developer (Intern → Full-time): stakeholder discovery, 65+ D1 SQLite tables, 150m GPS Geofencing, AI Copilot & n8n pipelines.',
    },
    act3BreakthroughTitle: {
      vi: 'HR AI Copilot + n8n Serverless Flow',
      en: 'HR AI Copilot + n8n Serverless Flow',
    },
    act3Bullets: [
      { vi: 'Chấm công GPS thay IP tĩnh (tiết kiệm chi phí SME) — mở rộng riêng bán kính cho cơ sở Hà Nội trong chung cư do nhiễu GPS lớn hơn VP TP.HCM.', en: 'GPS Geofencing replacing costly static IP for SMEs — wider custom radius for Hanoi apartment office due to higher GPS drift vs. HCMC.' },
      { vi: 'AI Copilot: Multi-Provider Gateway (Gemini, OpenAI, Workers AI), Hybrid RAG, 24 Tools & JWT Tool-Layer RBAC.', en: 'AI Copilot: Multi-Provider Gateway (Gemini, OpenAI, Workers AI), Hybrid RAG, 24 Tools & JWT Tool-Layer RBAC.' },
      { vi: 'n8n + HMAC webhooks: AI scan CV (Llama-3.1-8b), lọc trùng Union-Find & cảnh báo SLA 24h/48h.', en: 'n8n + HMAC webhooks: AI CV scan (Llama-3.1-8b), Union-Find dedup & 24h/48h SLA escalation.' },
    ],
    act4Metrics: [
      { value: '99/100', labelVi: 'Lighthouse Perf', labelEn: 'Lighthouse Perf', colorClass: 'text-emerald-700' },
      { value: '-80%', labelVi: 'Thời gian lọc CV', labelEn: 'CV Screening Time', colorClass: 'text-rose-600' },
      { value: '40+', labelVi: 'Users vận hành thật', labelEn: 'Active Staff Users', colorClass: 'text-indigo-700' },
      { value: '$0/tháng', labelVi: 'Tiết kiệm 8.4tr/năm', labelEn: 'Saves 8.4M VND/yr', colorClass: 'text-slate-900' },
    ],
    screenshots: [
      { url: '/images/netviet-hr-dashboard.png', captionVi: 'Dashboard điều hành NetViet HR Pro (40+ nhân sự)', captionEn: 'NetViet HR Pro Executive Dashboard (40+ staff)' },
      { url: '/images/netviet-ai-copilot-desktop.png', captionVi: 'HR AI Copilot (24 Tools + Hybrid RAG + JWT RBAC)', captionEn: 'HR AI Copilot (24 Tools + Hybrid RAG + JWT RBAC)' },
      { url: '/images/netviet-n8n-ats-drawer.png', captionVi: 'Tự động hóa tuyển dụng ATS & chấm điểm CV bằng AI', captionEn: 'Automated ATS & AI CV Screening Drawer' },
      { url: '/images/netviet-lighthouse-perf.png', captionVi: 'Điểm hiệu năng Lighthouse 99/100 (LCP 0.8s, TBT 0ms)', captionEn: 'Lighthouse Performance 99/100 (LCP 0.8s, TBT 0ms)' },
    ],
  },
  {
    id: 'rikkeisoft',
    tabLabel: 'Rikkeisoft JSC',
    chapterNum: '04',
    periodStart: '2026-01',
    periodEnd: '2026-04',
    periodLabelVi: '01/2026 – 04/2026 · Internship',
    periodLabelEn: 'Jan 2026 – Apr 2026 · Internship',
    dotColor: 'bg-[#0ea5e9]',
    activeTabBg: 'bg-[#0ea5e9] text-white border-slate-900 shadow-[0_3px_0_#0f172a]',
    badgeTextVi: 'Software Developer Intern · Java & Scrum/Agile',
    badgeTextEn: 'Software Developer Intern · Java & Scrum/Agile',
    title: 'Rikkeisoft JSC — Enterprise Java & Agile Delivery',
    subtitleVi: 'Thực tập Software Developer theo chuẩn quy trình phần mềm doanh nghiệp (Git Flow, Backlog, QA & Scrum)',
    subtitleEn: 'Software Developer Internship following enterprise SDLC standards (Git Flow, Backlog, QA & Scrum)',
    act1Pain: {
      vi: 'Chuyển dịch từ bài tập sinh viên đơn lẻ sang **môi trường làm việc nhóm chuyên nghiệp**, đòi hỏi kỷ luật code, ước lượng tiến độ và quản trị bug bài bản.',
      en: 'Transitioning from solo academic projects to **professional team delivery** requiring code discipline, sprint estimation, and structured bug tracking.',
    },
    act2Mission: {
      vi: 'Làm chủ **Java Enterprise**, chuẩn hóa quy trình **Git Flow / PR review** và phối hợp nhịp nhàng giữa Dev — Tester — Mentor qua từng Sprint.',
      en: 'Master **Enterprise Java**, standardize **Git Flow / PR reviews**, and collaborate seamlessly across Dev — QA — Mentor sprints.',
    },
    act2Role: {
      vi: 'Software Developer Intern: tham gia phát triển dự án Java mock theo mô hình Scrum/Agile, xử lý ticket Backlog & fix bug cùng đội ngũ.',
      en: 'Software Developer Intern: built Java project modules under Scrum/Agile, resolved Backlog tickets, and shipped bug fixes with the team.',
    },
    act3BreakthroughTitle: {
      vi: 'Kỷ luật kỹ thuật & Scrum thực chiến',
      en: 'Engineering Discipline & Scrum Delivery',
    },
    act3Bullets: [
      { vi: 'Làm việc trên hệ thống quản lý dự án chuyên nghiệp (Backlog, Issues, Sprint burndown).', en: 'Delivered tasks via enterprise issue tracking (Backlog, Issues, Sprints).' },
      { vi: 'Thực hành Git branching, Pull Request review và viết mã Java sạch, dễ bảo trì.', en: 'Practiced Git branching, PR reviews, and clean maintainable Java code.' },
      { vi: 'Nền tảng vững chắc giúp tăng tốc khi đảm nhận vai trò Lead Dev tại NetViet & ExamTrust.', en: 'Built the engineering discipline that powered Lead Dev delivery at NetViet & ExamTrust.' },
    ],
    act4Metrics: [
      { value: '4 Th.', labelVi: 'Thực tập chuyên sâu', labelEn: 'Intensive Intern', colorClass: 'text-sky-700' },
      { value: 'Java', labelVi: 'Backend Core', labelEn: 'Backend Core', colorClass: 'text-indigo-700' },
      { value: 'Scrum', labelVi: 'Agile Sprint Team', labelEn: 'Agile Sprint Team', colorClass: 'text-emerald-700' },
      { value: '100%', labelVi: 'Hoàn thành Sprint', labelEn: 'Sprint Completion', colorClass: 'text-slate-900' },
    ],
    screenshots: [
      { url: '/images/rikkei-project-summary.png', captionVi: 'Tổng quan tiến độ & hoạt động dự án tại Rikkeisoft', captionEn: 'Project Activity & Summary at Rikkeisoft' },
      { url: '/images/rikkei-issues-list.png', captionVi: 'Quản lý task & theo dõi issue theo quy trình Scrum', captionEn: 'Scrum Issue Tracking & Task Board' },
      { url: '/images/rikkei-project-info.png', captionVi: 'Cấu trúc đội ngũ & phân công vai trò trong dự án', captionEn: 'Team Structure & Role Assignments' },
    ],
    pipelineSteps: [
      { step: '01', titleVi: 'Sprint Planning', titleEn: 'Sprint Planning', descVi: 'Nhận ticket trên Backlog, phân rã task & ước lượng effort.', descEn: 'Pick Backlog tickets, break down tasks & estimate effort.' },
      { step: '02', titleVi: 'Java Implementation', titleEn: 'Java Implementation', descVi: 'Code theo chuẩn clean architecture, tách lớp rõ ràng.', descEn: 'Clean layered Java implementation.' },
      { step: '03', titleVi: 'PR & Code Review', titleEn: 'PR & Code Review', descVi: 'Nhận feedback từ Mentor, chuẩn hóa coding convention.', descEn: 'Mentor PR review & strict coding conventions.' },
      { step: '04', titleVi: 'QA & Demo', titleEn: 'QA & Demo', descVi: 'Kiểm thử chéo cùng QA, đóng ticket & nghiệm thu Sprint.', descEn: 'Cross-QA verification, ticket closure & Sprint demo.' },
    ],
  },
];

interface InteractiveShowcaseSectionProps {
  activeProject: ActiveDemoProject;
  examTrustScreen: ExamTrustSubScreen;
  onSelectProject: (project: ActiveDemoProject, subScreen?: ExamTrustSubScreen) => void;
  onOpenMediaModal?: (media: { type: 'video' | 'image'; url: string; title: string }) => void;
  experiences?: TimelineItem[];
  activeChapter?: StoryChapterKey;
  onChapterChange?: (chapter: StoryChapterKey) => void;
}

export const InteractiveShowcaseSection: React.FC<InteractiveShowcaseSectionProps> = ({
  onOpenMediaModal,
  activeChapter: controlledChapter,
  onChapterChange,
}) => {
  const { language } = useLanguage();
  const [internalChapter, setInternalChapter] = useState<StoryChapterKey>('netviet');
  const [subViewByChapter, setSubViewByChapter] = useState<Partial<Record<StoryChapterKey, StorySubView>>>({});

  const activeChapterKey = controlledChapter ?? internalChapter;
  const subView: StorySubView = subViewByChapter[activeChapterKey] ?? 'story';
  const setSubView = (next: StorySubView) => {
    setSubViewByChapter((prev) => ({ ...prev, [activeChapterKey]: next }));
  };

  const setChapter = (key: StoryChapterKey) => {
    setInternalChapter(key);
    onChapterChange?.(key);
  };

  const currentIndex = STORY_CHAPTERS.findIndex((c) => c.id === activeChapterKey);
  const chapter = STORY_CHAPTERS[currentIndex >= 0 ? currentIndex : 0];

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + STORY_CHAPTERS.length) % STORY_CHAPTERS.length;
    setChapter(STORY_CHAPTERS[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % STORY_CHAPTERS.length;
    setChapter(STORY_CHAPTERS[nextIdx].id);
  };

  const parsedDuration = computeJobDuration({
    id: chapter.id === 'rikkeisoft' ? 'rikkei' : chapter.id,
    period: chapter.periodLabelVi,
  });
  const durationBadge =
    parsedDuration.months > 0
      ? formatDurationLabel(parsedDuration.months, parsedDuration.isOngoing, language)
      : '';

  return (
    <section id="live-demo" className="scroll-mt-20 py-10 lg:py-12 relative">
      <div className="w-[92%] max-w-[1440px] mx-auto">
        {/* Storyboard Section Header + Prev/Next Page Flipper */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[11px] font-black uppercase tracking-wider text-[#ea580c] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              {language === 'en'
                ? 'CHAPTER 02 & 03 · REAL-WORLD STORYBOARD'
                : 'CHƯƠNG 02 & 03 · HÀNH TRÌNH THỰC CHIẾN'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
              {language === 'en' ? 'Flip through real production chapters' : 'Lật từng trang dự án thực tế'}
            </h2>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border-[1.5px] border-slate-900/20 hover:border-slate-900 text-xs font-extrabold text-slate-800 shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{language === 'en' ? 'Prev chapter' : 'Lật chương trước'}</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white border-[1.5px] border-slate-900 text-xs font-extrabold shadow-[0_3px_0_rgba(15,23,42,0.25)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>{language === 'en' ? 'Next chapter' : 'Lật chương tiếp'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4-Tab Colorful Chapter Switcher */}
        <div className="flex flex-wrap items-center gap-2.5 mb-5">
          {STORY_CHAPTERS.map((item) => {
            const isActive = item.id === chapter.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setChapter(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold border-[1.5px] transition-all cursor-pointer ${
                  isActive
                    ? item.activeTabBg
                    : 'bg-white text-slate-700 border-slate-900/15 hover:border-slate-900/40 hover:-translate-y-0.5'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-white' : item.dotColor}`} />
                <span className="font-mono text-[11px] opacity-80">{item.chapterNum}</span>
                <span>{item.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* MAIN FLIP-THROUGH STORYBOARD STAGE */}
        <div
          key={chapter.id}
          className="animate-chapter-flip story-card p-5 sm:p-6 lg:p-7 bg-white space-y-6"
        >
          {/* Stage Top Bar: Title, Period Badge, Links & View Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200/90">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[10.5px] font-black uppercase tracking-wider">
                  {language === 'en' ? chapter.badgeTextEn : chapter.badgeTextVi}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                  <Clock className="w-3 h-3" />
                  {language === 'en' ? chapter.periodLabelEn : chapter.periodLabelVi}
                  {durationBadge ? ` · ${durationBadge}` : ''}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                {chapter.title}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-slate-600">
                {language === 'en' ? chapter.subtitleEn : chapter.subtitleVi}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {chapter.screenshots.length > 0 && (
                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setSubView('story')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                      subView === 'story'
                        ? 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#ff5e3a]" />
                    <span>{language === 'en' ? 'Story · Charts · Flow' : 'Câu chuyện · Chart · Flow'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubView('gallery')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                      subView === 'gallery'
                        ? 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-[#10b981]" />
                    <span>
                      {language === 'en'
                        ? `Screenshots (${chapter.screenshots.length})`
                        : `Ảnh thực tế (${chapter.screenshots.length})`}
                    </span>
                  </button>
                </div>
              )}

              {chapter.liveUrl && (
                <a
                  href={chapter.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{language === 'en' ? chapter.liveLabelEn : chapter.liveLabelVi}</span>
                </a>
              )}
              {chapter.githubUrl && (
                <a
                  href={chapter.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 text-xs font-extrabold transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>

          {subView === 'story' ? (
            <>
              {/* 1) 4-ACT VISUAL STORYBOARD */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
                {/* ACT 1: PAIN / CONTEXT */}
                <div className="rounded-2xl bg-[#fff4ed] border-[1.5px] border-[#fdba74] p-4 sm:p-5 flex flex-col justify-between transition-transform hover:-translate-y-1">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-white border border-orange-200 text-[10.5px] font-black uppercase tracking-wider text-orange-700">
                        {language === 'en' ? 'ACT 1 · THE PAIN' : 'CẢNH 1 · NỖI ĐAU'}
                      </span>
                      <AlertTriangle className="w-4 h-4 text-orange-600" />
                    </div>
                    <h4 className="text-base font-black text-slate-900">
                      {language === 'en' ? 'Operational Context' : 'Bối cảnh vận hành'}
                    </h4>
                    <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-medium">
                      <RichText
                        text={language === 'en' ? chapter.act1Pain.en : chapter.act1Pain.vi}
                        strongClassName="font-extrabold text-slate-950"
                      />
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-orange-200/70 flex items-center justify-end text-orange-600">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* ACT 2: MISSION & ROLE */}
                <div className="rounded-2xl bg-[#eef2ff] border-[1.5px] border-[#a5b4fc] p-4 sm:p-5 flex flex-col justify-between transition-transform hover:-translate-y-1">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#5b4bff] text-white text-[10.5px] font-black uppercase tracking-wider">
                        {language === 'en' ? 'ACT 2 · MISSION' : 'CẢNH 2 · SỨ MỆNH'}
                      </span>
                      <Flag className="w-4 h-4 text-indigo-600" />
                    </div>
                    <h4 className="text-base font-black text-slate-900">
                      {language === 'en' ? 'Goal & My Role' : 'Mục tiêu & Vai trò'}
                    </h4>
                    <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-medium">
                      <RichText
                        text={language === 'en' ? chapter.act2Mission.en : chapter.act2Mission.vi}
                        strongClassName="font-extrabold text-slate-950"
                      />
                    </p>
                    <div className="rounded-xl bg-white/80 border border-indigo-200/80 p-2.5 text-[11.5px] text-indigo-950 font-semibold leading-relaxed">
                      <RichText
                        text={language === 'en' ? chapter.act2Role.en : chapter.act2Role.vi}
                        strongClassName="font-extrabold text-indigo-950"
                      />
                    </div>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-indigo-200/70 flex items-center justify-end text-indigo-600">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* ACT 3: BREAKTHROUGH / AI SOLUTION */}
                <div className="rounded-2xl bg-[#0f172a] border-[1.5px] border-slate-900 p-4 sm:p-5 text-white flex flex-col justify-between shadow-lg transition-transform hover:-translate-y-1">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#ff5e3a] text-white text-[10.5px] font-black uppercase tracking-wider">
                        {language === 'en' ? 'ACT 3 · BREAKTHROUGH' : 'CẢNH 3 · CÚ BỨT PHÁ'}
                      </span>
                      <Cpu className="w-4 h-4 text-sky-400" />
                    </div>
                    <h4 className="text-base font-black text-white">
                      {language === 'en' ? chapter.act3BreakthroughTitle.en : chapter.act3BreakthroughTitle.vi}
                    </h4>
                    <ul className="space-y-2">
                      {chapter.act3Bullets.map((b, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 rounded-xl bg-slate-800/85 border border-slate-700/80 p-2 text-[11.5px] text-slate-200 leading-relaxed"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{language === 'en' ? b.en : b.vi}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between text-[11px] font-bold text-emerald-400">
                    <span>{language === 'en' ? 'Live Charts & Flow below ↓' : 'Xem Chart & Flow tương tác bên dưới ↓'}</span>
                  </div>
                </div>

                {/* ACT 4: MEASURABLE OUTCOME */}
                <div className="rounded-2xl bg-[#ecfdf5] border-[1.5px] border-[#6ee7b7] p-4 sm:p-5 flex flex-col justify-between transition-transform hover:-translate-y-1">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#10b981] text-white text-[10.5px] font-black uppercase tracking-wider">
                        {language === 'en' ? 'ACT 4 · IMPACT' : 'CẢNH 4 · CÁI KẾT'}
                      </span>
                      <Sparkles className="w-4 h-4 text-emerald-600" />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {chapter.act4Metrics.map((m, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl bg-white border border-emerald-200/90 p-2.5 shadow-2xs"
                        >
                          <div className={`text-lg sm:text-xl font-black font-mono tabular-nums ${m.colorClass}`}>
                            {m.value}
                          </div>
                          <div className="text-[10.5px] font-bold text-slate-600 mt-0.5 leading-tight">
                            {language === 'en' ? m.labelEn : m.labelVi}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 space-y-2">
                    {chapter.demoCredentials && (
                      <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-emerald-900 bg-white/80 rounded-lg px-2.5 py-1.5 border border-emerald-200">
                        <KeyRound className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{chapter.demoCredentials}</span>
                      </div>
                    )}
                    {chapter.screenshots.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSubView('gallery')}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-emerald-100/60 text-slate-900 border-[1.5px] border-slate-900 text-xs font-extrabold transition-colors cursor-pointer"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>
                          {language === 'en'
                            ? `View ${chapter.screenshots.length} Live Screenshots`
                            : `Xem ${chapter.screenshots.length} ảnh thực tế`}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* 2) DYNAMIC CHARTS & TELEMETRY ROW (Restored for every project!) */}
              <div className="rounded-2xl bg-[#f8fafc] border-[1.5px] border-slate-200 p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800">
                    <BarChart3 className="w-4 h-4 text-[#5b4bff]" />
                    <span>
                      {language === 'en'
                        ? 'Performance Charts & Measurable Impact'
                        : 'Biểu đồ hiệu năng & Số liệu đo lường trực quan'}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-slate-500">
                    {chapter.tabLabel}
                  </span>
                </div>

                {/* NETVIET CHARTS: Lighthouse 99 + GPS 150m Radar + SLA Sparkline + Comparison Bars + 12 HR Modules + QA Bars */}
                {chapter.id === 'netviet' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                    <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200/90 p-4 space-y-3">
                      <div className="flex flex-wrap sm:flex-nowrap items-center justify-around gap-3">
                        <RadialScoreGauge
                          value={99}
                          max={100}
                          displayValue="99"
                          label="Lighthouse Perf"
                          sublabel="LCP 0.8s · TBT 0ms"
                          size={72}
                          strokeColor="#10b981"
                        />
                        <BentoRadarWidget
                          label="Radar GPS Đa Vùng"
                          sublabel={language === 'en' ? 'HCMC (150m) · HN (Expanded)' : 'HCM (150m) · HN (Mở rộng)'}
                          size={68}
                        />
                      </div>

                      {/* Real-world SME Storytelling Callout for GPS Geofencing */}
                      <div className="rounded-xl bg-[#fff7ed] border border-[#fed7aa] p-3 text-[11.5px] leading-relaxed text-slate-700 space-y-1">
                        <div className="text-[10.5px] font-black uppercase tracking-wider text-[#c2410c]">
                          {language === 'en'
                            ? 'Story: Why Multi-Radius GPS instead of Static IP?'
                            : 'Câu chuyện thực tế: Vì sao chọn GPS đa bán kính?'}
                        </div>
                        <p className="font-medium">
                          {language === 'en' ? (
                            <>
                              As an SME without a paid <strong className="text-slate-900">Static IP</strong>, GPS geofencing delivers the same attendance accuracy at <strong className="text-slate-900">$0 infra cost</strong>. Because the <strong className="text-slate-900">Hanoi branch is inside an apartment building</strong> with higher GPS drift, its geofence radius was widened beyond the <strong className="text-slate-900">HCMC office</strong>.
                            </>
                          ) : (
                            <>
                              Công ty SME không tốn tiền mua <strong className="text-slate-900">IP tĩnh</strong> mà vẫn đảm bảo đúng đầu ra chấm công nhờ <strong className="text-slate-900">GPS Geofencing</strong>. Riêng cơ sở <strong className="text-slate-900">Hà Nội nằm trong chung cư</strong> bị nhiễu sóng độ lệch lớn nên đã <strong className="text-slate-900">mở rộng vùng bán kính</strong> hơn so với văn phòng <strong className="text-slate-900">TP.HCM</strong>.
                            </>
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200/90 p-4 space-y-3">
                      <ImpactComparisonBars
                        beforeTitle={language === 'en' ? 'Manual (Excel)' : 'Thủ công (Excel)'}
                        afterTitle="NetViet AI + n8n"
                        items={[
                          {
                            label: language === 'en' ? 'CV screening time' : 'Thời gian sàng lọc mỗi CV',
                            beforeLabel: '18p',
                            afterLabel: '3.5p (-80%)',
                            beforePct: 100,
                            afterPct: 20,
                            color: 'linear-gradient(90deg, #ff5e3a 0%, #f59e0b 100%)',
                          },
                          {
                            label: language === 'en' ? 'Monthly infra cost' : 'Chi phí hạ tầng / tháng',
                            beforeLabel: '700k đ',
                            afterLabel: '0 đ (-100%)',
                            beforePct: 88,
                            afterPct: 6,
                            color: 'linear-gradient(90deg, #10b981 0%, #34d399 100%)',
                          },
                        ]}
                      />
                      <MiniSparkline
                        points={[62, 74, 81, 89, 95, 98.5]}
                        color="#5b4bff"
                        label={language === 'en' ? 'On-time approval SLA' : 'Tỉ lệ duyệt đơn đúng hạn'}
                        badge="24h/48h SLA · 98.5%"
                      />
                    </div>

                    <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200/90 p-4 space-y-3">
                      <BentoModuleGrid
                        title={language === 'en' ? '12 HR MODULES · 51-COL PAYROLL' : '12 PHÂN HỆ HR · LƯƠNG 51 CỘT'}
                        modules={[
                          'Tuyển dụng ATS',
                          'Chấm công GPS',
                          'Phê duyệt SLA',
                          'Tính lương 51 cột',
                          'Kanban Tasks',
                          'Nghỉ phép/OT/WFH',
                          'AI Copilot 24 Tools',
                          'JWT RBAC',
                        ]}
                      />
                      <div className="pt-2 border-t border-slate-100 space-y-2">
                        <BentoQaBar label="24/24 Guardrail Unit Tests" badge="100% PASSED" pct={100} />
                        <BentoQaBar label="28/28 Security Monkey Tests" badge="100% STABLE" pct={100} />
                      </div>
                    </div>
                  </div>
                )}

                {/* EXAMTRUST CHARTS: Judge 95%+ Gauge + Speed Sparkline + Authoring/Dedup Comparison Bars */}
                {chapter.id === 'examtrust' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                    <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-white border border-slate-200/90 p-4 items-center">
                      <RadialScoreGauge
                        value={95}
                        max={100}
                        displayValue="95%+"
                        label={language === 'en' ? 'Judge Accuracy' : 'Độ chính xác Judge'}
                        sublabel={language === 'en' ? 'Auto question audit' : 'Kiểm định tự động câu hỏi'}
                        size={74}
                        strokeColor="#5b4bff"
                      />
                      <MiniSparkline
                        points={[28, 42, 58, 76, 91, 96]}
                        color="#5b4bff"
                        label={language === 'en' ? 'Authoring velocity' : 'Tốc độ soạn đề'}
                        badge="3.2x faster"
                      />
                    </div>

                    <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200/90 p-4">
                      <ImpactComparisonBars
                        beforeTitle={language === 'en' ? 'Manual' : 'Thủ công'}
                        afterTitle="ExamTrust AI"
                        items={[
                          {
                            label: language === 'en' ? 'Authoring 60-question exam' : 'Soạn đề thi (60 câu hỏi)',
                            beforeLabel: '180p',
                            afterLabel: '45p (-75%)',
                            beforePct: 100,
                            afterPct: 25,
                            color: 'linear-gradient(90deg, #5b4bff 0%, #10b981 100%)',
                          },
                          {
                            label: language === 'en' ? 'Semantic dedup & Bloom tagging' : 'Lọc trùng & gán độ khó Bloom',
                            beforeLabel: '60p',
                            afterLabel: '5p (-92%)',
                            beforePct: 78,
                            afterPct: 9,
                            color: 'linear-gradient(90deg, #7c3aed 0%, #38bdf8 100%)',
                          },
                        ]}
                      />
                    </div>
                  </div>
                )}

                {/* LEAN SOLUTIONS CHARTS */}
                {chapter.id === 'lean-solutions' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                    <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-white border border-slate-200/90 p-4 items-center">
                      <RadialScoreGauge
                        value={100}
                        max={100}
                        displayValue="100%"
                        label={language === 'en' ? 'PR Code Review' : 'Chuẩn Git Flow'}
                        sublabel={language === 'en' ? 'Clean production merges' : 'Bàn giao ổn định'}
                        size={72}
                        strokeColor="#10b981"
                      />
                      <MiniSparkline
                        points={[45, 58, 70, 82, 92, 98]}
                        color="#10b981"
                        label={language === 'en' ? 'Sprint delivery' : 'Tốc độ Sprint'}
                        badge="Full-stack"
                      />
                    </div>

                    <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200/90 p-4">
                      <BentoModuleGrid
                        title={language === 'en' ? 'ENTERPRISE MODULES IN PRODUCTION' : 'PHÂN HỆ DOANH NGHIỆP ĐANG PHÁT TRIỂN'}
                        modules={['Quản lý kho (WMS)', 'HRM', 'CRM', 'ERP Core', 'POS Bán hàng', 'Timesheet', 'SQL Optimization']}
                      />
                    </div>

                    <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200/90 p-4">
                      <ImpactComparisonBars
                        beforeTitle={language === 'en' ? 'Disconnected Tools' : 'Rời rạc'}
                        afterTitle="Lean Suite"
                        items={[
                          {
                            label: language === 'en' ? 'Warehouse & order sync' : 'Đối soát tồn kho & đơn hàng',
                            beforeLabel: 'Manual',
                            afterLabel: 'Real-time API',
                            beforePct: 92,
                            afterPct: 18,
                            color: 'linear-gradient(90deg, #10b981 0%, #0ea5e9 100%)',
                          },
                        ]}
                      />
                    </div>
                  </div>
                )}

                {/* RIKKEISOFT CHARTS */}
                {chapter.id === 'rikkeisoft' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                    <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-white border border-slate-200/90 p-4 items-center">
                      <RadialScoreGauge
                        value={100}
                        max={100}
                        displayValue="100%"
                        label={language === 'en' ? 'Sprint Completion' : 'Hoàn thành Sprint'}
                        sublabel="4 tháng · Scrum/Agile"
                        size={72}
                        strokeColor="#0ea5e9"
                      />
                      <MiniSparkline
                        points={[40, 55, 72, 85, 94, 100]}
                        color="#0ea5e9"
                        label={language === 'en' ? 'Velocity curve' : 'Tiến độ xử lý ticket'}
                        badge="Java · Git Flow"
                      />
                    </div>

                    <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200/90 p-4 space-y-2.5">
                      <BentoQaBar
                        label={language === 'en' ? 'Backlog Tickets & Sprint Demos' : 'Xử lý Backlog Tickets & Nghiệm thu Sprint'}
                        badge="100% ON-TIME"
                        pct={100}
                      />
                      <BentoQaBar
                        label={language === 'en' ? 'Mentor Code Review & Git Flow Compliance' : 'Chuẩn Git Flow & Code Review cùng Mentor'}
                        badge="VERIFIED"
                        pct={100}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 3) INTERACTIVE ARCHITECTURE & FLOW DIAGRAM (Directly visible per chapter!) */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800">
                    <Workflow className="w-4 h-4 text-[#ff5e3a]" />
                    <span>
                      {chapter.id === 'examtrust'
                        ? language === 'en'
                          ? 'ExamTrust AI Service & Authoring Flow'
                          : 'Sơ đồ AI Service & Luồng soạn đề ExamTrust'
                        : chapter.id === 'netviet'
                          ? language === 'en'
                            ? 'NetViet Interactive Flows (n8n Automation & HR AI Copilot)'
                            : 'Sơ đồ tương tác NetViet (n8n Automation & Kiến trúc Chatbot 6 tầng)'
                          : language === 'en'
                            ? 'Engineering Workflow & Architecture Pipeline'
                            : 'Quy trình kỹ thuật & Luồng triển khai'}
                    </span>
                  </div>

                </div>

                {chapter.id === 'examtrust' && <ExamTrustAiServiceVisualizer />}

                {chapter.id === 'netviet' && (
                  <div className="space-y-6">
                    <div className="space-y-2.5">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-extrabold text-emerald-800">
                        <span className="w-2 h-2 rounded-full bg-[#10b981]" />
                        <span>{language === 'en' ? '1. AI CV Scanner & Highlight' : '1. Quét & Highlight CV (AI)'}</span>
                      </div>
                      <NetVietCvScannerDemo />
                    </div>

                    <div className="space-y-2.5">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-extrabold text-orange-800">
                        <span className="w-2 h-2 rounded-full bg-[#ff5e3a]" />
                        <span>{language === 'en' ? '2. n8n + Cloudflare Flow' : '2. Luồng n8n + Cloudflare'}</span>
                      </div>
                      <N8nWorkflowScreenInScreen />
                    </div>

                    <div className="space-y-2.5">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-extrabold text-indigo-800">
                        <span className="w-2 h-2 rounded-full bg-[#5b4bff]" />
                        <span>{language === 'en' ? '3. HR AI Copilot (6 Layers)' : '3. Kiến trúc Chatbot (6 tầng)'}</span>
                      </div>
                      <NetVietChatbotArchitecture />
                    </div>
                  </div>
                )}

                {chapter.pipelineSteps && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {chapter.pipelineSteps.map((st, idx) => (
                      <div
                        key={st.step}
                        className="rounded-2xl bg-slate-50 border-[1.5px] border-slate-200 p-4 space-y-1.5 hover:border-slate-900 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-900 text-white font-mono text-xs font-black">
                            {st.step}
                          </span>
                          {idx < chapter.pipelineSteps!.length - 1 && (
                            <ArrowRight className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                        <div className="text-sm font-black text-slate-900">
                          {language === 'en' ? st.titleEn : st.titleVi}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed font-medium">
                          {language === 'en' ? st.descEn : st.descVi}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            /* SCREENSHOT GALLERY VIEW */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {chapter.screenshots.map((shot, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    onOpenMediaModal?.({
                      type: 'image',
                      url: shot.url,
                      title: language === 'en' ? shot.captionEn : shot.captionVi,
                    })
                  }
                  className="group relative rounded-2xl overflow-hidden border-[1.5px] border-slate-900/15 hover:border-slate-900 bg-slate-50 text-left transition-all cursor-pointer"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={shot.url}
                      alt={language === 'en' ? shot.captionEn : shot.captionVi}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3 bg-white flex items-center justify-between gap-2 border-t border-slate-200">
                    <span className="text-xs font-bold text-slate-800 line-clamp-1">
                      {language === 'en' ? shot.captionEn : shot.captionVi}
                    </span>
                    <ZoomIn className="w-4 h-4 text-slate-500 group-hover:text-slate-900 shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
