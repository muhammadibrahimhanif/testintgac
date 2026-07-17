import type { ChecklistItemDef, DutyArea, LeadershipPeriod, Member, PrayerCategory } from "./types";

export const APP_NAME = "IDN Academy";

export const LEADERSHIP_PERIOD: LeadershipPeriod = {
  start: "2026-07-18",
  end: "2026-07-31",
};

export const DEFAULT_MEMBERS: Member[] = [
  { id: "adly", name: "Adly" },
  { id: "naufal", name: "Naufal" },
  { id: "hilman", name: "Hilman" },
  { id: "andryan", name: "Andryan" },
  { id: "hanif", name: "Hanif" },
  { id: "ridho", name: "Ridho" },
  { id: "fajru", name: "Fajru" },
  { id: "rizal", name: "Rizal" },
  { id: "angga", name: "Angga" },
];

export const DUTY_AREAS: DutyArea[] = [
  { id: "asrama", name: "Asrama", capacity: 3 },
  { id: "pantry-atas", name: "Pantry Atas", capacity: 1 },
  { id: "meja-makan", name: "Meja Makan", capacity: 2 },
  { id: "meja-belajar-bawah", name: "Meja Belajar Bawah", capacity: 3 },
];

export const PRAYER_CATEGORIES: PrayerCategory[] = [
  { id: "subuh-berjamaah", name: "Sholat Subuh Berjamaah" },
  { id: "halaqoh-subuh", name: "Halaqoh Subuh" },
  { id: "belajar-diniyyah", name: "Belajar Diniyyah" },
  { id: "halaqah-magrib", name: "Halaqah Magrib" },
];

export const CHECKLIST_ITEMS: ChecklistItemDef[] = [
  { id: "foto-pantry-atas", label: "Foto Pantry Atas setelah piket" },
  { id: "foto-meja-makan-atas", label: "Foto Meja Makan lantai atas setelah piket" },
  { id: "foto-pantry-bawah", label: "Foto Pantry Bawah setelah piket" },
  { id: "foto-asrama", label: "Foto Asrama setelah piket" },
  { id: "mesin-cuci-listrik", label: "Listrik dimatikan", group: "Mesin cuci atas" },
  { id: "mesin-cuci-lampu", label: "Lampu dimatikan", group: "Mesin cuci atas" },
  { id: "mesin-cuci-plastik", label: "Ditutup plastik", group: "Mesin cuci atas" },
];

export const STORAGE_KEYS = {
  members: "idn-academy:members",
  dutySchedule: "idn-academy:duty-schedule",
  prayerRecords: "idn-academy:prayer-records",
  checklist: "idn-academy:checklist",
} as const;
