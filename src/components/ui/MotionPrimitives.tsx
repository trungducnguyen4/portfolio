import React, { useEffect, useRef, useState } from 'react';

/**
 * Scroll-linked progress bar fixed cleanly beneath the navbar.
 */
export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setProgress(pct);
    };
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        update();
      });
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-transparent pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-[#7c9eb2] via-[#9f8fb8] to-[#a8d5ba] transition-[width] duration-75 ease-out rounded-r-full"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

/**
 * Hook that flips true once an element enters the viewport.
 */
export function useInViewOnce(threshold = 0.25) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

interface AnimatedCounterProps {
  value: string;
  className?: string;
  durationMs?: number;
}

/**
 * Parses a display string like "40+ users", "-80%", "8.34", "$0/tháng", "95%+"
 * and animates only the numeric portion smoothly once scrolled into view.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  className = '',
  durationMs = 950,
}) => {
  const { ref, inView } = useInViewOnce(0.2);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const match = value.match(/^([^0-9-]*)(-?\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }
    const [, prefix, numStr, suffix] = match;
    const target = Number(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || Number.isNaN(target)) {
      setDisplay(value);
      return;
    }

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;
      setDisplay(`${prefix}${current.toFixed(decimals)}${suffix}`);
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, value, durationMs]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
};

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/**
 * Interactive soft spotlight container that tracks cursor position via CSS variables.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  onMouseMove,
  ...rest
}) => {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
    onMouseMove?.(e);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`fx-spotlight ${className}`}
      {...rest}
    >
      <div className="relative z-[1]">{children}</div>
    </div>
  );
};
