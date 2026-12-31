import React, { useState } from 'react';
import {
  FileText,
  Link2,
  ClipboardCheck,
  Sparkles,
  Mail,
  RotateCw,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface EvidenceItem {
  id: number;
  title: string;
  tag: string;
  quote: string;
  reason: string;
}

const AI_EVIDENCE_ITEMS: EvidenceItem[] = [
  {
    id: 1,
    title: 'Kỹ năng khớp JD',
    tag: 'Khớp JD',
    quote: '"TECHNICAL SKILLS • Programming languages: TypeScript, JavaScript, Java, Python, SQL"',
    reason: 'Xuất hiện kỹ năng "Python" theo yêu cầu vị trí Ai enginner.',
  },
  {
    id: 2,
    title: 'Kỹ năng khớp JD',
    tag: 'Khớp JD',
    quote: '"validation, automated JSON self-healing, and LLM-as-a-Judge evaluators to achieve high generation reliability."',
    reason: 'Xuất hiện kỹ năng "LLM" theo yêu cầu vị trí Ai enginner.',
  },
  {
    id: 3,
    title: 'Kỹ năng khớp JD',
    tag: 'Khớp JD',
    quote: '"integration, RAG, embeddings, semantic search, structured outputs, AI evaluation, workflow automation (n8n)"',
    reason: 'Xuất hiện kỹ năng "RAG" theo yêu cầu vị trí Ai enginner.',
  },
  {
    id: 4,
    title: 'Kinh nghiệm thực chiến',
    tag: 'Khớp JD',
    quote: '"extraction (education status, hands-on experience, fit scoring) to automate candidate shortlisting, Union-Find duplicate"',
    reason: 'Minh chứng kinh nghiệm làm việc liên quan.',
  },
  {
    id: 5,
    title: 'Kết quả & Dự án',
    tag: 'Khớp JD',
    quote: '"• Designed and deployed GPS-based multi-location attendance APIs using Cloudflare Workers, eliminating the need for"',
    reason: 'Giải pháp GPS tối ưu chi phí SME ($0/tháng) đã vận hành thực tế.',
  },
];

const MATCHED_SKILLS = [
  'Python',
  'TypeScript',
  'JavaScript',
  'SQL / CSDL quan hệ',
  'LLM / RAG / Agent',
  'Docker / Git',
];

const MISSING_SKILLS = [
  'Vector Database',
  'PyTorch',
  'TensorFlow / Keras',
  'NLP / BERT / HuggingFace',
  'Computer Vision / YOLO / OpenCV',
  'Pandas / NumPy / Scikit-learn',
];

const RADAR_AXES = [
  { label: 'Kỹ năng', score: 0.78 },
  { label: 'Thực chiến', score: 0.85 },
  { label: 'Thâm niên', score: 0.62 },
  { label: 'Chuyên môn', score: 0.82 },
  { label: 'Vị trí', score: 0.76 },
  { label: 'Ngân sách', score: 0.88 },
  { label: 'Học vấn', score: 0.80 },
  { label: 'Khu vực', score: 0.90 },
];

export const NetVietCvScannerDemo: React.FC = () => {
  const { language } = useLanguage();
  const [activeEvidence, setActiveEvidence] = useState<number | null>(5);
  const [isScanning, setIsScanning] = useState(false);

  const handleRescan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setActiveEvidence(1);
    setTimeout(() => setActiveEvidence(2), 280);
    setTimeout(() => setActiveEvidence(3), 560);
    setTimeout(() => setActiveEvidence(4), 840);
    setTimeout(() => {
      setActiveEvidence(5);
      setIsScanning(false);
    }, 1150);
  };

  // Compute 8-axis radar polygon coordinates
  const cx = 110;
  const cy = 96;
  const maxR = 64;
  const getPoint = (idx: number, ratio: number) => {
    const angle = (Math.PI * 2 * idx) / RADAR_AXES.length - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const dataPolygon = RADAR_AXES.map((a, i) => {
    const pt = getPoint(i, a.score);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(' ');

  const highlightBoxClass = (id: number) => {
    const isActive = activeEvidence === id;
    return `relative rounded px-1.5 py-0.5 transition-all duration-200 cursor-pointer border ${
      isActive
        ? 'bg-emerald-100/90 border-[#10b981] ring-2 ring-[#f97316]/60 shadow-xs'
        : 'bg-emerald-50/75 border-emerald-500/75 hover:bg-emerald-100/80'
    }`;
  };

  const badgeNumClass = (id: number) =>
    `inline-flex items-center justify-center w-4 h-4 rounded-sm text-[9px] font-black text-white mr-1 align-middle transition-transform ${
      activeEvidence === id ? 'bg-[#ea580c] scale-110' : 'bg-[#10b981]'
    }`;

  return (
    <div className="rounded-2xl border-[1.5px] border-slate-200 bg-white overflow-hidden shadow-sm">
      {/* Top Modal-Style ATS Header */}
      <div className="px-4 sm:px-5 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-white">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm sm:text-base font-black text-slate-900">
              NguyenTrungDuc AIEnginner
            </span>
            <span className="px-2 py-0.5 rounded-md bg-orange-50 text-[#ea580c] border border-orange-200 font-mono text-[10.5px] font-extrabold">
              APP-2026-0207
            </span>
          </div>
          <div className="text-[11px] font-semibold text-slate-500">
            Vị trí: <strong className="text-slate-800">Ai enginner</strong> · Phòng IT · Nguồn:{' '}
            <strong className="text-slate-800">Bulk CV Perf Test</strong>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[10.5px] font-extrabold text-emerald-800">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          {language === 'en'
            ? 'Interactive ATS Clone · Hover/Click Evidence #1–#5'
            : 'Demo tương tác ATS · Di chuột / bấm dẫn chứng #1–#5'}
        </span>
      </div>

      {/* Main Split View: Left CV PDF Preview | Right AI Evaluation Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT PANE (7 cols): File CV (PDF) with 5 Interactive Evidence Highlights */}
        <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50/40 flex flex-col">
          {/* Left Tabs */}
          <div className="px-4 pt-2.5 border-b border-slate-200 bg-white flex items-center gap-5 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 pb-2.5 text-[#ea580c] border-b-2 border-[#ea580c]">
              <FileText className="w-3.5 h-3.5" />
              File CV (PDF)
            </span>
            <span className="inline-flex items-center gap-1.5 pb-2.5 text-slate-500">
              <Link2 className="w-3.5 h-3.5" />
              Portfolio / Bài test
            </span>
          </div>

          {/* Embedded Resume Sheet */}
          <div className="p-3 sm:p-4 max-h-[600px] overflow-y-auto">
            <div className="bg-white border border-slate-200 rounded-lg p-4 sm:p-5 shadow-2xs text-[10.5px] sm:text-[11px] leading-[1.45] text-slate-800 space-y-3 font-serif">
              {/* Resume Header */}
              <div className="text-center border-b border-slate-200 pb-2.5">
                <div className="font-sans font-extrabold text-xs text-slate-900">
                  AI Engineer &nbsp;|&nbsp; LLM &amp; AI Systems Developer
                </div>
                <div className="text-[10px] text-slate-600 mt-0.5 font-sans">
                  nguyentrungduc.forwork@gmail.com &nbsp;·&nbsp; (+84) 896 478 846 &nbsp;·&nbsp; Ho Chi Minh City, Vietnam
                </div>
                <div className="text-[9.5px] text-slate-500 font-sans">
                  linkedin.com/in/trungducnguyen1407 &nbsp;·&nbsp; github.com/trungducnguyen4 &nbsp;·&nbsp; portfolio-nguyentrungduc.vercel.app
                </div>
              </div>

              {/* PROFESSIONAL SUMMARY */}
              <div className="space-y-1">
                <div className="font-sans font-black text-[10px] tracking-wider uppercase text-slate-900 border-b border-slate-300 pb-0.5">
                  PROFESSIONAL SUMMARY
                </div>
                <div
                  className={highlightBoxClass(3)}
                  onMouseEnter={() => setActiveEvidence(3)}
                  onClick={() => setActiveEvidence(3)}
                >
                  <span className={badgeNumClass(3)}>3</span>
                  AI Engineer with hands-on experience building production systems and AI-powered applications. Experienced in{' '}
                  <strong>LLM integration, RAG, embeddings, semantic search, structured outputs, AI evaluation, workflow automation (n8n)</strong>{' '}
                  and asynchronous AI pipelines, backed by a strong foundation in software engineering and backend development.
                </div>
              </div>

              {/* WORK EXPERIENCE */}
              <div className="space-y-1.5">
                <div className="font-sans font-black text-[10px] tracking-wider uppercase text-slate-900 border-b border-slate-300 pb-0.5">
                  WORK EXPERIENCE
                </div>

                <div className="flex items-baseline justify-between font-sans text-[10.5px]">
                  <strong className="text-slate-900">NetViet JSC — Software Developer</strong>
                  <span className="text-slate-500 font-mono text-[9.5px]">Jul 2026 – Oct 2026</span>
                </div>

                <ul className="space-y-1.5 pl-3 list-disc">
                  <li>
                    Architected and developed <strong>NetViet HR Pro</strong>, an internal HR platform supporting <strong>40+ employees across 7 departments</strong>, covering attendance, task management, leave requests, notifications, payroll-related data, and management dashboards.
                  </li>
                  <li>
                    Developed a custom <strong>HR AI Assistant</strong> powered by a resilient multi-provider AI Gateway (Google Gemini, OpenAI, and Cloudflare Workers AI), combining <strong>hybrid RAG</strong> (vector similarity, keyword retrieval, and Reciprocal Rank Fusion) with role-aware function calling and tool-level authorization.
                  </li>
                  <li className="list-none -ml-3">
                    <div
                      className={highlightBoxClass(5)}
                      onMouseEnter={() => setActiveEvidence(5)}
                      onClick={() => setActiveEvidence(5)}
                    >
                      <span className={badgeNumClass(5)}>5</span>
                      • Designed and deployed <strong>GPS-based multi-location attendance APIs using Cloudflare Workers</strong>, eliminating the need for a dedicated static IP and VPS rental, enabling serverless deployment without additional server-hosting costs for the company; delivered <strong>20+ production features</strong> in collaboration with business users.
                    </div>
                  </li>
                  <li className="list-none -ml-3">
                    <div
                      className={highlightBoxClass(4)}
                      onMouseEnter={() => setActiveEvidence(4)}
                      onClick={() => setActiveEvidence(4)}
                    >
                      <span className={badgeNumClass(4)}>4</span>
                      • Engineered <strong>AI-driven HR &amp; ATS automation workflows</strong> using Google Gemini and n8n, performing structured CV extraction (education status, hands-on experience, fit scoring) to automate candidate shortlisting, <strong>Union-Find duplicate applicant clustering</strong>, and delayed rejection/onboarding email pipelines with HMAC-signed webhooks.
                    </div>
                  </li>
                </ul>

                <div className="flex items-baseline justify-between font-sans text-[10.5px] pt-1">
                  <strong className="text-slate-900">Rikkeisoft JSC — Software Developer Intern</strong>
                  <span className="text-slate-500 font-mono text-[9.5px]">Jan 2026 – Apr 2026</span>
                </div>
                <ul className="space-y-0.5 pl-3 list-disc text-slate-700">
                  <li>Collaborated in a 7-member Agile/Scrum team across 5 two-week sprints (Java Spring Boot, MySQL, Auth/RBAC, unit tests).</li>
                </ul>
              </div>

              {/* KEY PROJECT */}
              <div className="space-y-1">
                <div className="font-sans font-black text-[10px] tracking-wider uppercase text-slate-900 border-b border-slate-300 pb-0.5">
                  KEY PROJECT
                </div>
                <div className="flex items-baseline justify-between font-sans text-[10.5px]">
                  <strong className="text-slate-900">ExamTrust — AI-Assisted Academic Assessment Platform</strong>
                  <span className="text-slate-500 font-mono text-[9.5px]">Capstone Project</span>
                </div>
                <div
                  className={highlightBoxClass(2)}
                  onMouseEnter={() => setActiveEvidence(2)}
                  onClick={() => setActiveEvidence(2)}
                >
                  <span className={badgeNumClass(2)}>2</span>
                  • Engineered an asynchronous generation pipeline via <strong>NestJS, Redis, and BullMQ</strong>, implementing structured schema validation, automated JSON self-healing, and <strong>LLM-as-a-Judge</strong> evaluators to achieve high generation reliability.
                </div>
              </div>

              {/* EDUCATION & TECHNICAL SKILLS */}
              <div className="space-y-1">
                <div className="font-sans font-black text-[10px] tracking-wider uppercase text-slate-900 border-b border-slate-300 pb-0.5">
                  TECHNICAL SKILLS
                </div>
                <div
                  className={highlightBoxClass(1)}
                  onMouseEnter={() => setActiveEvidence(1)}
                  onClick={() => setActiveEvidence(1)}
                >
                  <span className={badgeNumClass(1)}>1</span>
                  <strong>Programming languages: TypeScript, JavaScript, Java, Python, SQL</strong>
                </div>
                <div className="text-[10px] text-slate-600 font-sans">
                  <strong>AI Engineering:</strong> LLM Integration (Gemini, DeepSeek, Ollama), RAG, Embeddings, Semantic Search, Workflow Automation (n8n)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANE (5 cols): AI Evaluation Panel (74% + Radar + Skills + 5 Evidence Cards) */}
        <div className="lg:col-span-5 bg-white flex flex-col">
          {/* Right Tabs */}
          <div className="px-4 pt-2.5 border-b border-slate-200 flex items-center gap-4 text-xs font-bold">
            <span className="inline-flex items-center gap-1 pb-2.5 text-slate-500">
              <ClipboardCheck className="w-3.5 h-3.5" />
              Xử lý
            </span>
            <span className="inline-flex items-center gap-1 pb-2.5 text-[#ea580c] border-b-2 border-[#ea580c]">
              <Sparkles className="w-3.5 h-3.5" />
              Đánh giá AI (74%)
            </span>
            <span className="inline-flex items-center gap-1 pb-2.5 text-slate-500">
              <Mail className="w-3.5 h-3.5" />
              Email (0)
            </span>
          </div>

          <div className="p-4 space-y-4 max-h-[600px] overflow-y-auto">
            {/* Score Header + Rescan Button */}
            <div className="rounded-xl border border-slate-200/90 p-3.5 space-y-3 bg-slate-50/40">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                    MỨC ĐỘ PHÙ HỢP JD (AI)
                  </div>
                  <div className="mt-0.5 flex items-baseline gap-1 font-mono">
                    <span className="text-2xl font-black text-[#ea580c]">74%</span>
                    <span className="text-xs font-bold text-slate-400">/ 100</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleRescan}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:from-[#ea580c] hover:to-[#dc2626] text-white text-[11px] font-extrabold shadow-xs transition-all cursor-pointer"
                >
                  {isScanning ? (
                    <RotateCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  <span>{isScanning ? 'Đang quét...' : 'Quét & Highlight AI'}</span>
                </button>
              </div>

              {/* 8-Axis SVG Radar Chart */}
              <div className="flex justify-center">
                <svg viewBox="0 0 220 192" className="w-56 h-48 overflow-visible">
                  {[0.25, 0.5, 0.75, 1].map((ring) => {
                    const ringPts = RADAR_AXES.map((_, i) => {
                      const p = getPoint(i, ring);
                      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                    }).join(' ');
                    return (
                      <polygon
                        key={ring}
                        points={ringPts}
                        fill="none"
                        stroke="#e2e8f0"
                        strokeWidth="1"
                      />
                    );
                  })}
                  {RADAR_AXES.map((axis, i) => {
                    const end = getPoint(i, 1);
                    const lbl = getPoint(i, 1.24);
                    return (
                      <g key={axis.label}>
                        <line
                          x1={cx}
                          y1={cy}
                          x2={end.x}
                          y2={end.y}
                          stroke="#e2e8f0"
                          strokeWidth="1"
                        />
                        <text
                          x={lbl.x}
                          y={lbl.y}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          className="fill-slate-600 text-[9px] font-bold"
                        >
                          {axis.label}
                        </text>
                      </g>
                    );
                  })}
                  <polygon
                    points={dataPolygon}
                    fill="rgba(239, 68, 68, 0.16)"
                    stroke="#ef4444"
                    strokeWidth="1.8"
                  />
                  {RADAR_AXES.map((axis, i) => {
                    const p = getPoint(i, axis.score);
                    return <circle key={i} cx={p.x} cy={p.y} r="2.6" fill="#ef4444" />;
                  })}
                  <text
                    x={cx}
                    y={cy}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-[#dc2626] text-[12px] font-black font-mono"
                  >
                    74%
                  </text>
                </svg>
              </div>

              <div className="text-xs font-bold text-slate-800">
                Khuyến nghị: <span className="text-[#dc2626]">Cân nhắc</span>
              </div>

              {/* Matched Skills */}
              <div className="space-y-1.5 pt-2 border-t border-slate-200/80">
                <div className="text-[10px] font-black uppercase tracking-wider text-emerald-700">
                  KỸ NĂNG KHỚP JD
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {MATCHED_SKILLS.map((sk) => (
                    <span
                      key={sk}
                      className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10.5px] font-bold"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Skills */}
              <div className="space-y-1.5">
                <div className="text-[10px] font-black uppercase tracking-wider text-rose-700">
                  KỸ NĂNG CÒN THIẾU
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {MISSING_SKILLS.map((sk) => (
                    <span
                      key={sk}
                      className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200 text-[10.5px] font-bold"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 5 Interactive AI Evidence Cards */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10.5px]">
                <span className="font-black uppercase tracking-wider text-slate-800">
                  DẪN CHỨNG AI TRÍCH XUẤT TỪ CV (5)
                </span>
                <span className="font-semibold text-slate-400">Di chuột / bấm để soi</span>
              </div>

              <div className="space-y-2">
                {AI_EVIDENCE_ITEMS.map((ev) => {
                  const isActive = activeEvidence === ev.id;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onMouseEnter={() => setActiveEvidence(ev.id)}
                      onClick={() => setActiveEvidence(ev.id)}
                      className={`w-full text-left rounded-xl border p-2.5 transition-all cursor-pointer ${
                        isActive
                          ? 'bg-emerald-50/80 border-emerald-500 ring-1 ring-emerald-400 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-emerald-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`w-4 h-4 rounded-full text-[10px] font-black text-white flex items-center justify-center ${
                              isActive ? 'bg-[#ea580c]' : 'bg-[#10b981]'
                            }`}
                          >
                            {ev.id}
                          </span>
                          <span className="text-[11.5px] font-extrabold text-slate-900">
                            {ev.title}
                          </span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[9.5px] font-extrabold">
                          {ev.tag}
                        </span>
                      </div>
                      <p className="mt-1 text-[10.5px] italic text-slate-600 line-clamp-2">
                        {ev.quote}
                      </p>
                      <p className="mt-1 text-[10.5px] font-medium text-slate-500">
                        {ev.reason}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
