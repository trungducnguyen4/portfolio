import React from 'react';

interface LogoTile {
  id: string;
  x: number;
  y: number;
  size: number;
  shape: 'squircle' | 'circle';
  bg: string;
  glow: string;
  baseRot: number;
  anim: 'animate-logo-drift-a' | 'animate-logo-drift-b' | 'animate-logo-drift-c';
  delay: string;
  duration: string;
  icon: React.ReactNode;
}

const GeminiIcon = () => (
  <svg viewBox="0 0 28 28" className="w-[60%] h-[60%]" fill="none">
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
  <svg viewBox="0 0 28 28" className="w-[58%] h-[58%]" fill="none">
    <g stroke="#C96F4B" strokeWidth="2.3" strokeLinecap="round">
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
  <svg viewBox="0 0 28 28" className="w-[60%] h-[60%]" fill="none" stroke="#334155" strokeWidth="1.75" strokeLinejoin="round">
    <path d="M14 4.5a4.5 4.5 0 0 1 4.1 2.7l3.2 5.5a4.5 4.5 0 0 1-1.6 6.1l-5.5 3.2a4.5 4.5 0 0 1-6.1-1.6l-3.2-5.5a4.5 4.5 0 0 1 1.6-6.1L12 5.6A4.4 4.4 0 0 1 14 4.5Z" />
    <path d="M14 4.5v9.5l8.2 4.7" />
    <path d="M14 14 5.8 18.7" />
    <path d="M14 14v9.5" />
    <circle cx="14" cy="14" r="2.8" fill="#ffffff" />
  </svg>
);

