// Every date in this app is a plain "YYYY-MM-DD" calendar string — never a
// Date object in state/storage. Date objects are only constructed here,
// internally, for arithmetic, and always pinned to UTC noon so that no
// timezone (Jakarta is UTC+7) or DST rule can shift a calendar date by a day.

const MONTHS_ID = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

const WEEKDAYS_ID = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function toUtcNoon(dateStr: string): Date {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
}

function fromUtcNoon(date: Date): string {
  return `${date.getUTCFullYear()}-${pad2(date.getUTCMonth() + 1)}-${pad2(date.getUTCDate())}`;
}

/** Today's date on the device's local clock, as YYYY-MM-DD. */
export function todayStr(): string {
  const now = new Date();
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
}

export function addDays(dateStr: string, delta: number): string {
  const d = toUtcNoon(dateStr);
  d.setUTCDate(d.getUTCDate() + delta);
  return fromUtcNoon(d);
}

/** endStr - startStr, in whole days. */
export function diffDays(startStr: string, endStr: string): number {
  return Math.round((toUtcNoon(endStr).getTime() - toUtcNoon(startStr).getTime()) / 86_400_000);
}

export function clampDate(dateStr: string, min: string, max: string): string {
  if (dateStr < min) return min;
  if (dateStr > max) return max;
  return dateStr;
}

/** All calendar dates from start to end inclusive. Bails out after 5 years as a runaway-loop guard. */
export function dateRange(startStr: string, endStr: string): string[] {
  const out: string[] = [];
  let cur = startStr;
  let guard = 0;
  while (cur <= endStr && guard < 1830) {
    out.push(cur);
    cur = addDays(cur, 1);
    guard++;
  }
  return out;
}

/** "18 Juli 2026" */
export function formatIndoDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  return `${d} ${MONTHS_ID[m - 1]} ${y}`;
}

/** 0 = Minggu, 1 = Senin, ..., 4 = Kamis, ..., 6 = Sabtu */
export function getUtcWeekday(dateStr: string): number {
  return toUtcNoon(dateStr).getUTCDay();
}

/**
 * Default schedule for Rooftop duty (Opsi A):
 * alternating days with Thursday always active (Senin, Kamis, Sabtu ->
 * 19, 21, 24, 26, 28, 31 Des & 2 Jan).
 */
export function isDefaultRooftopDay(dateStr: string): boolean {
  const day = getUtcWeekday(dateStr);
  return day === 1 || day === 4 || day === 6;
}

/** "Kamis, 18 Juli 2026" */
export function formatIndoDateFull(dateStr: string): string {
  const weekday = WEEKDAYS_ID[getUtcWeekday(dateStr)];
  return `${weekday}, ${formatIndoDate(dateStr)}`;
}

/**
 * "18 Juli 2026"                  (single day)
 * "18 - 20 Juli 2026"             (same month)
 * "28 Juli - 2 Agustus 2026"      (crosses months)
 * "28 Des 2026 - 2 Jan 2027"      (crosses years)
 */
export function formatIndoRange(startStr: string, endStr: string): string {
  if (startStr === endStr) return formatIndoDate(startStr);
  const [ay, am, ad] = startStr.split("-").map(Number);
  const [by, bm, bd] = endStr.split("-").map(Number);
  if (ay === by && am === bm) return `${ad} - ${bd} ${MONTHS_ID[am - 1]} ${ay}`;
  if (ay === by) return `${ad} ${MONTHS_ID[am - 1]} - ${bd} ${MONTHS_ID[bm - 1]} ${ay}`;
  return `${ad} ${MONTHS_ID[am - 1]} ${ay} - ${bd} ${MONTHS_ID[bm - 1]} ${by}`;
}

/** 1-indexed day number within the period, clamped to [1, totalDays] even outside the range. */
export function dayNumberInPeriod(dateStr: string, period: { start: string; end: string }): number {
  const total = totalPeriodDays(period);
  const n = diffDays(period.start, dateStr) + 1;
  return Math.min(Math.max(n, 1), total);
}

export function totalPeriodDays(period: { start: string; end: string }): number {
  return diffDays(period.start, period.end) + 1;
}
