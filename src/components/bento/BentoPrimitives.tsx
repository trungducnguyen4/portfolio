import React from 'react';
import { AlertCircle, Target, UserCheck, Layers, CheckCircle2 } from 'lucide-react';
import { AnimatedCounter, useInViewOnce } from '../ui/MotionPrimitives';
import { RichText } from '../RichText';

interface BentoKpiSparkCardProps {
  value: string;
  label: string;
  sublabel?: string;
  points: number[];
  strokeColor?: string;
  icon?: React.ReactNode;
}

/**
 * Reuses the high-contrast `.kpi-card` + `.kpi-value` styling and adds a soft glowing
 * bottom SVG sparkline for live-telemetry depth.
 */
export const BentoKpiSparkCard: React.FC<BentoKpiSparkCardProps> = ({
  value,
  label,
  sublabel,
  points,
  strokeColor = '#7dd3fc',
  icon,
}) => {
  const { ref, inView } = useInViewOnce(0.15);
  const w = 180;
  const h = 28;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const coords = points.map((p, i) => ({
    x: (i / Math.max(1, points.length - 1)) * w,
    y: h - 4 - ((p - min) / range) * (h - 8),
  }));
  const line = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
  const area = `${line} L ${w} ${h} L 0 ${h} Z`;
  const gradId = `bento-sp-${label.replace(/\W+/g, '').slice(0, 16)}`;

  return (
    <div ref={ref} className="kpi-card fx-sheen px-3.5 pt-3 pb-0 flex flex-col justify-between">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="kpi-value text-lg sm:text-xl xl:text-2xl font-extrabold font-mono tabular-nums truncate">
            <AnimatedCounter value={value} />
          </div>
          <div className="kpi-label text-[11px] font-bold mt-0.5 leading-snug truncate">
            {label}
          </div>
          {sublabel && (
            <div className="kpi-desc text-[10px] leading-snug truncate mt-0.5">
              {sublabel}
            </div>
          )}
        </div>
        {icon && (
          <span className="w-7 h-7 rounded-lg bg-white/10 border border-white/15 text-[#7dd3fc] flex items-center justify-center shrink-0">
            {icon}
          </span>
        )}
      </div>

      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-7 mt-2 -mx-0.5 block">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.38" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={area}
          fill={`url(#${gradId})`}
          style={{ opacity: inView ? 1 : 0, transition: 'opacity 700ms ease 200ms' }}
        />
        <path
          d={line}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={w * 1.6}
          strokeDashoffset={inView ? 0 : w * 1.6}
          style={{ transition: 'stroke-dashoffset 1100ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
    </div>
  );
};

interface BentoRadarWidgetProps {
  label: string;
  sublabel: string;
  size?: number;
}

/**
 * Animated GPS 150m Radar SVG styled in Serenity steel-blue & mint palette.
 */
export const BentoRadarWidget: React.FC<BentoRadarWidgetProps> = ({
  label,
  sublabel,
  size = 66,
}) => (
  <div className="flex flex-col items-center text-center gap-1.5 shrink-0">
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 80 80" className="w-full h-full">
        <circle cx="40" cy="40" r="36" fill="#edf3f7" stroke="#c3d6e3" strokeWidth="1.5" />
        <circle cx="40" cy="40" r="24" fill="none" stroke="#a2bfd1" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="40" cy="40" r="12" fill="none" stroke="#8fafc4" strokeWidth="1" />
        <line x1="40" y1="4" x2="40" y2="76" stroke="#c3d6e3" strokeWidth="1" />
        <line x1="4" y1="40" x2="76" y2="40" stroke="#c3d6e3" strokeWidth="1" />
        <g className="animate-radar-sweep">
          <path d="M40,40 L40,4 A36,36 0 0,1 72,24 Z" fill="rgba(124, 158, 178, 0.32)" />
          <line x1="40" y1="40" x2="40" y2="4" stroke="#5b7f95" strokeWidth="1.8" strokeLinecap="round" />
        </g>
        <circle cx="40" cy="40" r="3.5" fill="#5b7f95" />
        <circle cx="54" cy="27" r="3" fill="#34d399" className="fx-twinkle" />
        <circle cx="28" cy="52" r="2.5" fill="#7c9eb2" />
      </svg>
    </div>
    <div>
      <div className="text-[11px] font-bold text-[#2d3748] leading-tight">{label}</div>
      <div className="text-[10px] font-medium text-[#718096] leading-tight mt-0.5">{sublabel}</div>
    </div>
  </div>
);

interface BentoModuleGridProps {
  title: string;
  modules: string[];
}

export const BentoModuleGrid: React.FC<BentoModuleGridProps> = ({ title, modules }) => (
  <div className="space-y-2">
    <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#5b7f95]">
      {title}
    </div>
    <div className="flex flex-wrap gap-1.5">
      {modules.map((m) => (
        <span key={m} className="bento-mini-pill px-2 py-0.5">
          {m}
        </span>
      ))}
    </div>
  </div>
);

interface BentoQaBarProps {
  label: string;
  badge: string;
  pct?: number;
}

export const BentoQaBar: React.FC<BentoQaBarProps> = ({ label, badge, pct = 100 }) => {
  const { ref, inView } = useInViewOnce(0.2);
  return (
    <div ref={ref} className="space-y-1">
      <div className="flex items-center justify-between gap-2 text-[11px]">
        <span className="font-bold text-[#2d3748]">{label}</span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="w-2.5 h-2.5" />
          {badge}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-[#dce7ef] overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: inView ? `${pct}%` : '0%',
            background: 'linear-gradient(90deg, #7c9eb2 0%, #34d399 100%)',
            transition: 'width 950ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      </div>
    </div>
  );
};

interface BentoFourPillarsProps {
  language: 'vi' | 'en';
  context: string;
  goal: string;
  role: string;
  solution: string;
}

/**
 * Mandatory 4-pillar story strip (Context · Goal · Role · Solution) in Serenity `.neu-inset`.
 */
export const BentoFourPillars: React.FC<BentoFourPillarsProps> = ({
  language,
  context,
  goal,
  role,
  solution,
}) => {
  const items = [
    { icon: AlertCircle, title: language === 'en' ? 'Context & Problem' : 'Bối cảnh bài toán', body: context },
    { icon: Target, title: language === 'en' ? 'Objective' : 'Mục tiêu', body: goal },
    { icon: UserCheck, title: language === 'en' ? 'Role & Contribution' : 'Vai trò & Đóng góp', body: role },
    { icon: Layers, title: language === 'en' ? 'Solution' : 'Giải pháp', body: solution },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
      {items.map((it) => {
        const Icon = it.icon;
        return (
          <div key={it.title} className="neu-inset p-3.5 space-y-1.5">
            <div className="text-[11px] font-bold text-[#2d3748] uppercase tracking-wider flex items-center gap-1.5">
              <Icon className="w-3.5 h-3.5 text-[#7c9eb2] shrink-0" />
              {it.title}
            </div>
            <p className="text-xs text-[#4a5568] leading-relaxed">
              <RichText text={it.body} />
            </p>
          </div>
        );
      })}
    </div>
  );
};
