import React, { useState, useEffect } from 'react';
import {
  Play,
  RotateCcw,
  CheckCircle2,
  Terminal,
  Cpu,
  ShieldCheck,
  Sparkles,
  GitBranch,
  Layers,
  Eye,
  Database,
  Wrench,
  ArrowRight,
  Zap,
  Clock,
  BookOpen,
  FileWarning,
  CopyCheck,
  Keyboard,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

type VisualizerTab = 'compare' | 'pipeline' | 'langgraph' | 'providers';

interface PipelineNode {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  icon: React.ReactNode;
  ms: number;
  summaryVi: string;
  summaryEn: string;
  json: Record<string, unknown>;
}

const NestLogo = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#E0234E" />
    <path d="M8 16V8l8 8V8" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

const RedisLogo = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
    <polygon points="12,3 22,8 12,13 2,8" fill="#DC382D" />
    <polygon points="2,12 12,17 22,12 22,14.5 12,19.5 2,14.5" fill="#A41E11" />
    <polygon points="2,16 12,21 22,16 22,18 12,23 2,18" fill="#7A130B" />
  </svg>
);

const GeminiLogo = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
    <defs>
      <linearGradient id="et-gem-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="50%" stopColor="#8B5CF6" />
        <stop offset="100%" stopColor="#EA4335" />
      </linearGradient>
    </defs>
    <path d="M12 2c.4 5.2 4.8 9.6 10 10-5.2.4-9.6 4.8-10 10-.4-5.2-4.8-9.6-10-10 5.2-.4 9.6-4.8 10-10Z" fill="url(#et-gem-grad)" />
  </svg>
);

const PIPELINE_NODES: PipelineNode[] = [
  {
    id: 'api',
    label: 'NestJS API',
    sub: 'Enqueue AI Job',
    x: 24,
    y: 96,
    icon: <NestLogo />,
    ms: 18,
    summaryVi: 'Controller nhận yêu cầu từ giảng viên, kiểm tra RBAC & đẩy job vào queue không chặn HTTP.',
    summaryEn: 'Controller validates RBAC and enqueues the job without blocking the Node.js event loop.',
    json: { endpoint: 'POST /ai-generation-jobs', queue: 'ai-generation', status: 'QUEUED', task: 'exam-questions' },
  },
  {
    id: 'redis',
    label: 'BullMQ / Redis',
    sub: 'concurrency: 5',
    x: 170,
    y: 96,
    icon: <RedisLogo />,
    ms: 12,
    summaryVi: 'Worker độc lập (ai-worker.ts) tiêu thụ job song song qua Redis Queue (concurrency: 5).',
    summaryEn: 'Decoupled worker (ai-worker.ts) processes jobs concurrently from Redis queue (concurrency: 5).',
    json: { processor: '@Processor("ai-generation")', concurrency: 5, worker: 'BE/src/ai-worker.ts', attempts: 3 },
  },
  {
    id: 'router',
    label: 'Multi-LLM Router',
    sub: '5 Providers + Fallback',
    x: 316,
    y: 96,
    icon: <GeminiLogo />,
    ms: 680,
    summaryVi: 'Điều phối linh hoạt giữa Google Gemini, DeepSeek, OpenRouter, NVIDIA & Ollama self-hosted.',
    summaryEn: 'Hot-switchable routing across Gemini, DeepSeek, OpenRouter, NVIDIA & self-hosted Ollama.',
    json: { switchable: ['openrouter', 'deepseek', 'google'], local: 'ollama (gemma3:4b)', fallback: 'active' },
  },
  {
    id: 'repair',
    label: 'JSON & Guardrails',
    sub: 'jsonrepair + Topic',
    x: 462,
    y: 96,
    icon: <Wrench className="w-6 h-6 text-[#5b7f95]" />,
    ms: 14,
    summaryVi: 'Tự động sửa lỗi JSON sinh ra từ LLM bằng jsonrepair & kiểm tra lệch chủ đề bằng TopicGuardrailsService.',
    summaryEn: 'Self-heals malformed LLM JSON with jsonrepair and enforces scope via TopicGuardrailsService.',
    json: { json_repaired: true, schema_valid: true, topic_guardrail: 'PASS' },
  },
  {
    id: 'embed',
    label: 'Vector Dedup',
    sub: 'Cosine < 50ms',
    x: 608,
    y: 36,
    icon: <Database className="w-6 h-6 text-[#6c5c8a]" />,
    ms: 42,
    summaryVi: 'EmbeddingService tính Cosine Similarity (< 50ms) phát hiện câu hỏi trùng lặp thay vì gọi LLM tuần tự O(N·M).',
    summaryEn: 'EmbeddingService runs Cosine Similarity (< 50ms), replacing O(N·M) sequential LLM comparisons.',
    json: { service: 'EmbeddingService', similarity_threshold: 0.86, duplicates_found: 0, latency_ms: 42 },
  },
  {
    id: 'vision',
    label: 'Vision Worker',
    sub: 'Ollama Webcam',
    x: 608,
    y: 162,
    icon: <Eye className="w-6 h-6 text-[#7c9eb2]" />,
    ms: 510,
    summaryVi: 'Phân tích ảnh webcam chu kỳ bằng Ollama Vision model self-hosted để gắn cờ tín hiệu (privacy-first).',
    summaryEn: 'Self-hosted Ollama Vision analyzes periodic webcam frames into objective integrity signals.',
    json: { task: 'proctoring-evidence', engine: 'ollama-vision', mode: 'human-in-the-loop', auto_fail: false },
  },
  {
    id: 'gate',
    label: 'Lecturer Gate',
    sub: 'Human-in-the-Loop',
    x: 758,
    y: 96,
    icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
    ms: 9,
    summaryVi: 'Giảng viên duyệt/chỉnh sửa AI Diff trước khi lưu chính thức vào Ngân hàng câu hỏi (versioned).',
    summaryEn: 'Lecturer reviews and approves AI diff proposals before saving into the versioned question bank.',
    json: { approval_required: true, question_bank_versioned: true, telemetry_logged: true },
  },
];