const CodexIcon = () => (
  <svg viewBox="0 0 28 28" className="w-[60%] h-[60%]" fill="none">
    <rect x="3" y="5" width="22" height="18" rx="4" fill="#0f172a" />
    <path d="M8.5 11.5L12 14.5L8.5 17.5" stroke="#a8d5ba" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="14" y1="17.5" x2="19.5" y2="17.5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const GroqIcon = () => (
  <svg viewBox="0 0 28 28" className="w-[64%] h-[64%]" fill="none">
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
  <svg viewBox="0 0 28 28" className="w-[64%] h-[64%]" fill="none">
    <circle cx="6.5" cy="14" r="3" fill="#ffffff" stroke="#EA4B71" strokeWidth="2.3" />
    <circle cx="21" cy="8.5" r="3" fill="#ffffff" stroke="#EA4B71" strokeWidth="2.3" />
    <circle cx="21" cy="19.5" r="3" fill="#ffffff" stroke="#EA4B71" strokeWidth="2.3" />
    <path d="M9.3 13L18.2 9.5M9.3 15L18.2 18.5" stroke="#EA4B71" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const CursorIcon = () => (
  <svg viewBox="0 0 28 28" className="w-[62%] h-[62%]" fill="none">
    <polygon points="14,3 24,8.8 24,19.2 14,25 4,19.2 4,8.8" fill="#1e293b" />
    <polygon points="14,3 24,8.8 14,14.5 4,8.8" fill="#e2e8f0" />
    <polygon points="14,14.5 24,8.8 24,19.2 14,25" fill="#0f172a" />
    <polygon points="14,14.5 4,8.8 4,19.2 14,25" fill="#64748b" />
  </svg>
);

const CopilotIcon = () => (
  <svg viewBox="0 0 28 28" className="w-[60%] h-[60%]" fill="none" stroke="#456072" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="10" width="16" height="11" rx="5" fill="#dce7ef" />
    <path d="M9.5 10V8.5a4.5 4.5 0 0 1 9 0V10" />
    <circle cx="11.5" cy="15.5" r="1.6" fill="#456072" stroke="none" />
    <circle cx="16.5" cy="15.5" r="1.6" fill="#456072" stroke="none" />
    <path d="M3.5 14v3M24.5 14v3" />
  </svg>
);

const HuggingFaceIcon = () => (
  <span className="text-[29px] sm:text-[32px] leading-none select-none" role="img" aria-label="Hugging Face">
    🤗
  </span>
);

const LOGOS: LogoTile[] = [
  { id: 'gemini', x: 28, y: 12, size: 70, shape: 'squircle', bg: 'bg-white', glow: 'shadow-[0_10px_28px_rgba(66,133,244,0.22),-5px_-5px_14px_rgba(255,255,255,0.95)]', baseRot: -10, anim: 'animate-logo-drift-a', delay: '0s', duration: '9.5s', icon: <GeminiIcon /> },
  { id: 'claude-top', x: 67, y: 13, size: 58, shape: 'circle', bg: 'bg-[#fdf1ec]', glow: 'shadow-[0_10px_26px_rgba(201,111,75,0.22),-5px_-5px_14px_rgba(255,255,255,0.95)]', baseRot: 8, anim: 'animate-logo-drift-b', delay: '0.8s', duration: '11s', icon: <ClaudeIcon /> },
  { id: 'openai', x: 55, y: 36, size: 70, shape: 'squircle', bg: 'bg-white', glow: 'shadow-[0_10px_26px_rgba(71,85,105,0.18),-5px_-5px_14px_rgba(255,255,255,0.95)]', baseRot: 7, anim: 'animate-logo-drift-c', delay: '1.4s', duration: '13s', icon: <OpenAIIcon /> },
  { id: 'codex', x: 42, y: 22, size: 60, shape: 'squircle', bg: 'bg-white', glow: 'shadow-[0_10px_26px_rgba(15,23,42,0.2),-5px_-5px_14px_rgba(255,255,255,0.95)]', baseRot: -8, anim: 'animate-logo-drift-b', delay: '0.5s', duration: '10.5s', icon: <CodexIcon /> },
  { id: 'groq', x: 92, y: 17, size: 58, shape: 'circle', bg: 'bg-white', glow: 'shadow-[0_10px_26px_rgba(245,80,54,0.24),-5px_-5px_14px_rgba(255,255,255,0.95)]', baseRot: 9, anim: 'animate-logo-drift-a', delay: '1.9s', duration: '9s', icon: <GroqIcon /> },
  { id: 'n8n', x: 89, y: 67, size: 64, shape: 'squircle', bg: 'bg-white', glow: 'shadow-[0_10px_26px_rgba(234,75,113,0.24),-5px_-5px_14px_rgba(255,255,255,0.95)]', baseRot: -7, anim: 'animate-logo-drift-c', delay: '1.1s', duration: '12s', icon: <N8nIcon /> },
  { id: 'claude-mid', x: 46, y: 74, size: 66, shape: 'circle', bg: 'bg-[#fdf1ec]', glow: 'shadow-[0_10px_26px_rgba(201,111,75,0.22),-5px_-5px_14px_rgba(255,255,255,0.95)]', baseRot: -6, anim: 'animate-logo-drift-a', delay: '2.2s', duration: '10s', icon: <ClaudeIcon /> },
  { id: 'cursor-mid', x: 64, y: 59, size: 50, shape: 'squircle', bg: 'bg-white', glow: 'shadow-[0_10px_24px_rgba(30,41,59,0.2),-5px_-5px_14px_rgba(255,255,255,0.95)]', baseRot: -10, anim: 'animate-logo-drift-b', delay: '1.6s', duration: '11.5s', icon: <CursorIcon /> },
  { id: 'hf', x: 94, y: 42, size: 60, shape: 'squircle', bg: 'bg-white', glow: 'shadow-[0_10px_26px_rgba(250,204,21,0.25),-5px_-5px_14px_rgba(255,255,255,0.95)]', baseRot: 11, anim: 'animate-logo-drift-a', delay: '2.8s', duration: '9.8s', icon: <HuggingFaceIcon /> },
  { id: 'copilot-right', x: 69, y: 84, size: 60, shape: 'squircle', bg: 'bg-white', glow: 'shadow-[0_10px_26px_rgba(91,127,149,0.22),-5px_-5px_14px_rgba(255,255,255,0.95)]', baseRot: -11, anim: 'animate-logo-drift-c', delay: '0.9s', duration: '12.5s', icon: <CopilotIcon /> },
  { id: 'copilot-left', x: 2.5, y: 63, size: 54, shape: 'squircle', bg: 'bg-white', glow: 'shadow-[0_10px_24px_rgba(91,127,149,0.2),-5px_-5px_14px_rgba(255,255,255,0.95)]', baseRot: 9, anim: 'animate-logo-drift-b', delay: '2.4s', duration: '10.8s', icon: <CopilotIcon /> },
  { id: 'gemini-left', x: 3.5, y: 24, size: 52, shape: 'squircle', bg: 'bg-white', glow: 'shadow-[0_10px_24px_rgba(66,133,244,0.22),-5px_-5px_14px_rgba(255,255,255,0.95)]', baseRot: 12, anim: 'animate-logo-drift-c', delay: '1.5s', duration: '13.5s', icon: <GeminiIcon /> },
];

const SPARKLES = [
  { x: 25, y: 24, size: 17, color: '#9f8fb8', delay: '0s', duration: '3.6s' },
  { x: 47, y: 38, size: 14, color: '#688ca2', delay: '0.8s', duration: '4.1s' },
  { x: 71, y: 12, size: 15, color: '#9f8fb8', delay: '1.6s', duration: '3.4s' },
  { x: 64, y: 49, size: 18, color: '#7c9eb2', delay: '2.1s', duration: '4.4s' },
  { x: 78, y: 78, size: 16, color: '#f0b7a4', delay: '1.2s', duration: '3.9s' },
  { x: 4, y: 74, size: 15, color: '#9f8fb8', delay: '1.9s', duration: '3.7s' },
  { x: 14, y: 44, size: 13, color: '#a8d5ba', delay: '0.5s', duration: '4.2s' },
  { x: 86, y: 32, size: 14, color: '#7c9eb2', delay: '2.5s', duration: '3.5s' },
];

/**
 * Bold, lively floating AI tool logo layer positioned strictly BEHIND text & cards (z-0).
 */
export const FloatingAiLogos: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="hidden md:block fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-90"
    >
      {SPARKLES.map((sp, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="animate-sparkle-twinkle absolute"
          style={{
            left: `${sp.x}%`,
            top: `${sp.y}%`,
            width: `${sp.size}px`,
            height: `${sp.size}px`,
            animationDelay: sp.delay,
            animationDuration: sp.duration,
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
          style={
            {
              left: `${logo.x}%`,
              top: `${logo.y}%`,
              width: `${logo.size}px`,
              height: `${logo.size}px`,
              '--base-rot': `${logo.baseRot}deg`,
              animationDelay: logo.delay,
              animationDuration: logo.duration,
            } as React.CSSProperties
          }
          className={`${logo.anim} absolute flex items-center justify-center will-change-transform ${logo.bg} ${logo.glow} ${
            logo.shape === 'circle' ? 'rounded-full' : 'rounded-[19px]'
          }`}
        >
          {logo.icon}
        </div>
      ))}
    </div>
  );
};
