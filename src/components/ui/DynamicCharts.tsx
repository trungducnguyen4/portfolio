import React from 'react';
import { useInViewOnce } from './MotionPrimitives';

interface RadialScoreGaugeProps {
  value: number;
  max?: number;
  label: string;
  sublabel?: string;
  displayValue?: string;
  size?: number;
  strokeColor?: string;
  className?: string;
}

/**
 * Zero-dependency animated SVG radial gauge with draw-on-scroll stroke transition.
 */
export const RadialScoreGauge: React.FC<RadialScoreGaugeProps> = ({
  value,
  max = 100,
  label,
  sublabel,
  displayValue,
  size = 68,
  strokeColor = '#7c9eb2',
  className = '',
}) => {
  const { ref, inView } = useInViewOnce(0.25);
  const strokeWidth = Math.max(5, Math.round(size * 0.1));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(1, value / max));
  const targetOffset = circumference * (1 - clamped);

  return (
    <div ref={ref} className={`flex items-center gap-3 ${className}`}>
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#dce7ef"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={inView ? targetOffset : circumference}
            style={{
              transition: 'stroke-dashoffset 1100ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono font-bold text-[#2d3748] tabular-nums" style={{ fontSize: Math.max(10, Math.round(size * 0.21)) }}>
            {displayValue ?? `${Math.round(clamped * 100)}%`}
          </span>
        </div>
      </div>
      {(label || sublabel) && (
        <div className="min-w-0">
          <div className="text-xs font-bold text-[#2d3748] leading-snug">{label}</div>
          {sublabel && <div className="text-[11px] font-medium text-[#718096] leading-snug mt-0.5">{sublabel}</div>}
        </div>
      )}
    </div>
  );
};

export interface ComparisonBarItem {
  label: string;
  beforeLabel: string;
  afterLabel: string;
  /** Percentage of the bar width for before (0-100) */
  beforePct: number;
  /** Percentage of the bar width for after (0-100) */
  afterPct: number;
  color?: string;
}

interface ImpactComparisonBarsProps {
  items: ComparisonBarItem[];
  beforeTitle?: string;
  afterTitle?: string;
}

/**
 * Animated horizontal before/after bars (grow smoothly when scrolled into view).
 */
export const ImpactComparisonBars: React.FC<ImpactComparisonBarsProps> = ({
  items,
  beforeTitle = 'Trước',
  afterTitle = 'Sau tối ưu',
}) => {
  const { ref, inView } = useInViewOnce(0.2);

  return (
    <div ref={ref} className="space-y-3">
      <div className="flex items-center justify-end gap-4 text-[10.5px] font-bold text-[#718096]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#cbd5e1]" />
          {beforeTitle}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#7c9eb2]" />
          {afterTitle}
        </span>
      </div>
      {items.map((item, idx) => (
        <div key={idx} className="space-y-1.5">
          <div className="flex items-center justify-between text-xs gap-2">
            <span className="font-bold text-[#2d3748]">{item.label}</span>
            <span className="font-mono text-[11px] font-semibold text-[#5b7f95] shrink-0">
              {item.beforeLabel} → <strong className="text-[#2d3748]">{item.afterLabel}</strong>
            </span>
          </div>
          <div className="space-y-1">
            <div className="h-2 rounded-full bg-[#e2e8f0]/70 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#cbd5e1]"
                style={{
                  width: inView ? `${item.beforePct}%` : '0%',
                  transition: `width 800ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 100}ms`,
                }}
              />
            </div>
            <div className="h-2.5 rounded-full bg-[#dce7ef]/80 overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: inView ? `${Math.max(4, item.afterPct)}%` : '0%',
                  background: item.color ?? 'linear-gradient(90deg, #7c9eb2 0%, #a8d5ba 100%)',
                  transition: `width 1050ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 100 + 120}ms`,
                }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

interface MiniSparklineProps {
  points: number[];
  color?: string;
  height?: number;
  width?: number;
  label?: string;
  badge?: string;
}

/**
 * Draw-on-scroll smooth SVG sparkline with pastel gradient area fill.
 */
export const MiniSparkline: React.FC<MiniSparklineProps> = ({
  points,
  color = '#7c9eb2',
  height = 44,
  width = 160,
  label,
  badge,
}) => {
  const { ref, inView } = useInViewOnce(0.2);
  if (points.length < 2) return null;

  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const pad = 4;

  const coords = points.map((p, i) => {
    const x = pad + (i / (points.length - 1)) * (width - pad * 2);
    const y = height - pad - ((p - min) / range) * (height - pad * 2);
    return { x, y };
  });

  const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${height} L ${coords[0].x.toFixed(1)} ${height} Z`;
  const gradId = `spark-grad-${label?.replace(/\W+/g, '') || 'default'}`;
  const pathLength = width * 1.4;

  return (
    <div ref={ref} className="space-y-1.5">
      {(label || badge) && (
        <div className="flex items-center justify-between gap-2">
          {label && <span className="text-[11px] font-bold text-[#4a5568]">{label}</span>}
          {badge && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#edf3f7] text-[#456072] border border-[#c3d6e3]">
              {badge}
            </span>
          )}
        </div>
      )}
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-11 overflow-visible">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path
          d={areaPath}
          fill={`url(#${gradId})`}
          style={{
            opacity: inView ? 1 : 0,
            transition: 'opacity 700ms ease 250ms',
          }}
        />
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={pathLength}
          strokeDashoffset={inView ? 0 : pathLength}
          style={{
            transition: 'stroke-dashoffset 1150ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
        <circle
          cx={coords[coords.length - 1].x}
          cy={coords[coords.length - 1].y}
          r={3.5}
          fill={color}
          className={inView ? 'fx-twinkle' : 'opacity-0'}
        />
      </svg>
    </div>
  );
};
