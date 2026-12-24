import React from 'react';

interface LogoTile {
  id: string;
  x: number;
  y: number;
  size: number;
  shape: 'squircle' | 'circle';
  bg: string;
  baseRot: number;
  delay: string;
  icon: React.ReactNode;
}

const GeminiIcon = () => (
  <svg viewBox="0 0 28 28" className="w-[58%] h-[58%]" fill="none">
    <defs>
      <linearGradient id="geminiGrad" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="35%" stopColor="#34A853" />
        <stop offset="68%" stopColor="#FBBC05" />
        <stop offset="100%" stopColor="#EA4335" />
      </linearGradient>
    </defs>
    <path
      d="M14 2C14.7 8.4 19.6 13.3 26 14C19.6 14.7 14.7 19.6 14 26C13.3 19.6 8.4 14.7 2 14C8.4 13.3 13.3 8.4 14 2Z"
      fill="url(#geminiGrad)"
    />
  </svg>
);

const ClaudeIcon = () => (
  <svg viewBox="0 0 28 28" className="w-[56%] h-[56%]" fill="none">
    <g stroke="#C96F4B" strokeWidth="2.1" strokeLinecap="round">
      <line x1="14" y1="3" x2="14" y2="25" />
      <line x1="3" y1="14" x2="25" y2="14" />
      <line x1="6.2" y1="6.2" x2="21.8" y2="21.8" />
      <line x1="21.8" y1="6.2" x2="6.2" y2="21.8" />
      <line x1="9.2" y1="4.2" x2="18.8" y2="23.8" />
      <line x1="18.8" y1="4.2" x2="9.2" y2="23.8" />
      <line x1="4.2" y1="9.2" x2="23.8" y2="18.8" />
      <line x1="23.8" y1="9.2" x2="4.2" y2="18.8" />
    </g>
  </svg>
);

const OpenAIIcon = () => (
  <svg viewBox="0 0 28 28" className="w-[58%] h-[58%]" fill="none" stroke="#475569" strokeWidth="1.6" strokeLinejoin="round">
    <path d="M14 4.5a4.5 4.5 0 0 1 4.1 2.7l3.2 5.5a4.5 4.5 0 0 1-1.6 6.1l-5.5 3.2a4.5 4.5 0 0 1-6.1-1.6l-3.2-5.5a4.5 4.5 0 0 1 1.6-6.1L12 5.6A4.4 4.4 0 0 1 14 4.5Z" />
    <path d="M14 4.5v9.5l8.2 4.7" />
    <path d="M14 14 5.8 18.7" />
    <path d="M14 14v9.5" />
    <circle cx="14" cy="14" r="2.8" fill="#f0f4f8" />
  </svg>
);