const PIPELINE_EDGES: [string, string][] = [
  ['api', 'redis'],
  ['redis', 'router'],
  ['router', 'repair'],
  ['repair', 'embed'],
  ['repair', 'vision'],
  ['embed', 'gate'],
  ['vision', 'gate'],
];

const LANGGRAPH_NODES = [
  {
    id: 'architect',
    label: '1. Architect Node',
    file: 'architect.node.ts',
    descVi: 'Lập ma trận đề thi theo chuẩn đầu ra, chủ đề và thang độ khó Bloom.',
    descEn: 'Plans the exam blueprint aligned with learning outcomes, topics, and Bloom taxonomy.',
    color: '#7c9eb2',
  },
  {
    id: 'simulator',
    label: '2. Student Simulator',
    file: 'student-simulator.node.ts',
    descVi: 'Giả lập sinh viên làm thử đề để phát hiện câu hỏi mơ hồ, bẫy nhiễu kém hoặc quá khó.',
    descEn: 'Simulates student attempts to spot ambiguous stems, weak distractors, or skewed difficulty.',
    color: '#9f8fb8',
  },
  {
    id: 'judge',
    label: '3. Rubric Judge Node',
    file: 'rubric-judge.node.ts',
    descVi: 'LLM-as-a-Judge chấm từng câu hỏi theo rubric chất lượng học thuật & giải thích lỗi.',
    descEn: 'LLM-as-a-Judge scores every question against academic quality rubrics with reasoning.',
    color: '#688ca2',
  },
  {
    id: 'synth',
    label: '4. Synthesizer Node',
    file: 'synthesizer.node.ts',
    descVi: 'Tổng hợp báo cáo kiểm định cuối cùng & đề xuất AI Diff để giảng viên phê duyệt.',
    descEn: 'Compiles the final audit report and actionable AI Diff proposals for lecturer approval.',
    color: '#5b8a72',
  },
];

