// Core domain types for the IDN Academy Leader Dashboard.
// Everything lives in localStorage — see hooks/use-local-storage.ts.

export interface Member {
  id: string; // stable slug, e.g. "adly" — never shown to the user, safe to keep
  //           even if the display name is edited later.
  name: string;
  includePiket: boolean; // false for Ketua while leading, so excluded from piket rotation
  includeIbadah: boolean; // false for piket-only members
  fixedArea?: string; // e.g. "asrama" — always assigned to this area when includePiket is true
}

export interface DutyArea {
  id: string;
  name: string;
  /** Relative weight used to compute daily capacity across active random areas. */
  weight: number;
  /** Optional area (e.g. Rooftop) that is only active on scheduled/toggled days. */
  optional?: boolean;
  /** Area filled only by members with matching fixedArea (e.g. Asrama -> Yazid). */
  fixedOnly?: boolean;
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
  cuti: "#",
  dapur: "👨‍🍳",
};

export const UNRECORDED_SYMBOL = "()";

export const STATUS_LABEL: Record<StatusCode, string> = {
  hadir: "Hadir",
  absen: "Tidak Hadir",
  izin: "Izin",
  cuti: "Cuti",
  dapur: "Dapur",
};

export const PRAYER_LEGEND_ITEMS = [
  `${STATUS_SYMBOL.hadir}=${STATUS_LABEL.hadir}`,
  `${STATUS_SYMBOL.absen}=${STATUS_LABEL.absen}`,
  `${STATUS_SYMBOL.izin}=${STATUS_LABEL.izin}`,
  `${STATUS_SYMBOL.cuti}=${STATUS_LABEL.cuti}`,
  `${UNRECORDED_SYMBOL}=kosong`,
  `${STATUS_SYMBOL.dapur}=${STATUS_LABEL.dapur}`,
];

/** date (YYYY-MM-DD) -> record */
export interface DutyDayRecord {
  date: string;
  assignments: Record<string, string[]>; // areaId -> memberId[]
  hadConflicts: boolean; // true if the "no repeat vs. yesterday" rule had to be relaxed somewhere
  includeRooftop?: boolean;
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
