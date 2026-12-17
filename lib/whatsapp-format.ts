import { DUTY_AREAS, PRAYER_CATEGORIES } from "./constants";
import { dateRange, formatIndoDate, formatIndoRange } from "./date-utils";
import {
  PRAYER_LEGEND_ITEMS,
  STATUS_SYMBOL,
  UNRECORDED_SYMBOL,
  type DutyDayRecord,
  type Member,
  type PrayerRecords,
  type StatusCode,
} from "./types";

function nameOf(members: Member[], id: string): string {
  return members.find((m) => m.id === id)?.name ?? id;
}

/**
 * Reproduces:
 *   Piket 19 Desember 2026
 *
 *   Pantry Atas: Adly, Noval, Hilman, Andryan, Ridho
 *
 *   Meja Makan: Fajru, Rizal, Angga, Kahfi
 *
 *   Meja Belajar: Eko, Rafif, Daffa, Farid
 *
 *   Asrama: Yazid
 */
export function formatDutyMessage(record: DutyDayRecord, members: Member[]): string {
  const lines: string[] = [`Piket ${formatIndoDate(record.date)}`, ""];

  const activeAreas = DUTY_AREAS.filter((area) => (record.assignments[area.id] ?? []).length > 0);
  activeAreas.forEach((area, i) => {
    const names = (record.assignments[area.id] ?? []).map((id) => nameOf(members, id));
    lines.push(`${area.name}: ${names.join(", ")}`);
    if (i < activeAreas.length - 1) lines.push("");
  });

  return lines.join("\n");
}

/**
 * Reproduces:
 *   _LAPORAN HARIAN_
 *   _19 - 25 Desember 2026_
 *
 *   _Sholat Subuh Berjamaah:_
 *   Adly (i)✅✅✅
 *   ...
 *
 *   _Keterangan:_
 *   ✅=Hadir
 *   ❌=Tidak Hadir
 *   (i)=Izin
 *   #=Cuti
 *   ()=kosong
 *   👨‍🍳=Dapur
 */
export function formatPrayerMessage(
  startDate: string,
  endDate: string,
  members: Member[],
  records: PrayerRecords
): string {
  const days = dateRange(startDate, endDate);
  const ibadahMembers = members.filter((m) => m.includeIbadah);
  const lines: string[] = [
    "_LAPORAN HARIAN_",
    `_${formatIndoRange(startDate, endDate)}_`,
    "",
  ];

  for (const category of PRAYER_CATEGORIES) {
    lines.push(`_${category.name}:_`);
    for (const member of ibadahMembers) {
      const icons = days
        .map((day) => {
          const status: StatusCode | undefined = records[day]?.[category.id]?.[member.id];
          return status ? STATUS_SYMBOL[status] : UNRECORDED_SYMBOL;
        })
        .join("");
      lines.push(`${member.name} ${icons}`);
    }
    lines.push("");
  }

  lines.push("_Keterangan:_", ...PRAYER_LEGEND_ITEMS);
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
  const ibadahMembers = members.filter((m) => m.includeIbadah);
  let count = 0;
  for (const day of days) {
    for (const category of PRAYER_CATEGORIES) {
      for (const member of ibadahMembers) {
        if (!records[day]?.[category.id]?.[member.id]) count++;
      }
    }
  }
  return count;
}
