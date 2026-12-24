import React, { useEffect, useRef } from 'react';

interface LogoBody {
  id: string;
  x: number; // % of container width
  y: number; // % of container height
  size: number;
  shape: 'squircle' | 'circle';
  bg: string;
  mass: number;
  baseRot: number;
  phase: number;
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

const CursorIcon = () => (
  <svg viewBox="0 0 28 28" className="w-[62%] h-[62%]" fill="none">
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
  <span className="text-[28px] sm:text-[32px] leading-none select-none" role="img" aria-label="Hugging Face">
    🤗
  </span>
);

const LOGOS: LogoBody[] = [
  {
    id: 'gemini',
    x: 31,
    y: 12,
    size: 74,
    shape: 'squircle',
    bg: 'bg-white/95',
    mass: 1.0,
    baseRot: -12,
    phase: 0.2,
    icon: <GeminiIcon />,
  },
  {
    id: 'claude-top',
    x: 66,
    y: 14,
    size: 56,
    shape: 'circle',
    bg: 'bg-[#f8ebe5]/95',
    mass: 0.78,
    baseRot: 8,
    phase: 1.1,
    icon: <ClaudeIcon />,
  },
  {
    id: 'openai',
    x: 56,
    y: 38,
    size: 76,
    shape: 'squircle',
    bg: 'bg-white/95',
    mass: 1.12,
    baseRot: 7,
    phase: 2.0,
    icon: <OpenAIIcon />,
  },
  {
    id: 'claude-mid',
    x: 47,
    y: 72,
    size: 72,
    shape: 'circle',
    bg: 'bg-[#f8ebe5]/95',
    mass: 0.92,
    baseRot: -6,
    phase: 2.9,
    icon: <ClaudeIcon />,
  },
  {
    id: 'cursor-mid',
    x: 62,
    y: 62,
    size: 46,
    shape: 'squircle',
    bg: 'bg-white/90',
    mass: 0.7,
    baseRot: -10,
    phase: 3.7,
    icon: <CursorIcon />,
  },
  {
    id: 'hf',
    x: 94,
    y: 36,
    size: 62,
    shape: 'squircle',
    bg: 'bg-white/95',
    mass: 0.85,
    baseRot: 11,
    phase: 4.5,
    icon: <HuggingFaceIcon />,
  },
  {
    id: 'copilot-right',
    x: 68,
    y: 84,
    size: 66,
    shape: 'squircle',
    bg: 'bg-white/95',
    mass: 0.95,
    baseRot: -11,
    phase: 5.1,
    icon: <CopilotIcon />,
  },
  {
    id: 'copilot-left',
    x: 2.5,
    y: 63,
    size: 56,
    shape: 'squircle',
    bg: 'bg-white/95',
    mass: 0.82,
    baseRot: 9,
    phase: 1.8,
    icon: <CopilotIcon />,
  },
  {
    id: 'cursor-bottom',
    x: 31,
    y: 88,
    size: 42,
    shape: 'squircle',
    bg: 'bg-white/90',
    mass: 0.68,
    baseRot: 14,
    phase: 0.7,
    icon: <CursorIcon />,
  },
];

const SPARKLES = [
  { x: 25, y: 24, size: 16, color: '#b8a9c9', delay: 0 },
  { x: 47, y: 38, size: 12, color: '#8fafc4', delay: 0.8 },
  { x: 71, y: 12, size: 13, color: '#b8a9c9', delay: 1.6 },
  { x: 64, y: 49, size: 18, color: '#8fafc4', delay: 2.1 },
  { x: 66, y: 54, size: 11, color: '#f0b7a4', delay: 0.4 },
  { x: 78, y: 78, size: 16, color: '#b8a9c9', delay: 1.2 },
  { x: 56, y: 86, size: 12, color: '#8fafc4', delay: 2.6 },
  { x: 4, y: 74, size: 14, color: '#b8a9c9', delay: 1.9 },
];

export const FloatingAiLogos: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const states = LOGOS.map((l) => ({
      dy: 0,
      dx: 0,
      vy: 0,
      vx: 0,
      rot: l.baseRot,
      vrot: 0,
    }));

