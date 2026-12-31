import React, { useState } from 'react';
import {
  Bot,
  ShieldCheck,
  Cpu,
  Database,
  Lock,
  Radio,
  Terminal,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface ArchNode {
  id: string;
  label: string;
  sub: string;
  file: string;
  x: number;
  y: number;
  icon: React.ReactNode;
  accent: string;
  summaryVi: string;
  summaryEn: string;
  details: string[];
}

const ARCH_NODES: ArchNode[] = [
  {
    id: 'client',
    label: '1. Copilot Widget',
    sub: 'SSE Stream + Chips',
    file: 'src/copilot.js',
    x: 24,
    y: 86,
    icon: <Bot className="w-6 h-6 text-[#EE4D2D]" />,
    accent: '#EE4D2D',
    summaryVi: 'Widget nổi hỗ trợ 3 persona (Nhân viên / HR / Ban Giám Đốc), chip gợi ý theo vai trò và streaming Server-Sent Events.',
    summaryEn: 'Floating widget supporting 3 personas (Employee / HR / Director), role-scoped chips, and SSE streaming.',
    details: ['3 personas: Employee · HR · Director', 'True TTFT & Citation tags', 'Reset / History / Telemetry drawer'],
  },
  {
    id: 'guardrail',
    label: '2. Pre-LLM Guard',
    sub: 'Deterministic Block',
    file: 'server/services/agent/',
    x: 168,
    y: 86,
    icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
    accent: '#10b981',
    summaryVi: 'Lọc rate limit, payload <= 64KB, xóa message role system/tool từ client và chặn câu hỏi ngoài phạm vi ngay trước khi gọi LLM.',
    summaryEn: 'Enforces rate limits, <= 64KB payloads, strips untrusted roles, and blocks out-of-scope prompts before LLM calls.',
    details: ['24/24 unit guardrail tests', '28/28 monkey tests passed', 'SEC-005 trust boundary'],
  },
  {
    id: 'gateway',
    label: '3. AI Gateway',
    sub: 'Circuit Breaker 30s',
    file: 'ai-gateway.service.js',
    x: 312,
    y: 86,
    icon: <Cpu className="w-6 h-6 text-[#5b7f95]" />,
    accent: '#7c9eb2',
    summaryVi: 'Điều phối dự phòng giữa Google Gemini, OpenAI và Cloudflare Workers AI với Stateful Circuit Breaker (cooldown 30s).',
    summaryEn: 'Resilient routing across Google Gemini, OpenAI & Cloudflare Workers AI with a 30s Stateful Circuit Breaker.',
    details: ['Auto fallback on 429 / 5xx', 'Token & latency telemetry', 'Strict JSON structured output'],
  },
  {
    id: 'rag',
    label: '4. Hybrid RAG',
    sub: 'Vector + BM25 + RRF',
    file: 'rag-control.js',
    x: 456,
    y: 26,
    icon: <Database className="w-6 h-6 text-[#6c5c8a]" />,
    accent: '#8b7ba8',
    summaryVi: 'Kết hợp Vector Similarity + Keyword Retrieval + Reciprocal Rank Fusion (RRF), quản trị qua giao diện RAG Control UI.',
    summaryEn: 'Combines Vector Similarity + Keyword Retrieval + Reciprocal Rank Fusion (RRF), managed via RAG Control UI.',
    details: ['Module toggles & doc manager', 'Citation grounding filter', 'Policy & HR rule lookup'],
  },
  {
    id: 'rbac',
    label: '5. 24 Tools + RBAC',
    sub: 'Code-Level JWT Guard',
    file: 'ai.controller.js',
    x: 456,
    y: 146,
    icon: <Lock className="w-6 h-6 text-[#b45309]" />,
    accent: '#d97706',
    summaryVi: '24 Native Function Calling Tools tra cứu công/lương/job_openings và soạn đơn; kiểm quyền JWT ở tầng mã nguồn chặn Prompt Injection.',
    summaryEn: '24 Native Function Calling Tools for attendance, payroll, job_openings & leave drafts; JWT checks run in code.',
    details: ['Blocks unauthorized salary queries', 'Human-in-the-Loop Action Cards', 'Fast D1 SQLite lookup'],
  },
  {
    id: 'logs',
    label: '6. SSE & Audit Log',
    sub: 'ai_generation_logs',
    file: 'GET /api/ai/admin/chat-logs',
    x: 604,
    y: 86,
    icon: <Radio className="w-6 h-6 text-[#34d399]" />,
    accent: '#059669',
    summaryVi: 'Trả lời streaming SSE về client và ghi vết vào ai_generation_logs cho Admin / BGĐ theo dõi lịch sử chat có phân trang.',
    summaryEn: 'Streams SSE responses to the client and persists logs into ai_generation_logs for Admin/Exec chat history tracking.',
    details: ['Filter by today / week / month', 'Sticky pagination tracker', 'Admin / BGĐ RBAC only'],
  },
];

const ARCH_EDGES: [string, string][] = [
  ['client', 'guardrail'],
  ['guardrail', 'gateway'],
  ['gateway', 'rag'],
  ['gateway', 'rbac'],
  ['rag', 'logs'],
  ['rbac', 'logs'],
];

const NODE_SIZE = 58;
const DEMO_URL = 'https://nexrall-hr-demo.netviettv-hr-manager.workers.dev';

export const NetVietChatbotArchitecture: React.FC = () => {
  const { language } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>('gateway');
  const selected = ARCH_NODES.find((n) => n.id === selectedId) || ARCH_NODES[2];

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-2xs">
      {/* Header */}
      <div className="px-4 py-3 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#FDEEE8] text-[#C8371A] border border-[#F8D9CE] text-[11px] font-mono font-bold">
            <Bot className="w-3.5 h-3.5 text-[#EE4D2D]" />
            HR AI Chatbot Architecture
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 fx-twinkle" />
            6 Layers · Hybrid RAG · 24 Tools
          </span>
        </div>

        <a
          href={DEMO_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B1F3A] hover:bg-[#14294A] text-white text-xs font-bold transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>{language === 'en' ? 'Open Live Demo' : 'Mở Live Demo'}</span>
        </a>
      </div>

      {/* Pure-White Interactive Architecture Diagram */}
      <div className="w-full overflow-x-auto p-5 bg-white">
        <div className="relative mx-auto" style={{ width: '700px', height: '240px' }}>
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {ARCH_EDGES.map(([fromId, toId], idx) => {
              const a = ARCH_NODES.find((n) => n.id === fromId);
              const b = ARCH_NODES.find((n) => n.id === toId);
              if (!a || !b) return null;
              const x1 = a.x + NODE_SIZE;
              const y1 = a.y + NODE_SIZE / 2;
              const x2 = b.x;
              const y2 = b.y + NODE_SIZE / 2;
              const mx = (x1 + x2) / 2;
              const active = selectedId === fromId || selectedId === toId;
              return (
                <g key={idx}>
                  <path
                    d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke={active ? '#7c9eb2' : '#94a3b8'}
                    strokeWidth={active ? 2.4 : 1.5}
                    strokeDasharray={active ? '6 3' : undefined}
                    className={active ? 'fx-edge-flow' : undefined}
                  />
                  <circle cx={x1} cy={y1} r={3.5} fill={active ? '#7c9eb2' : '#94a3b8'} />
                  <circle cx={x2} cy={y2} r={3.5} fill={active ? '#7c9eb2' : '#94a3b8'} />
                </g>
              );
            })}
          </svg>

          {ARCH_NODES.map((node) => {
            const isSelected = node.id === selectedId;
            return (
              <div
                key={node.id}
                style={{ left: `${node.x}px`, top: `${node.y}px`, width: `${NODE_SIZE}px` }}
                className="absolute flex flex-col items-center"
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  style={{
                    width: `${NODE_SIZE}px`,
                    height: `${NODE_SIZE}px`,
                    borderColor: isSelected ? node.accent : undefined,
                  }}
                  className={`relative rounded-[14px] flex items-center justify-center border bg-white transition-all cursor-pointer ${
                    isSelected
                      ? 'ring-2 ring-[#7c9eb2]/30 shadow-md z-10 scale-105'
                      : 'border-slate-300 hover:border-slate-400 shadow-2xs'
                  }`}
                >
                  {node.icon}
                </button>
                <div className="mt-1.5 text-center w-[124px] pointer-events-none">
                  <div className="text-[11px] font-bold text-slate-800 leading-tight truncate">{node.label}</div>
                  <div className="text-[9.5px] text-slate-400 leading-tight truncate">{node.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clickable Layer Inspector */}
      <div className="bg-[#f7fafc] border-t border-slate-200 p-4">
        <div key={selected.id} className="fx-rise grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Terminal className="w-4 h-4 text-[#5b7f95]" />
              <span className="text-xs font-extrabold text-slate-900">{selected.label}</span>
              <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-mono font-semibold text-[#5b7f95]">
                {selected.file}
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed bg-white p-3 rounded-xl border border-slate-200">
              {language === 'en' ? selected.summaryEn : selected.summaryVi}
            </p>
          </div>
          <div className="lg:col-span-5 space-y-1.5">
            <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
              {language === 'en' ? 'Implementation Highlights' : 'Điểm triển khai chính'}
            </div>
            <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-1.5">
              {selected.details.map((d) => (
                <div key={d} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