const PROVIDERS = [
  { name: 'Google Gemini', role: 'Primary Cloud LLM', note: 'Fast structured output & Vietnamese fluency', badge: 'Switchable', accent: '#4285F4', abbr: 'G' },
  { name: 'DeepSeek', role: 'Reasoning LLM', note: 'Strong STEM & algorithmic question authoring', badge: 'Switchable', accent: '#4F46E5', abbr: 'DS' },
  { name: 'OpenRouter', role: 'Model Aggregator', note: 'nemotron-3-ultra-550b:free fallback routing', badge: 'Fallback', accent: '#7c9eb2', abbr: 'OR' },
  { name: 'NVIDIA NIM', role: 'High-Throughput API', note: 'z-ai/glm-5.2 configurable enterprise endpoint', badge: 'Optional', accent: '#76B900', abbr: 'NV' },
  { name: 'Ollama (Local)', role: 'Text + Vision Worker', note: 'gemma3:4b + privacy-first webcam analysis', badge: 'Self-Hosted', accent: '#334155', abbr: 'OL' },
];

const AI_TASK_GROUPS = [
  {
    group: 'Generation',
    color: '#4a6b82',
    tasks: ['single-question', 'exam-questions', 'draft-section'],
  },
  {
    group: 'Quality & Audit',
    color: '#6c5c8a',
    tasks: ['exam-quality-review', 'question-improvement', 'autonomous-exam-audit'],
  },
  {
    group: 'Integrity, Vision & Dedup',
    color: '#3f7358',
    tasks: ['exam-risk-assessment', 'proctoring-evidence', 'question-duplicate-analysis'],
  },
];

const TRADITIONAL_STEPS = [
  {
    step: '01',
    icon: BookOpen,
    titleVi: 'Rà ngân hàng cũ / đọc lại giáo án',
    titleEn: 'Reuse past bank / re-read syllabus',
    descVi: 'Môn cũ thì gom từ Word/Excel tích lũy qua nhiều kỳ; môn mới phải lật PDF/slide từ đầu.',
    descEn: 'Reuse accumulated Word/Excel banks for old courses, or read PDFs from scratch for new ones.',
    time: '~45p',
  },
  {
    step: '02',
    icon: Layers,
    titleVi: 'Cân đối ma trận & độ khó Bloom',
    titleEn: 'Balance matrix & Bloom level',
    descVi: 'Tự chọn câu giữa các mức Nhớ / Hiểu / Vận dụng — khó biết câu cũ còn chuẩn hay quá dễ.',
    descEn: 'Manually balance Recall/Understand/Apply without data on whether past items stay effective.',
    time: '~20p',
  },
  {
    step: '03',
    icon: FileWarning,
    titleVi: 'Sửa tay / viết biến thể chống lộ đề',
    titleEn: 'Manually rewrite variants',
    descVi: 'Ngân hàng dùng lặp dễ bị sinh viên truyền tay; phải tự nghĩ ngữ cảnh và đáp án nhiễu mới.',
    descEn: 'Reused questions leak across cohorts; writing fresh distractors by hand takes time.',
    time: '~65p',
  },
  {
    step: '04',
    icon: CopyCheck,
    titleVi: 'So sánh trùng lặp bằng mắt',
    titleEn: 'Check duplicates by eye',
    descVi: 'Kho đề tích lũy nhiều năm rời rạc, khó phát hiện hết câu hỏi gần giống về ngữ nghĩa.',
    descEn: 'Scattered multi-year banks hide semantically duplicated questions.',
    time: '~25p',
  },
  {
    step: '05',
    icon: Keyboard,
    titleVi: 'Nhập liệu & chỉnh format lặp lại',
    titleEn: 'Manual formatting & entry',
    descVi: 'Copy-paste lên Word / LMS, thiếu lịch sử phiên bản và dữ liệu đo chất lượng sau thi.',
    descEn: 'Copy-paste into Word/LMS without version history or post-exam item analytics.',
    time: '~25p',
  },
];