    let lastScrollY = window.scrollY;
    let rafId = 0;
    const startTime = performance.now();

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      // Stronger physics impulse when user scrolls down/up
      const clampedDelta = Math.max(-120, Math.min(120, delta));
      states.forEach((s, i) => {
        const mass = LOGOS[i].mass;
        const dir = i % 2 === 0 ? 1 : -1;
        // Downward scroll makes logos fall/bounce dynamically across the viewport
        s.vy += (clampedDelta * 1.15) / mass;
        s.vx += (clampedDelta * 0.28 * dir) / mass;
        s.vrot += (clampedDelta * 0.26 * dir) / mass;
      });
    };

    const tick = (now: number) => {
      const t = (now - startTime) * 0.001;
      const vHeight = window.innerHeight || 900;
      const vWidth = window.innerWidth || 1440;

      states.forEach((s, i) => {
        const logo = LOGOS[i];
        // Livelier spring & higher bounciness
        const springK = 0.022;
        const damping = 0.91;

        const targetY = Math.sin(t * 1.35 + logo.phase) * 24;
        const targetX = Math.cos(t * 1.05 + logo.phase) * 14;
        const targetRot = logo.baseRot + Math.sin(t * 1.2 + logo.phase) * 10;

        s.vy += (targetY - s.dy) * springK;
        s.vx += (targetX - s.dx) * springK;
        s.vrot += (targetRot - s.rot) * 0.032;

        s.vy *= damping;
        s.vx *= damping;
        s.vrot *= 0.89;

        s.dy += s.vy;
        s.dx += s.vx;
        s.rot += s.vrot;

        // Bounce off fixed top navbar ceiling (~74px) and bottom viewport floor
        const baseTopPx = (logo.y / 100) * vHeight;
        const baseLeftPx = (logo.x / 100) * vWidth;
        const minDy = -(baseTopPx - 74);
        const maxDy = vHeight - baseTopPx - logo.size - 16;
        const minDx = -baseLeftPx + 12;
        const maxDx = vWidth - baseLeftPx - logo.size - 12;

        if (s.dy < minDy) {
          s.dy = minDy;
          s.vy = Math.abs(s.vy) * 0.72;
          s.vrot += (i % 2 === 0 ? 1 : -1) * 3.2;
        } else if (s.dy > maxDy) {
          s.dy = maxDy;
          s.vy = -Math.abs(s.vy) * 0.68;
          s.vrot += (i % 2 === 0 ? -1 : 1) * 2.8;
        }

        if (s.dx < minDx) {
          s.dx = minDx;
          s.vx = Math.abs(s.vx) * 0.65;
        } else if (s.dx > maxDx) {
          s.dx = maxDx;
          s.vx = -Math.abs(s.vx) * 0.65;
        }

        const el = itemRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${s.dx.toFixed(2)}px, ${s.dy.toFixed(2)}px, 0) rotate(${s.rot.toFixed(2)}deg)`;
        }
      });

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="hidden md:block fixed inset-0 pointer-events-none overflow-hidden z-20 opacity-35 transition-opacity duration-300"
    >
      {/* Subtle 4-point pastel sparkles */}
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
            animationDelay: `${sp.delay}s`,
          }}
        >
          <path
            d="M12 1C12.7 7.2 16.8 11.3 23 12C16.8 12.7 12.7 16.8 12 23C11.3 16.8 7.2 12.7 1 12C7.2 11.3 11.3 7.2 12 1Z"
            fill={sp.color}
          />
        </svg>
      ))}

      {/* Physics-driven Floating AI Tool Logo Tiles */}
      {LOGOS.map((logo, idx) => (
        <div
          key={logo.id}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          style={{
            left: `${logo.x}%`,
            top: `${logo.y}%`,
            width: `${logo.size}px`,
            height: `${logo.size}px`,
            transform: `rotate(${logo.baseRot}deg)`,
          }}
          className={`absolute flex items-center justify-center will-change-transform ${logo.bg} ${
            logo.shape === 'circle' ? 'rounded-full' : 'rounded-[20px]'
          } shadow-[-6px_-6px_16px_rgba(255,255,255,0.9),8px_8px_20px_rgba(163,177,198,0.42)]`}
        >
          {logo.icon}
        </div>
      ))}
    </div>
  );
};
