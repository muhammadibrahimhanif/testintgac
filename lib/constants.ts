import type { ChecklistItemDef, DutyArea, LeadershipPeriod, Member, PrayerCategory } from "./types";

export const APP_NAME = "IDN Academy";

export const LEADERSHIP_PERIOD: LeadershipPeriod = {
  start: "2026-12-19",
  end: "2027-01-02",
};

export const DEFAULT_MEMBERS: Member[] = [
  { id: "adly", name: "Adly", includePiket: true, includeIbadah: true },
  { id: "noval", name: "Noval", includePiket: true, includeIbadah: true },
  { id: "hilman", name: "Hilman", includePiket: true, includeIbadah: true },
  { id: "andryan", name: "Andryan", includePiket: true, includeIbadah: true },
  // Ketua periode 19 Des – 2 Jan tidak ikut piket harian
  { id: "hanif", name: "Hanif", includePiket: false, includeIbadah: true },
  { id: "ridho", name: "Ridho", includePiket: true, includeIbadah: true },
  { id: "fajru", name: "Fajru", includePiket: true, includeIbadah: true },
  { id: "rizal", name: "Rizal", includePiket: true, includeIbadah: true },
  { id: "angga", name: "Angga", includePiket: true, includeIbadah: true },
  { id: "yazid", name: "Yazid", includePiket: true, includeIbadah: true, fixedArea: "asrama" },
  { id: "kahfi", name: "Kahfi", includePiket: true, includeIbadah: true },
  // Anggota piket saja (tidak masuk laporan ibadah)
  { id: "eko", name: "Eko", includePiket: true, includeIbadah: false },
  { id: "rafif", name: "Rafif", includePiket: true, includeIbadah: false },
  { id: "daffa", name: "Daffa", includePiket: true, includeIbadah: false },
  { id: "farid", name: "Farid", includePiket: true, includeIbadah: false },
];

export const DUTY_AREAS: DutyArea[] = [
  { id: "pantry-atas", name: "Pantry Atas", weight: 4 },
  { id: "meja-makan", name: "Meja Makan", weight: 3 },
  { id: "meja-belajar", name: "Meja Belajar", weight: 3 },
  { id: "rooftop", name: "Rooftop", weight: 3, optional: true },
  { id: "asrama", name: "Asrama", weight: 0, fixedOnly: true },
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
  members: "idn-academy:2026-12:members",
  dutySchedule: "idn-academy:2026-12:duty-schedule",
  prayerRecords: "idn-academy:2026-12:prayer-records",
  checklist: "idn-academy:2026-12:checklist",
} as const;