const AI_AUTHORING_STEPS = [
  {
    step: '01',
    icon: BookOpen,
    titleVi: 'Import kho đề cũ hoặc giáo trình mới',
    titleEn: 'Import existing bank or new PDF',
    descVi: 'Giữ nguyên tài sản câu hỏi giảng viên đã tích lũy, hoặc tự chunk tài liệu cho chương mới.',
    descEn: 'Keep lecturers’ existing banks intact, or auto-chunk new syllabus documents.',
    time: '~1p',
  },
  {
    step: '02',
    icon: Cpu,
    titleVi: 'Sinh biến thể & nháp đề chuẩn Bloom',
    titleEn: 'Generate variants & Bloom drafts',
    descVi: 'AI Worker (BullMQ + Redis) tạo câu mới cho môn mới hoặc viết lại biến thể chống lộ đề.',
    descEn: 'BullMQ + Redis worker drafts new items or creates anti-leakage variants.',
    time: '~12p',
  },
  {
    step: '03',
    icon: Wrench,
    titleVi: 'Tự sửa lỗi & kiểm định bằng dữ liệu',
    titleEn: 'jsonrepair & analytics refinement',
    descVi: 'Chặn lệch chủ đề và dùng dữ liệu sau thi (độ phân biệt, tỉ lệ sai) để gợi ý sửa câu yếu.',
    descEn: 'Blocks off-topic output and flags weak items using post-exam discrimination metrics.',
    time: '< 1p',
  },
  {
    step: '04',
    icon: Database,
    titleVi: 'Vector Dedup toàn kho (< 50ms)',
    titleEn: 'Vector Cosine Dedup (< 50ms)',
    descVi: 'EmbeddingService quét trùng nghĩa xuyên suốt cả câu hỏi cũ nhiều năm lẫn câu AI mới tạo.',
    descEn: 'EmbeddingService catches near-duplicates across both legacy and newly drafted items.',
    time: '< 1p',
  },
  {
    step: '05',
    icon: ShieldCheck,
    titleVi: 'Giảng viên duyệt AI Diff & versioning',
    titleEn: 'Lecturer approves AI Diff & versions',
    descVi: 'Giảng viên giữ 100% quyền chọn/sửa/duyệt trước khi lưu thành ngân hàng đề sống có version.',
    descEn: 'Lecturers retain 100% approval control before saving to a versioned living bank.',
    time: '~30p',
  },
];

const NODE_SIZE = 58;

