import { DUTY_AREAS, PRAYER_CATEGORIES } from "./constants";
import { dateRange, formatIndoDate, formatIndoRange } from "./date-utils";
import { STATUS_SYMBOL, type DutyDayRecord, type Member, type PrayerRecords, type StatusCode } from "./types";

function nameOf(members: Member[], id: string): string {
  return members.find((m) => m.id === id)?.name ?? id;
}

/**
 * Reproduces:
 *   Piket 18 Juli 2026
 *
 *   # Asrama
 *
 *   * Angga
 *   ...
 */
export function formatDutyMessage(record: DutyDayRecord, members: Member[]): string {
  const lines: string[] = [`Piket ${formatIndoDate(record.date)}`, ""];

  DUTY_AREAS.forEach((area, i) => {
    lines.push(`# ${area.name}`, "");
    for (const memberId of record.assignments[area.id] ?? []) {
      lines.push(`* ${nameOf(members, memberId)}`);
    }
    if (i < DUTY_AREAS.length - 1) lines.push("");
  });

  return lines.join("\n");
}

/**
 * Reproduces:
 *   Tanggal 18 - 20 Juli 2026
 *
 *   * Sholat Subuh Berjamaah:
 *     Adly ✅✅✅
 *     ...
 *
 *   (i) izin
 *   (*) cuti
 *   ❌/✅
 *   👨‍🍳 dapur
 *
 * Days with no recorded status fall back to ❌ in the text (WhatsApp
 * readers only know the 5 documented symbols) — the UI warns separately
 * before copying if the selected range has unrecorded entries, so this
 * default is a deliberate, visible choice rather than a silent one.
 */
export function formatPrayerMessage(
  startDate: string,
  endDate: string,
  members: Member[],
  records: PrayerRecords
): string {
  const days = dateRange(startDate, endDate);
  const lines: string[] = [`Tanggal ${formatIndoRange(startDate, endDate)}`, ""];

  for (const category of PRAYER_CATEGORIES) {
    lines.push(`* ${category.name}:`);
    for (const member of members) {
      const icons = days
        .map((day) => {
          const status: StatusCode | undefined = records[day]?.[category.id]?.[member.id];
          return status ? STATUS_SYMBOL[status] : "❌";
        })
        .join("");
      lines.push(`  ${member.name} ${icons}`);
    }
    lines.push("");
  }

  lines.push("(i) izin", "(*) cuti", "❌/✅", "👨\u200d🍳 dapur");
  return lines.join("\n");
}

/** Counts how many member/category/day cells in the range have no recorded status yet. */
export function countUnrecorded(
  startDate: string,
  endDate: string,
  members: Member[],
  records: PrayerRecords
): number {
  const days = dateRange(startDate, endDate);
  let count = 0;
  for (const day of days) {
    for (const category of PRAYER_CATEGORIES) {
      for (const member of members) {
        if (!records[day]?.[category.id]?.[member.id]) count++;
      }
    }
  }
  return count;
}
