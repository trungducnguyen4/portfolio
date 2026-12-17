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
} from 'lucide-react';
import { Card, Chip, Separator, buttonVariants } from '@heroui/react';
import { GithubIcon } from '../Icons';
import { RichText } from '../RichText';
import { useLanguage } from '../../contexts/LanguageContext';
import type { ExamTrustSubScreen } from './ExamTrustScreenInScreen';
import { N8nWorkflowScreenInScreen } from './N8nWorkflowScreenInScreen';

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
    title: 'NetViet HR Pro & Enterprise AI Copilot',
    subtitle: 'Production SME ERP · 40+ Nhân sự · 7 Phòng ban · Cloudflare Workers + D1 SQLite ($0/tháng)',
    liveUrl: 'https://nexrall-hr-demo.netviettv-hr-manager.workers.dev/',
    liveLabelVi: 'Mở Live Demo NetViet HR',
    liveLabelEn: 'Open NetViet HR Demo',
    githubUrl: 'https://github.com/trungducnguyen4/nexrall-hr-manager---marketing',
    demoCredentials: 'Admin: admin / 123456 · Nhân viên (Chatbot): nhanvien / 123456',
    context: {
      vi: 'Doanh nghiệp Marketing 40+ nhân sự thuộc 7 phòng ban quản lý chấm công, đơn nghỉ phép, tính lương 51 cột và giao việc trên nhiều file Excel rời rạc — gây sai lệch kỳ công, tốn chi phí thuê VPS/IP tĩnh (~8.4 triệu/năm) và khó kiểm soát quyền xem dữ liệu lương nhạy cảm.',
      en: 'A 40+ person marketing agency across 7 departments managed attendance, leave, 51-column payroll, and tasks on scattered spreadsheets—causing payroll discrepancies, VPS/static-IP overhead, and salary exposure risks.',
    },
    goal: {
      vi: 'Số hóa trọn vẹn 12 phân hệ nhân sự & vận hành nội bộ (PWA Mobile + Desktop) với chi phí hạ tầng $0/tháng, tích hợp Trợ lý ảo AI Copilot gọi trực tiếp 24 công cụ nghiệp vụ kèm bảo mật phân quyền chặt ở tầng mã nguồn (Zero-Trust Tool-Layer RBAC).',
      en: 'Digitize 12 HR & operations modules (PWA Mobile + Desktop) at $0/month cloud cost, powered by an Enterprise AI Copilot with 24 native tools guarded by code-level Zero-Trust Tool-Layer RBAC.',
    },
    role: {
      vi: 'End-to-End Full-stack & AI Systems Developer — khảo sát trực tiếp Ban Giám đốc & phòng HCNS để chuẩn hóa nghiệp vụ; thiết kế kiến trúc Cloudflare Workers + D1 SQLite (85+ bảng) + Durable Objects, chấm công Radar GPS Haversine, công thức lương chuẩn hóa và Multi-Provider AI Gateway.',
      en: 'End-to-End Full-stack & AI Systems Developer — conducted stakeholder discovery with directors and HR; engineered Cloudflare Workers + D1 SQLite (85+ tables) + Durable Objects, Haversine GPS geofencing, payroll engine, and Multi-Provider AI Gateway.',
    },
    solution: {
      vi: '1) Hạ tầng Serverless 0đ trên Cloudflare Workers + D1 + R2, thay thế hoàn toàn máy chấm công Wifi IP tĩnh bằng Radar GPS bán kính 150m (VP HCM & Hà Nội). 2) Multi-Provider AI Gateway (Gemini / OpenAI / Workers AI) có Circuit Breaker 30s, Hybrid RAG (Vector + Keyword + RRF), SSE Streaming và kiểm tra JWT ở tầng thực thi Tool để chặn tuyệt đối Prompt Injection.',
      en: '1) Zero-cost Serverless stack on Cloudflare Workers + D1 + R2, replacing static-IP Wi-Fi attendance with 150m Haversine GPS radar (HCMC & Hanoi offices). 2) Multi-Provider AI Gateway (Gemini / OpenAI / Workers AI) with 30s Circuit Breaker, Hybrid RAG, SSE streaming, and code-level JWT Tool RBAC blocking Prompt Injection.',
    },
    diagramTitle: {
      vi: 'Sơ đồ kiến trúc Serverless $0 & Zero-Trust AI Copilot (NetViet HR Pro)',
      en: 'Zero-Cost Serverless & Zero-Trust AI Copilot Architecture (NetViet HR Pro)',
    },
    flowSteps: [
      {
        step: '01',
        titleVi: 'PWA Client (Mobile/Web)',
        titleEn: 'PWA Client (Mobile/Web)',
        detailVi: '12 phân hệ HR, Check-in GPS 1 chạm & Widget Chat SSE',
        detailEn: '12 HR modules, 1-tap GPS check-in & SSE Chat widget',
      },
      {
        step: '02',
        titleVi: 'Cloudflare Workers Edge',
        titleEn: 'Cloudflare Workers Edge',
        detailVi: 'REST API + Haversine Geofence 150m (Không cần VPS/IP tĩnh)',
        detailEn: 'REST API + 150m Haversine Geofence ($0 VPS/static IP)',
      },
      {
        step: '03',
        titleVi: 'Multi-Provider AI Gateway',
        titleEn: 'Multi-Provider AI Gateway',
        detailVi: 'Gemini / OpenAI / Workers AI + Circuit Breaker 30s + Hybrid RAG',
        detailEn: 'Gemini / OpenAI / Workers AI + 30s Circuit Breaker + Hybrid RAG',
      },
      {
        step: '04',
        titleVi: 'Tool-Layer RBAC Guard',
        titleEn: 'Tool-Layer RBAC Guard',
        detailVi: 'Xác thực JWT trước khi chạy 24 Tools — Chặn Prompt Injection (403)',
        detailEn: 'Verify JWT before 24 tools execute — Block Prompt Injection (403)',
      },
      {
        step: '05',
        titleVi: 'Cloudflare D1 & R2',
        titleEn: 'Cloudflare D1 & R2',
        detailVi: 'SQLite 85+ bảng, Audit Logs & Durable Objects Realtime',
        detailEn: '85+ table SQLite DB, Audit Logs & Realtime Durable Objects',
      },
    ],
    screenshots: [
      {
        url: '/images/netviet-hr-dashboard.png',
        captionVi: 'Trang chủ Tổng quan Vận hành & Bản đồ Radar Check-in GPS (HCM & Hà Nội)',
        captionEn: 'Operations Dashboard & Multi-Office GPS Check-in Radar (HCMC & Hanoi)',
      },
      {
        url: '/images/netviet-ai-copilot-chat.png',
        captionVi: 'Trợ lý ảo HR AI Copilot: Hybrid RAG, 24 Tools & Telemetry thực tế',
        captionEn: 'HR AI Copilot: Hybrid RAG, 24 Tools & Realtime Telemetry',
      },
      {
        url: '/images/netviet-lighthouse-perf.png',
        captionVi: 'Hiệu năng Production đạt Lighthouse Performance 99/100 (LCP 0.8s, TBT 0ms)',
        captionEn: 'Production Lighthouse Performance 99/100 (LCP 0.8s, TBT 0ms)',
      },
    ],
    metrics: [
      { labelVi: 'Nhân sự vận hành thực tế', labelEn: 'Active Production Users', value: '40+ users' },
      { labelVi: 'Chi phí hạ tầng Serverless', labelEn: 'Cloud Infra Cost', value: '$0/tháng' },
      { labelVi: 'Tiết kiệm chi phí cố định', labelEn: 'Annual Infra Savings', value: '8.4tr/năm' },
      { labelVi: 'Native AI Function Tools', labelEn: 'Native AI Tools', value: '24 tools' },
    ],
    techTags: ['Cloudflare Workers', 'D1 SQLite', 'Durable Objects', 'Hybrid RAG', 'Multi-Provider Gateway', 'Tool-Layer RBAC', 'Haversine GPS'],
  },
  {
    id: 'n8n-ats',
    anchorId: 'project-n8n-ats',
    number: '03',
    accent: 'purple',
    title: 'NetViet HR — AI Recruitment & Operations Automation (n8n)',
    subtitle: 'Zero-Touch ATS & Approval SLA · n8n Wait 24h/48h · Transitive Clustering · Gemini 2.0 Flash · Auto Attendance Sync',
    liveUrl: 'https://nexrall-hr-demo.netviettv-hr-manager.workers.dev/#/apply',
    liveLabelVi: 'Mở Cổng Ứng Tuyển (#/apply)',
    liveLabelEn: 'Open Apply Portal (#/apply)',
    githubUrl: 'https://github.com/trungducnguyen4/nexrall-hr-manager---marketing',
    context: {
      vi: 'Phòng HCNS nhận CV rải rác từ Gmail, TopCV và form tuyển dụng: mất 15–20 phút/hồ sơ để đọc lọc, dễ bỏ sót ứng viên nộp trùng nhiều lần bằng SĐT/Email khác nhau và có rủi ro gửi nhầm email. Song song đó, đơn nghỉ phép / OT / WFH thường bị quản lý quên duyệt quá hạn và phải cập nhật lại bảng chấm công thủ công cuối tháng.',
      en: 'HR received CVs across Gmail, TopCV, and web forms—spending 15–20 minutes per resume, struggling with repeat applicants using alternate emails/phones, and risking accidental emails. Meanwhile, Leave/OT/WFH approvals stalled without SLA alerts and required manual attendance sheet reconciliation.',
    },
    goal: {
      vi: 'Tự động hóa khép kín 24/7 cả hai trụ cột vận hành với chi phí $0/tháng: (1) Vòng đời tuyển dụng ATS (Gom cụm trùng lặp bắc cầu → AI sàng lọc & Automated Shortlisting → n8n Wait 24h Hard-Delete / Offer Letter → Auto-Onboard) và (2) Approval Auto-Escalation (n8n Wait 24h/48h) kèm Auto Attendance Sync.',
      en: 'Automate both HR pillars 24/7 at $0/month: (1) Full ATS lifecycle (Transitive Duplicate Clustering → AI Fit & Automated Shortlisting → n8n Wait 24h Hard-Delete / Offer → Auto-Onboard) and (2) Approval Auto-Escalation (n8n Wait 24h/48h) with Auto Attendance Calendar Sync.',
    },
    role: {
      vi: 'AI Automation Architect & Full-stack Engineer — tách bạch App (state, shadcn/ui table, Split-Screen Drawer 85%, RBAC, leave_balance_ledger) và n8n (AI bóc tách, n8n Wait 24h/48h timers, Gmail OAuth2); tự deploy n8n Docker trên Render 512MB + Supabase PostgreSQL + Cloudflare Cron Keep-Alive kèm bộ Unit/Integration tests đầy đủ.',
      en: 'AI Automation Architect & Full-stack Engineer — decoupled App ownership (state, shadcn/ui table, 85% Split-Screen Drawer, RBAC, ledger) from n8n orchestration (AI parsing, n8n Wait 24h/48h timers, Gmail OAuth2); self-hosted Dockerized n8n on Render 512MB + Supabase PG + Cron Keep-Alive with automated test suites.',
    },
    solution: {
      vi: '1) ATS & Clustering: Chuẩn hóa Email/SĐT (+84/09xx) chạy Transitive Duplicate Clustering gom cụm trùng bắc cầu (A-B-C), Automated Shortlisting theo quy tắc cứng & Fit Score (≥75 Shortlist, ≤40 hẹn n8n Wait 24h gửi mail từ chối & Hard-Delete), tích hợp 1-click Demo Auto-Fill trên #/apply và Auto-Onboard khi đồng ý Offer. 2) Approval SLA & Sync: Đơn Nghỉ phép / OT / WFH kích hoạt n8n Wait 24h/48h — sau 24h nhắc người duyệt, sau 48h tự Leo thang 48h lên HCNS / BGĐ; khi duyệt chốt tự động chạy Auto Attendance Sync (bỏ qua Chủ nhật, tự xóa cờ đi muộn) và ghi sổ cái phép năm.',
      en: '1) ATS & Clustering: Email/Phone normalization powers Transitive Duplicate Clustering (A-B-C adjacency), rule + AI Fit Automated Shortlisting (≥75 shortlist, ≤40 n8n Wait 24h reject + Hard-Delete), 1-click Demo Auto-Fill on #/apply, and Auto-Onboard. 2) Approval SLA & Sync: Leave/OT/WFH trigger n8n Wait 24h/48h (24h reminder → 48h escalation to HR/Directors), while approved leave runs Auto Attendance Calendar Sync (skipping Sundays, clearing late flags) with ledger accounting.',
    },
    diagramTitle: {
      vi: 'Sơ đồ Luồng Tự động hóa Tuyển dụng & Phê duyệt SLA (n8n + Gemini 2.0 Flash)',
      en: 'AI Recruitment & Approval SLA Automation Pipeline (n8n + Gemini 2.0 Flash)',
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
        url: '/images/netviet-approval-escalation-sync.png',
        captionVi: 'Approval Auto-Escalation (Leo thang 48h → HCNS/BGĐ) & Tự động đồng bộ bảng chấm công',
        captionEn: 'Approval Auto-Escalation (48h → HR/Exec) & Auto Attendance Calendar Sync',
      },
      {
        url: '/images/netviet-recruitment-duplicate-cluster.png',
        captionVi: 'Bảng Tuyển dụng shadcn/ui: Gom cụm ứng viên trùng SĐT/Email (Trùng SĐT · Cùng cụm) & bộ lọc Shortlist',
        captionEn: 'shadcn/ui Recruitment Table: Duplicate Applicant Clustering & Auto-Shortlist Filters',
      },
      {
        url: '/images/netviet-cloudflare-observatory.png',
        captionVi: 'Hạ tầng Cloudflare Workers & Cron Keep-Alive vận hành ổn định 24/7 ($0/tháng)',
        captionEn: 'Cloudflare Workers & Cron Keep-Alive running 24/7 at $0/month',
      },
    ],
    metrics: [
      { labelVi: 'Giảm thời gian sàng lọc CV', labelEn: 'CV Screening Reduced', value: '-80%' },
      { labelVi: 'Leo thang duyệt đơn tự động', labelEn: 'Auto-Escalation SLA', value: '24h / 48h' },
      { labelVi: 'Chi phí vận hành 24/7', labelEn: '24/7 Infra Cost', value: '$0/tháng' },
      { labelVi: 'Luồng tự động hóa n8n', labelEn: 'Active n8n Flows', value: '5+ Flows' },
    ],
    techTags: ['n8n Self-Host', 'Gemini 2.0 Flash', 'Gmail OAuth2', 'Render + Supabase PG', 'Cloudflare Cron', 'Anti-Misclick Guard'],
  },
];

