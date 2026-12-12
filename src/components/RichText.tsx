import React from 'react';

/**
 * Curated global technical, architecture, AI, and impact keywords
 * sorted longest-first to avoid partial overlaps when auto-bolding.
 */
const GLOBAL_KEYWORDS = [
  // Roles & Honors
  'Lead Full-stack & AI Systems Developer',
  'End-to-End Full-stack & AI Systems Developer',
  'AI Automation Architect & Full-stack Engineer',
  'Cử nhân Kỹ thuật phần mềm',
  'Đại học Tôn Đức Thắng',
  'AISC 2024',
  'UIT ĐHQG-HCM',
  'GPA 8.34',
  'loại Giỏi',

  // AI & LLM Architecture
  'Zero-Trust Tool-Layer RBAC',
  'Multi-Provider AI Gateway',
  'Multi-LLM Gateway',
  'LLM-as-a-Judge',
  'Immutable Exam Snapshot',
  'Immutable Snapshots',
  'Snapshot bất biến',
  'Gemini / DeepSeek / Ollama',
  'Gemini / OpenAI / Workers AI',
  'Gemini 2.0 Flash',
  'Vector Embeddings',
  'Cosine Similarity',
  'Prompt Injection',
  'Circuit Breaker 30s',
  '30s Circuit Breaker',
  'Hybrid RAG',
  'SSE Streaming',
  'JSON Repair',
  'Tool-Layer RBAC',
  'LLM Integration',
  'Agentic Tools',
  'Agentic Engineering',
  'Enterprise AI Copilot',
  'AI Copilot',
  'AI Worker',
  'AI Diff',
  'Bloom-aligned',
  'thang Bloom',
  'Cursor, Claude, Antigravity',

  // Stack & Infra
  'Cloudflare Cron Keep-Alive',
  '10-min Cron Keep-Alive',
  'Cloudflare Workers',
  'Supabase PostgreSQL',
  'Supabase PG',
  'Durable Objects',
  'D1 SQLite',
  'Redis + BullMQ',
  'Redis BullMQ',
  'Render 512MB',
  'Dockerized n8n',
  'n8n Docker',
  'Gmail OAuth2',
  'NestJS',
  'Next.js',
  'TypeScript',
  'PostgreSQL',
  'MySQL',
  'Prisma',
  'Serverless',
  'PWA Mobile',
  'Radar GPS',
  'Haversine',
  'Anti-Misclick',
  '4-Pillar Proof of Change',
  'PR-Driven',

  // ATS / n8n Workflows
  'Transitive Duplicate Clustering',
  'Duplicate Applicant Clustering',
  'Auto Attendance Calendar Sync',
  'Approval Auto-Escalation',
  'Auto Attendance Sync',
  'Automated Shortlisting',
  'n8n Wait 24h/48h',
  'n8n Wait 24h',
  'n8n Wait',
  'Hard-Delete',
  '1-click Demo Auto-Fill',
  'Leo thang 48h',
  'HCNS / BGĐ',
  'leave_balance_ledger',
  'shadcn/ui',
  '24h/48h',
  'Split-Screen Detail Drawer 85%',
  '85% Split-Screen Detail Drawer',
  'Split-Screen Drawer 85%',
  'Smart AI ATS Triage',
  'V2 Outbound Router',
  'Auto-Onboard',
  'Zero-Touch',
  'Offer Letter',
  'Fit Score',
  'AI Fit scoring',
  'SLA 48h',
  '48h SLA',
  'TopCV',
  'Gmail',
  'n8n',

  // Quantified Metrics & Key Numbers
  'Lighthouse Performance 99/100',
  '~8.4 triệu/năm',
  '40+ nhân sự',
  '40+ person',
  '7 phòng ban',
  '7 departments',
  '12 phân hệ',
  '12 HR & operations modules',
  '24 công cụ',
  '24 native tools',
  '85+ bảng',
  '85+ tables',
  '51 cột',
  '51-column payroll',
  '15–20 phút',
  '15–20 minutes',
  '7+ dạng câu hỏi',
  '7+ question types',
  '10 tín hiệu',
  '10 integrity telemetry signals',
  '18 node',
  '18-node',
  '$0/tháng',
  '$0/month',
  '150m',
  '24/7',
  '0đ',
  'JWT',
  'RBAC',
];

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const KEYWORD_REGEX = new RegExp(
  `(${[...GLOBAL_KEYWORDS]
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join('|')})`,
  'g'
);

interface RichTextProps {
  text: string;
  strongClassName?: string;
}

/**
 * Renders text with explicit **bold** / `code` support and automatic bolding
 * for important technical, architectural, and impact keywords globally.
 */
export const RichText: React.FC<RichTextProps> = ({
  text,
  strongClassName = 'font-bold text-slate-900',
}) => {
  if (!text) return null;

  const segments = text.split(/(\*\*.*?\*\*|`.*?`)/g);

  return (
    <>
      {segments.map((segment, idx) => {
        if (segment.startsWith('**') && segment.endsWith('**')) {
          return (
            <strong key={idx} className={strongClassName}>
              {segment.slice(2, -2)}
            </strong>
          );
        }
        if (segment.startsWith('`') && segment.endsWith('`')) {
          return (
            <code
              key={idx}
              className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 font-mono text-[12px] font-semibold border border-slate-200"
            >
              {segment.slice(1, -1)}
            </code>
          );
        }

        // Auto-bold curated global keywords in plain text segments
        const parts = segment.split(KEYWORD_REGEX);
        return (
          <React.Fragment key={idx}>
            {parts.map((part, pIdx) =>
              pIdx % 2 === 1 ? (
                <strong key={pIdx} className={strongClassName}>
                  {part}
                </strong>
              ) : (
                part
              )
            )}
          </React.Fragment>
        );
      })}
    </>
  );
};