const CodexIcon = () => (
  <svg viewBox="0 0 28 28" className="w-[58%] h-[58%]" fill="none">
    <rect x="3" y="5" width="22" height="18" rx="4" fill="#0f172a" />
    <path d="M8.5 11.5L12 14.5L8.5 17.5" stroke="#a8d5ba" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="14" y1="17.5" x2="19.5" y2="17.5" stroke="#f0f4f8" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

const GroqIcon = () => (
  <svg viewBox="0 0 28 28" className="w-[62%] h-[62%]" fill="none">
    <circle cx="14" cy="14" r="10.5" fill="#F55036" />
    <text
      x="14"
      y="17.5"
      textAnchor="middle"
      fill="#ffffff"
      fontSize="8.5"
      fontWeight="900"
      fontFamily="ui-sans-serif, system-ui, sans-serif"
      letterSpacing="-0.4"
    >
      groq
    </text>
  </svg>
);

const N8nIcon = () => (
  <svg viewBox="0 0 28 28" className="w-[62%] h-[62%]" fill="none">
    <circle cx="6.5" cy="14" r="3" fill="#ffffff" stroke="#EA4B71" strokeWidth="2.2" />
    <circle cx="21" cy="8.5" r="3" fill="#ffffff" stroke="#EA4B71" strokeWidth="2.2" />
    <circle cx="21" cy="19.5" r="3" fill="#ffffff" stroke="#EA4B71" strokeWidth="2.2" />
    <path d="M9.3 13L18.2 9.5M9.3 15L18.2 18.5" stroke="#EA4B71" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

const CursorIcon = () => (
  <svg viewBox="0 0 28 28" className="w-[60%] h-[60%]" fill="none">
    <polygon points="14,3 24,8.8 24,19.2 14,25 4,19.2 4,8.8" fill="#334155" />
    <polygon points="14,3 24,8.8 14,14.5 4,8.8" fill="#f1f5f9" />
    <polygon points="14,14.5 24,8.8 24,19.2 14,25" fill="#1e293b" />
    <polygon points="14,14.5 4,8.8 4,19.2 14,25" fill="#64748b" />
  </svg>
);

const CopilotIcon = () => (
  <svg viewBox="0 0 28 28" className="w-[58%] h-[58%]" fill="none" stroke="#5b7f95" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="10" width="16" height="11" rx="5" fill="#edf3f7" />
    <path d="M9.5 10V8.5a4.5 4.5 0 0 1 9 0V10" />
    <circle cx="11.5" cy="15.5" r="1.5" fill="#5b7f95" stroke="none" />
    <circle cx="16.5" cy="15.5" r="1.5" fill="#5b7f95" stroke="none" />
    <path d="M3.5 14v3M24.5 14v3" />
  </svg>
);

const HuggingFaceIcon = () => (
  <span className="text-[28px] sm:text-[30px] leading-none select-none" role="img" aria-label="Hugging Face">
    🤗
  </span>
);

const LOGOS: LogoTile[] = [
  { id: 'gemini', x: 30, y: 12, size: 68, shape: 'squircle', bg: 'bg-white/95', baseRot: -10, delay: '0s', icon: <GeminiIcon /> },
  { id: 'claude-top', x: 66, y: 14, size: 54, shape: 'circle', bg: 'bg-[#f8ebe5]/95', baseRot: 8, delay: '0.8s', icon: <ClaudeIcon /> },
  { id: 'openai', x: 56, y: 36, size: 68, shape: 'squircle', bg: 'bg-white/95', baseRot: 7, delay: '1.4s', icon: <OpenAIIcon /> },
  { id: 'codex', x: 42, y: 24, size: 58, shape: 'squircle', bg: 'bg-white/95', baseRot: -8, delay: '0.5s', icon: <CodexIcon /> },
  { id: 'groq', x: 91, y: 18, size: 56, shape: 'circle', bg: 'bg-white/95', baseRot: 9, delay: '1.9s', icon: <GroqIcon /> },
  { id: 'n8n', x: 88, y: 66, size: 62, shape: 'squircle', bg: 'bg-white/95', baseRot: -7, delay: '1.1s', icon: <N8nIcon /> },
  { id: 'claude-mid', x: 46, y: 74, size: 64, shape: 'circle', bg: 'bg-[#f8ebe5]/95', baseRot: -6, delay: '2.2s', icon: <ClaudeIcon /> },
  { id: 'cursor-mid', x: 64, y: 60, size: 46, shape: 'squircle', bg: 'bg-white/90', baseRot: -10, delay: '1.6s', icon: <CursorIcon /> },
  { id: 'hf', x: 93, y: 42, size: 58, shape: 'squircle', bg: 'bg-white/95', baseRot: 11, delay: '2.8s', icon: <HuggingFaceIcon /> },
  { id: 'copilot-right', x: 68, y: 85, size: 58, shape: 'squircle', bg: 'bg-white/95', baseRot: -11, delay: '0.9s', icon: <CopilotIcon /> },
  { id: 'copilot-left', x: 3, y: 64, size: 52, shape: 'squircle', bg: 'bg-white/95', baseRot: 9, delay: '2.4s', icon: <CopilotIcon /> },
];

const SPARKLES = [
  { x: 25, y: 24, size: 15, color: '#b8a9c9', delay: '0s' },
  { x: 47, y: 38, size: 12, color: '#8fafc4', delay: '0.8s' },
  { x: 71, y: 12, size: 13, color: '#b8a9c9', delay: '1.6s' },
  { x: 64, y: 49, size: 16, color: '#8fafc4', delay: '2.1s' },
  { x: 78, y: 78, size: 15, color: '#b8a9c9', delay: '1.2s' },
  { x: 4, y: 74, size: 14, color: '#b8a9c9', delay: '1.9s' },
];

/**
 * Calm, static-positioned AI tool logo badges (physics engine removed per user request).
 * Includes Gemini, Claude, OpenAI, Codex, Groq, n8n, Cursor, Hugging Face, and Copilot.
 */
export const FloatingAiLogos: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="hidden md:block fixed inset-0 pointer-events-none overflow-hidden z-20 opacity-35"
    >
      {SPARKLES.map((sp, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="animate-float-gentle absolute opacity-75"
          style={{
            left: `${sp.x}%`,
            top: `${sp.y}%`,
            width: `${sp.size}px`,
            height: `${sp.size}px`,
            animationDelay: sp.delay,
          }}
        >
          <path
            d="M12 1C12.7 7.2 16.8 11.3 23 12C16.8 12.7 12.7 16.8 12 23C11.3 16.8 7.2 12.7 1 12C7.2 11.3 11.3 7.2 12 1Z"
            fill={sp.color}
          />
        </svg>
      ))}

      {LOGOS.map((logo) => (
        <div
          key={logo.id}
          style={{
            left: `${logo.x}%`,
            top: `${logo.y}%`,
            width: `${logo.size}px`,
            height: `${logo.size}px`,
            transform: `rotate(${logo.baseRot}deg)`,
            animationDelay: logo.delay,
          }}
          className={`animate-float-gentle absolute flex items-center justify-center ${logo.bg} ${
            logo.shape === 'circle' ? 'rounded-full' : 'rounded-[18px]'
          } shadow-[-5px_-5px_14px_rgba(255,255,255,0.9),6px_6px_16px_rgba(163,177,198,0.38)]`}
        >
          {logo.icon}
        </div>
      ))}
    </div>
  );
};