export const ExamTrustAiServiceVisualizer: React.FC = () => {
  const { language } = useLanguage();
  const [tab, setTab] = useState<VisualizerTab>('compare');
  const [selectedId, setSelectedId] = useState<string>('router');
  const [runIdx, setRunIdx] = useState<number>(PIPELINE_NODES.length);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const runOrder = ['api', 'redis', 'router', 'repair', 'embed', 'vision', 'gate'];

  useEffect(() => {
    if (!isRunning) return;
    const timer = setTimeout(() => {
      const next = runIdx + 1;
      if (next >= runOrder.length) {
        setIsRunning(false);
        setRunIdx(runOrder.length);
        setSelectedId('gate');
      } else {
        setRunIdx(next);
        setSelectedId(runOrder[next]);
      }
    }, 650);
    return () => clearTimeout(timer);
  }, [isRunning, runIdx]);

  const handleRun = () => {
    setTab('pipeline');
    setRunIdx(0);
    setSelectedId(runOrder[0]);
    setIsRunning(true);
  };

  const visited = new Set(runOrder.slice(0, runIdx + 1));
  const selectedNode = PIPELINE_NODES.find((n) => n.id === selectedId) || PIPELINE_NODES[2];

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-2xs">
      {/* Header */}
      <div className="px-4 py-3 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#edf3f7] text-[#456072] border border-[#c3d6e3] text-[11px] font-mono font-bold">
            <Cpu className="w-3.5 h-3.5 text-[#7c9eb2]" />
            ExamTrust AI Service
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 fx-twinkle" />
            9 Queue Tasks · 5 Providers
          </span>
        </div>

        <button
          type="button"
          onClick={handleRun}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#7c9eb2] hover:bg-[#688ca2] text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
        >
          {isRunning ? <RotateCcw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-white" />}
          <span>{language === 'en' ? 'Simulate AI Pipeline' : 'Chạy mô phỏng AI Service'}</span>
        </button>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="px-4 py-2 bg-[#f7fafc] border-b border-slate-200 flex items-center gap-2 overflow-x-auto">
        {[
          { id: 'compare', icon: Clock, labelVi: '1. Truyền thống vs AI', labelEn: '1. Traditional vs AI' },
          { id: 'pipeline', icon: Layers, labelVi: '2. Async AI Pipeline', labelEn: '2. Async AI Pipeline' },
          { id: 'langgraph', icon: GitBranch, labelVi: '3. LangGraph Exam Audit', labelEn: '3. LangGraph Exam Audit' },
          { id: 'providers', icon: Sparkles, labelVi: '4. 5 Providers & 9 Tasks', labelEn: '4. 5 Providers & 9 Tasks' },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as VisualizerTab)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border shrink-0 transition-all cursor-pointer ${
                active
                  ? 'bg-white text-[#2d3748] border-[#7c9eb2] shadow-2xs fx-pop'
                  : 'bg-transparent text-[#718096] border-transparent hover:bg-white/70 hover:text-[#2d3748]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 text-[#7c9eb2]" />
              <span>{language === 'en' ? item.labelEn : item.labelVi}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Traditional vs AI Question Authoring Flow */}
      {tab === 'compare' && (
        <div className="fx-rise p-5 sm:p-6 bg-gradient-to-br from-[#f8fbff] via-white to-[#f6f9f7]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
            {/* LEFT: Traditional Manual Flow */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200/80">
                  <div>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-700 uppercase tracking-wider">
                      {language === 'en' ? 'Traditional Flow' : 'Quy trình truyền thống'}
                    </span>
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-800 mt-1">
                      {language === 'en' ? 'Manual Question Authoring' : 'Soạn câu hỏi thủ công'}
                    </h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-xs font-mono font-bold shrink-0">
                    ~180p / 60 câu
                  </span>
                </div>

                <div className="space-y-2.5">
                  {TRADITIONAL_STEPS.map((s) => {
                    const Icon = s.icon;
                    return (
                      <div key={s.step} className="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200/80">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-slate-800">
                              {s.step}. {language === 'en' ? s.titleEn : s.titleVi}
                            </span>
                            <span className="text-[10px] font-mono font-bold text-slate-500 shrink-0">{s.time}</span>
                          </div>
                          <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5">
                            {language === 'en' ? s.descEn : s.descVi}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="px-3.5 py-2.5 rounded-xl bg-amber-50/80 border border-amber-200/80 text-[11px] font-semibold text-amber-900">
                {language === 'en'
                  ? 'Pain points: Reused banks leak across cohorts, scattered files hide duplicates, and weak items go unnoticed.'
                  : 'Hạn chế: Đề cũ dùng lặp dễ lộ đề, khó lọc trùng nghĩa trong kho nhiều năm, và thiếu dữ liệu sửa câu hỏi yếu.'}
              </div>
            </div>

            {/* RIGHT: AI-Assisted Flow (ExamTrust) */}
            <div className="rounded-2xl border border-[#7c9eb2]/60 bg-gradient-to-br from-[#edf3f7]/80 via-white to-[#f0fdf4]/70 p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-sm">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#c3d6e3]/70">
                  <div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#7c9eb2] text-white uppercase tracking-wider">
                      <Sparkles className="w-3 h-3" />
                      {language === 'en' ? 'ExamTrust AI Flow' : 'Quy trình AI · ExamTrust'}
                    </span>
                    <h4 className="text-sm sm:text-base font-extrabold text-[#253540] mt-1">
                      {language === 'en' ? 'AI-Assisted Authoring & Review' : 'Soạn câu hỏi bằng AI có kiểm duyệt'}
                    </h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-mono font-bold shrink-0">
                    ~45p (-75%)
                  </span>
                </div>

                <div className="space-y-2.5">
                  {AI_AUTHORING_STEPS.map((s) => {
                    const Icon = s.icon;
                    return (
                      <div key={s.step} className="fx-sheen flex items-start gap-3 p-3 rounded-xl bg-white border border-[#c3d6e3]/80 shadow-2xs">
                        <div className="w-8 h-8 rounded-lg bg-[#edf3f7] text-[#4a6b82] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#253540]">
                              {s.step}. {language === 'en' ? s.titleEn : s.titleVi}
                            </span>
                            <span className="text-[10px] font-mono font-bold text-emerald-700 shrink-0">{s.time}</span>
                          </div>
                          <p className="text-[11px] text-[#4a5568] leading-relaxed mt-0.5">
                            {language === 'en' ? s.descEn : s.descVi}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50/90 border border-emerald-200 text-[11px] font-semibold text-emerald-900 flex items-center justify-between gap-2">
                <span>
                  {language === 'en'
                    ? 'Turns static question banks into living, versioned banks — lecturers keep 100% final approval.'
                    : 'Biến kho đề tĩnh thành kho đề sống có kiểm định — giảng viên vẫn giữ 100% quyền duyệt cuối.'}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white border border-emerald-200 font-mono text-[10px] font-bold text-emerald-700 shrink-0">
                  -75%
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Interactive Pure-White Pipeline Canvas */}
      {tab === 'pipeline' && (
        <>
          <div className="w-full overflow-x-auto p-5 bg-white">
            <div className="relative mx-auto" style={{ width: '860px', height: '260px' }}>
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {PIPELINE_EDGES.map(([fromId, toId], idx) => {
                  const a = PIPELINE_NODES.find((n) => n.id === fromId);
                  const b = PIPELINE_NODES.find((n) => n.id === toId);
                  if (!a || !b) return null;
                  const x1 = a.x + NODE_SIZE;
                  const y1 = a.y + NODE_SIZE / 2;
                  const x2 = b.x;
                  const y2 = b.y + NODE_SIZE / 2;
                  const mx = (x1 + x2) / 2;
                  const active = visited.has(fromId) && visited.has(toId);
                  return (
                    <g key={idx}>
                      <path
                        d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                        fill="none"
                        stroke={active ? '#10B981' : '#94A3B8'}
                        strokeWidth={active ? 2.4 : 1.5}
                        strokeDasharray={active ? '6 3' : undefined}
                        className={active ? 'fx-edge-flow' : undefined}
                      />
                      <circle cx={x1} cy={y1} r={3.5} fill={active ? '#10B981' : '#94A3B8'} />
                      <circle cx={x2} cy={y2} r={3.5} fill={active ? '#10B981' : '#94A3B8'} />
                    </g>
                  );
                })}
              </svg>

              {PIPELINE_NODES.map((node) => {
                const isVisited = visited.has(node.id);
                const isSelected = selectedId === node.id;
                return (
                  <div
                    key={node.id}
                    style={{ left: `${node.x}px`, top: `${node.y}px`, width: `${NODE_SIZE}px` }}
                    className="absolute flex flex-col items-center"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      style={{ width: `${NODE_SIZE}px`, height: `${NODE_SIZE}px` }}
                      className={`relative rounded-[14px] flex items-center justify-center border bg-white transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#7c9eb2] ring-2 ring-[#7c9eb2]/30 shadow-md z-10'
                          : isVisited
                            ? 'border-emerald-500 shadow-sm hover:shadow-md'
                            : 'border-slate-300 opacity-70 hover:opacity-100'
                      }`}
                    >
                      {node.icon}
                      {isVisited && (
                        <span className="fx-pop absolute -top-2 -right-2 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-mono font-bold shadow-xs">
                          <CheckCircle2 className="w-2.5 h-2.5" />
                          {node.ms}
                        </span>
                      )}
                    </button>
                    <div className="mt-1.5 text-center w-[116px] pointer-events-none">
                      <div className="text-[11px] font-bold text-slate-800 leading-tight truncate">{node.label}</div>
                      <div className="text-[9.5px] text-slate-400 leading-tight truncate">{node.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Node Inspector */}
          <div className="bg-[#f7fafc] border-t border-slate-200 p-4">
            <div key={selectedNode.id} className="fx-rise grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-6 space-y-2">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#7c9eb2]" />
                  <span className="text-xs font-bold text-slate-900">{selectedNode.label}</span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-mono font-bold">
                    {selectedNode.ms}ms
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed bg-white p-3 rounded-xl border border-slate-200">
                  {language === 'en' ? selectedNode.summaryEn : selectedNode.summaryVi}
                </p>
              </div>
              <div className="lg:col-span-6">
                <pre className="p-3 rounded-xl bg-white border border-slate-200 text-[11px] font-mono text-slate-800 overflow-x-auto leading-relaxed">
                  {JSON.stringify(selectedNode.json, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Tab 2: LangGraph Multi-Agent Exam Audit */}
      {tab === 'langgraph' && (
        <div className="fx-rise p-5 sm:p-6 space-y-5 bg-gradient-to-br from-[#f8fbff] via-white to-[#f6f3fb]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7c9eb2] to-[#9f8fb8] text-white flex items-center justify-center shadow-xs">
                <GitBranch className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#2d3748]">
                {language === 'en'
                  ? 'Autonomous Exam Audit — 4-Node LangGraph Pipeline'
                  : 'Autonomous Exam Audit — Luồng đa tác nhân LangGraph (4 node)'}
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[10.5px] font-mono font-semibold text-[#5b7f95] shadow-2xs">
              BE/src/ai/langgraph/exam-audit.graph.ts
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {LANGGRAPH_NODES.map((n, idx) => (
              <div key={n.id} className="relative flex items-stretch">
                <div
                  className="fx-rise fx-sheen flex-1 p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-3 overflow-hidden"
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: n.color }} />
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold text-white shadow-2xs"
                        style={{ backgroundColor: n.color }}
                      >
                        NODE 0{idx + 1}
                      </span>
                      {idx < LANGGRAPH_NODES.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-slate-400 hidden lg:block" />
                      )}
                    </div>
                    <div className="text-sm font-extrabold text-[#253540]">{n.label}</div>
                    <p className="text-xs text-[#4a5568] leading-relaxed">
                      {language === 'en' ? n.descEn : n.descVi}
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-slate-100 text-[10px] font-mono font-semibold text-[#5b7f95] truncate">
                    {n.file}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white border border-[#c3d6e3]/80 text-xs text-[#364c5b] shadow-2xs">
            <span className="inline-flex items-center gap-2 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              {language === 'en'
                ? 'StateGraph checkpointed with Rubric Scoring → AI Diff Proposals → Lecturer Approval Gate'
                : 'StateGraph có chấm điểm Rubric → Đề xuất chỉnh sửa AI Diff → Chờ Giảng viên phê duyệt'}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono text-[10.5px] font-bold">
              Human-in-the-Loop
            </span>
          </div>
        </div>
      )}

      {/* Tab 3: 5 Providers & 9 Queue Task Types */}
      {tab === 'providers' && (
        <div className="fx-rise p-5 sm:p-6 space-y-5 bg-gradient-to-br from-[#f8fbff] via-white to-[#f6f9f7]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {PROVIDERS.map((p, idx) => (
              <div
                key={p.name}
                className="fx-rise fx-sheen relative p-4 rounded-2xl border border-slate-200/90 bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all space-y-2 overflow-hidden"
                style={{ animationDelay: `${idx * 60}ms` }}
              >
                <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: p.accent }} />
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span
                    className="w-8 h-8 rounded-xl text-white font-mono text-xs font-black flex items-center justify-center shadow-xs shrink-0"
                    style={{ backgroundColor: p.accent }}
                  >
                    {p.abbr}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-[#edf3f7] text-[#364c5b] border border-[#c3d6e3]">
                    {p.badge}
                  </span>
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-extrabold text-[#253540]">{p.name}</div>
                  <div className="text-[11px] font-bold text-[#5b7f95]">{p.role}</div>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">{p.note}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#364c5b]">
              <Zap className="w-3.5 h-3.5 text-[#7c9eb2]" />
              {language === 'en'
                ? '9 Real Worker Task Types (AiTaskType · ai-generation.processor.ts)'
                : '9 loại tác vụ AI thực tế trong Worker (AiTaskType · ai-generation.processor.ts)'}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {AI_TASK_GROUPS.map((g) => (
                <div key={g.group} className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold" style={{ color: g.color }}>
                      {g.group}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-400">
                      {g.tasks.length} tasks
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {g.tasks.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-[#f4f7fa] text-[#253540] border border-[#c3d6e3] text-[10.5px] font-mono font-semibold hover:border-[#7c9eb2] hover:bg-[#edf3f7] transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
