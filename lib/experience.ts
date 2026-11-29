import { ExperienceItem } from "@/types/portfolio";

interface YearMonth {
  year: number;
  month: number; // 0-indexed (0 = Jan, 11 = Dec)
}

/**
 * Timezone-safe parser for YYYY-MM-DD strings.
 * Avoids local timezone shifts when parsing ISO date strings.
 */
function parseIsoYearMonth(isoDate: string): YearMonth | null {
  const match = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(isoDate.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  if (month < 0 || month > 11) return null;
  return { year, month };
}

function toMonthIndex(ym: YearMonth): number {
  return ym.year * 12 + ym.month;
}

function getReferenceYearMonth(referenceDate: Date = new Date()): YearMonth {
  return {
    year: referenceDate.getUTCFullYear(),
    month: referenceDate.getUTCMonth(),
  };
}

/**
 * Calculates inclusive whole months between startIso and endIso (or referenceDate).
 */
export function getMonthsBetween(
  startIso: string,
  endIso: string | null | undefined,
  referenceDate: Date = new Date()
): number {
  const start = parseIsoYearMonth(startIso);
  if (!start) return 0;

  const end = endIso ? parseIsoYearMonth(endIso) : getReferenceYearMonth(referenceDate);
  if (!end) return 0;

  return Math.max(1, toMonthIndex(end) - toMonthIndex(start) + 1);
}

/**
 * Formats a month count into "X Years, Y Months" (or "Y Months" if under 1 year).
 */
export function formatDuration(totalMonths: number): string {
  if (totalMonths < 12) {
    return `${totalMonths} Month${totalMonths === 1 ? "" : "s"}`;
  }
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const yearPart = `${years} Year${years === 1 ? "" : "s"}`;
  if (months === 0) return yearPart;
  return `${yearPart}, ${months} Month${months === 1 ? "" : "s"}`;
}

/**
 * Computes total career months dynamically by merging overlapping
 * employment intervals so overlapping roles are never double-counted.
 */
export function getTotalExperienceMonths(
  experiences: ExperienceItem[],
  referenceDate: Date = new Date()
): number {
  const intervals: Array<[number, number]> = [];
  const refIndex = toMonthIndex(getReferenceYearMonth(referenceDate));

  for (const exp of experiences) {
    if (!exp.startDate) continue;
    const start = parseIsoYearMonth(exp.startDate);
    if (!start) continue;

    const endYm =
      exp.endDate === null || exp.endDate === undefined || exp.current
        ? getReferenceYearMonth(referenceDate)
        : parseIsoYearMonth(exp.endDate);

    const startIdx = toMonthIndex(start);
    const endIdx = endYm ? toMonthIndex(endYm) : refIndex;
    if (endIdx >= startIdx) {
      intervals.push([startIdx, endIdx]);
    }
  }

  if (intervals.length === 0) return 0;

  // Sort by start month and merge overlapping or adjacent intervals
  intervals.sort((a, b) => a[0] - b[0]);
  const merged: Array<[number, number]> = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    const [currStart, currEnd] = intervals[i];
    const last = merged[merged.length - 1];
    if (currStart <= last[1] + 1) {
      last[1] = Math.max(last[1], currEnd);
    } else {
      merged.push([currStart, currEnd]);
    }
  }

  return merged.reduce((sum, [start, end]) => sum + (end - start + 1), 0);
}

/**
 * Returns a concise dynamic experience badge string, e.g. "1.5+ yrs"
 */
export function getDynamicExperienceShort(
  experiences: ExperienceItem[],
  referenceDate: Date = new Date()
): string {
  const months = getTotalExperienceMonths(experiences, referenceDate);
  if (months < 12) return `${months} mos`;
  const yearsDecimal = Math.floor((months / 12) * 10) / 10;
  return `${yearsDecimal}+ yrs`;
}

/**
 * Returns a full dynamic experience label, e.g. "1.5+ Years of Experience"
 */
export function getDynamicExperienceLabel(
  experiences: ExperienceItem[],
  referenceDate: Date = new Date()
): string {
  const months = getTotalExperienceMonths(experiences, referenceDate);
  if (months < 12) return `${months} Months of Experience`;
  const yearsDecimal = Math.floor((months / 12) * 10) / 10;
  return `${yearsDecimal}+ Years of Experience`;
}

/**
 * Returns formatted duration for an individual role.
 */
export function getRoleDuration(
  exp: ExperienceItem,
  referenceDate: Date = new Date()
): string {
  if (!exp.startDate) return "";
  const months = getMonthsBetween(
    exp.startDate,
    exp.current ? null : exp.endDate ?? null,
    referenceDate
  );
  return formatDuration(months);
}