interface InteractiveShowcaseSectionProps {
  activeProject?: ActiveDemoProject;
  examTrustScreen?: ExamTrustSubScreen;
  onSelectProject?: (project: ActiveDemoProject, subScreen?: ExamTrustSubScreen) => void;
  onOpenMediaModal?: (media: { type: 'video' | 'image'; url: string; title: string }) => void;
}

export const InteractiveShowcaseSection: React.FC<InteractiveShowcaseSectionProps> = ({
  onOpenMediaModal,
}) => {
  const { language, t } = useLanguage();

  const getAccentStyles = (accent: ProductCaseStudy['accent']) => {
    if (accent === 'teal') {
      return {
        borderTop: 'border-t-4 border-t-[#148296]',
        badgeBg: 'bg-teal-50 text-teal-800 border-teal-200',
        iconBox: 'bg-[#148296] text-white',
        stepBadge: 'bg-[#148296] text-white',
        btnPrimary: 'bg-[#148296] hover:bg-[#0f6d7e] text-white',
        metricText: 'text-[#0f6d7e]',
      };
    }
    if (accent === 'orange') {
      return {
        borderTop: 'border-t-4 border-t-[#EE4D2D]',
        badgeBg: 'bg-orange-50 text-[#c93b1d] border-orange-200',
        iconBox: 'bg-[#EE4D2D] text-white',
        stepBadge: 'bg-[#EE4D2D] text-white',
        btnPrimary: 'bg-[#EE4D2D] hover:bg-[#d84223] text-white',
        metricText: 'text-[#d84223]',
      };
    }
    return {
      borderTop: 'border-t-4 border-t-purple-600',
      badgeBg: 'bg-purple-50 text-purple-800 border-purple-200',
      iconBox: 'bg-purple-600 text-white',
      stepBadge: 'bg-purple-600 text-white',
      btnPrimary: 'bg-purple-600 hover:bg-purple-700 text-white',
      metricText: 'text-purple-700',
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
      className="scroll-mt-16 py-16 sm:py-20 relative bg-gradient-to-b from-white via-slate-50/90 to-slate-50/70 border-t border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="mb-3">
              <Chip
                variant="soft"
                color="danger"
                size="sm"
                className="px-3 py-1 text-xs font-bold bg-red-50 text-red-700 border border-red-200/70"
              >
                <FolderKanban className="w-3.5 h-3.5 text-red-600 mr-1.5 inline-block" />
                {language === 'en' ? '3 Flagship Product Case Studies' : '3 Dự án Tiêu biểu · Case Studies'}
              </Chip>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-zinc-950 tracking-[-0.025em]">
              {t('liveDemoTitle')}
            </h2>
            <p className="mt-2.5 text-zinc-600 text-sm sm:text-base leading-relaxed">
              {language === 'en'
                ? 'Each project is documented end-to-end: Context, Goal, Role & Contributions, Architecture Diagram & Solution, Live Demo / Visual Proofs, and Quantified Impact Metrics.'
                : 'Mỗi dự án được trình bày trọn vẹn theo cấu trúc Case Study: Bối cảnh, Mục tiêu, Vai trò & Đóng góp, Quy trình / Sơ đồ kiến trúc, Hình ảnh thực tế / Link Demo và Kết quả đo lường.'}
            </p>
          </div>

          {/* Quick Jump Pills to the 3 Projects (HeroUI buttonVariants) */}
          <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
            {PRODUCT_CASE_STUDIES.map((p) => (
              <a
                key={p.id}
                href={`#${p.anchorId}`}
                className={buttonVariants({
                  variant: 'tertiary',
                  size: 'sm',
                  className:
                    'rounded-xl h-8 px-3 bg-white border border-zinc-200 hover:border-red-300 hover:text-red-600 text-xs font-semibold text-zinc-700',
                })}
              >
                <span className="font-mono text-[10px] text-red-600 font-black">{p.number}</span>
                <span>
                  {p.id === 'examtrust'
                    ? 'ExamTrust'
                    : p.id === 'netviet'
                      ? 'NetViet HR Pro'
                      : 'AI Recruitment & n8n'}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* 3 Stacked Full Case Studies (HeroUI Cards) */}
        <div className="space-y-8">
          {PRODUCT_CASE_STUDIES.map((project) => {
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
                            {language === 'en' ? `PROJECT ${project.number}` : `DỰ ÁN ${project.number}`}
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
                          className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col justify-center"
                        >
                          <div className={`text-xl sm:text-2xl font-black font-mono ${styles.metricText}`}>
                            {m.value}
                          </div>
                          <div className="text-xs font-semibold text-slate-600 mt-0.5">
                            {language === 'en' ? m.labelEn : m.labelVi}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3. Bối cảnh, Mục tiêu, Vai trò & Đóng góp, Quy trình / Giải pháp */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-1.5">
                      <div className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        {language === 'en' ? 'Context & Problem' : 'Bối cảnh & Bài toán'}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        <RichText text={language === 'en' ? project.context.en : project.context.vi} />
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-1.5">
                      <div className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Target className="w-4 h-4 text-blue-600 shrink-0" />
                        {language === 'en' ? 'Objective' : 'Mục tiêu'}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        <RichText text={language === 'en' ? project.goal.en : project.goal.vi} />
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-1.5">
                      <div className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                        {language === 'en' ? 'Role & Contributions' : 'Vai trò & Đóng góp'}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        <RichText text={language === 'en' ? project.role.en : project.role.vi} />
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-1.5">
                      <div className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-indigo-600 shrink-0" />
                        {language === 'en' ? 'Process & Solution' : 'Quy trình / Giải pháp'}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        <RichText text={language === 'en' ? project.solution.en : project.solution.vi} />
                      </p>
                    </div>
                  </div>

                  {/* 4. Sơ đồ mô tả Kiến trúc & Luồng xử lý (n8n dùng Interactive Flow Canvas) */}
                  {project.id === 'n8n-ats' ? (
                    <div className="rounded-2xl overflow-hidden border border-zinc-200/90 shadow-2xs bg-white">
                      <N8nWorkflowScreenInScreen />
                    </div>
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
        </div>
      </div>
    </section>
  );
};
