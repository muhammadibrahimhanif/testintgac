// Core domain types for the IDN Academy Leader Dashboard.
// Everything lives in localStorage — see hooks/use-local-storage.ts.

export interface Member {
  id: string; // stable slug, e.g. "adly" — never shown to the user, safe to keep
  //           even if the display name is edited later.
  name: string;
}

export interface DutyArea {
  id: string;
  name: string;
  capacity: number; // fixed number of people assigned per day
}

export interface PrayerCategory {
  id: string;
  name: string;
}

export type StatusCode = "hadir" | "absen" | "izin" | "cuti" | "dapur";

/** undefined = not yet recorded. Tap order also follows this array. */
export const STATUS_CYCLE: StatusCode[] = ["hadir", "absen", "izin", "cuti", "dapur"];

export const STATUS_SYMBOL: Record<StatusCode, string> = {
  hadir: "✅",
  absen: "❌",
  izin: "(i)",
  cuti: "(*)",
  dapur: "👨‍🍳",
};

export const STATUS_LABEL: Record<StatusCode, string> = {
  hadir: "Hadir",
  absen: "Tidak Hadir",
  izin: "Izin",
  cuti: "Cuti",
  dapur: "Dapur",
};

/** date (YYYY-MM-DD) -> record */
export interface DutyDayRecord {
  date: string;
  assignments: Record<string, string[]>; // areaId -> memberId[]
  hadConflicts: boolean; // true if the "no repeat vs. yesterday" rule had to be relaxed somewhere
}
export type DutySchedule = Record<string, DutyDayRecord>;

/** date -> categoryId -> memberId -> status (missing key = not yet recorded) */
export type PrayerRecords = Record<string, Record<string, Record<string, StatusCode>>>;

export interface ChecklistItemDef {
  id: string;
  label: string;
  group?: string;
}

/** date -> itemId -> checked */
export type ChecklistRecords = Record<string, Record<string, boolean>>;

export interface LeadershipPeriod {
  start: string; // YYYY-MM-DD
  end: string; // YYYY-MM-DD
}
