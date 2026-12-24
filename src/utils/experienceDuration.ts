import type { TimelineItem } from '../types/portfolio';

const EN_MONTHS: Record<string, number> = {
  jan: 1,
  feb: 2,
  mar: 3,
  apr: 4,
  may: 5,
  jun: 6,
  jul: 7,
  aug: 8,
  sep: 9,
  oct: 10,
  nov: 11,
  dec: 12,
};

const KNOWN_COMPLETED_MONTHS: Record<string, number> = {
  rikkei: 4,
  netviet: 4,
};

export interface ParsedDuration {
  months: number;
  isOngoing: boolean;
}

function parseMonthYear(raw: string): { year: number; month: number } | null {
  const s = raw.trim().toLowerCase();
  // Vietnamese: "tháng 07/2026" or "07/2026"
  const viMatch = s.match(/(\d{1,2})\s*\/\s*(\d{4})/);
  if (viMatch) {
    const month = Number(viMatch[1]);
    const year = Number(viMatch[2]);
    if (month >= 1 && month <= 12) return { year, month };
  }
  // English: "dec 2026"
  const enMatch = s.match(/([a-z]{3})[a-z]*\s+(\d{4})/);
  if (enMatch && EN_MONTHS[enMatch[1]]) {
    return { year: Number(enMatch[2]), month: EN_MONTHS[enMatch[1]] };
  }
  return null;
}

/**
 * Computes real-time duration in months for an experience item.
 * Ongoing jobs ("Hiện tại" / "Present") always count up to the current real-time date.
 */
export function computeJobDuration(item: Pick<TimelineItem, 'id' | 'period'>, now = new Date()): ParsedDuration {
  const period = item.period || '';
  const parts = period.split(/\s*[-–—]\s*/);
  const startRaw = parts[0] || '';
  const endRaw = parts[1] || '';

  const isOngoing =
    /hiện tại|present|now|current/i.test(endRaw) || !endRaw.trim();

  if (!isOngoing && KNOWN_COMPLETED_MONTHS[item.id]) {
    return { months: KNOWN_COMPLETED_MONTHS[item.id], isOngoing: false };
  }

  const start = parseMonthYear(startRaw);
  if (!start) {
    return { months: KNOWN_COMPLETED_MONTHS[item.id] ?? 0, isOngoing };
  }

  if (isOngoing) {
    const endYear = now.getFullYear();
    const endMonth = now.getMonth() + 1;
    const diff = (endYear - start.year) * 12 + (endMonth - start.month) + 1;
    return { months: Math.max(1, diff), isOngoing: true };
  }

  const end = parseMonthYear(endRaw);
  if (!end) {
    return { months: 1, isOngoing: false };
  }

  const diff = (end.year - start.year) * 12 + (end.month - start.month) + 1;
  return { months: Math.max(1, diff), isOngoing: false };
}

/**
 * Sums total software engineering experience months across all items (excluding non-tech `vco`).
 */
export function computeTotalExperienceMonths(experiences: TimelineItem[], now = new Date()): number {
  const relevant = experiences.filter((exp) => exp.id !== 'vco');
  if (relevant.length === 0) {
    // Fallback matching Rikkeisoft (4) + NetViet (4) + Lean Solutions (Dec 2026 -> real-time)
    const leanMonths = Math.max(1, (now.getFullYear() - 2026) * 12 + (now.getMonth() + 1 - 12) + 1);
    return 4 + 4 + leanMonths;
  }
  return relevant.reduce((sum, exp) => sum + computeJobDuration(exp, now).months, 0);
}

export function formatDurationLabel(months: number, isOngoing: boolean, language: 'vi' | 'en'): string {
  if (language === 'en') {
    const unit = months === 1 ? 'mo' : 'mos';
    return isOngoing ? `${months} ${unit} · Ongoing` : `${months} ${unit}`;
  }
  return isOngoing ? `${months} tháng · Đang làm` : `${months} tháng`;
}
