import { DUTY_AREAS } from "./constants";
import { addDays, isDefaultRooftopDay } from "./date-utils";
import type { DutyArea, DutyDayRecord, DutySchedule, Member } from "./types";

// Tiny seeded PRNG (mulberry32) so the whole generation — including which
// of several retry attempts gets used — is reproducible for a given date,
// rather than relying on Math.random().
function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seedFromString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(h, 31) + s.charCodeAt(i)) | 0;
  return h;
}

function shuffle<T>(arr: T[], rand: () => number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Splits `totalMembers` across `areas` using largest-remainder allocation:
 * - 13 members with Rooftop ON  (weights 4,3,3,3) -> 4, 3, 3, 3
 * - 13 members with Rooftop OFF (weights 4,3,3)   -> 5, 4, 4
 */
export function computeAreaCapacities(areas: DutyArea[], totalMembers: number): Map<string, number> {
  const capacities = new Map<string, number>();
  if (areas.length === 0) return capacities;

  const totalWeight = areas.reduce((sum, a) => sum + a.weight, 0);
  if (totalWeight <= 0) {
    for (const a of areas) capacities.set(a.id, 0);
    return capacities;
  }

  const shares = areas.map((area, index) => {
    const exact = (area.weight / totalWeight) * totalMembers;
    const base = Math.floor(exact);
    return { id: area.id, base, remainder: exact - base, index };
  });

  const remaining = totalMembers - shares.reduce((sum, s) => sum + s.base, 0);
  const byRemainder = [...shares].sort(
    (a, b) => b.remainder - a.remainder || a.index - b.index
  );
  for (let i = 0; i < remaining; i++) {
    byRemainder[i % byRemainder.length].base++;
  }

  for (const s of shares) capacities.set(s.id, s.base);
  return capacities;
}

/** One greedy pass: fills every active area's slots by lowest-tally-first, in the given area order. */
function attemptAssignment(
  areaOrder: DutyArea[],
  capacities: Map<string, number>,
  members: Member[],
  tally: Map<string, Map<string, number>>,
  areaYesterdayOf: Map<string, string>,
  rand: () => number
): { assignments: Record<string, string[]>; conflicts: number } {
  let pool = [...members];
  const assignments: Record<string, string[]> = {};
  let conflicts = 0;

  for (const area of areaOrder) {
    const cap = capacities.get(area.id) ?? 0;
    assignments[area.id] = [];
    for (let slot = 0; slot < cap && pool.length > 0; slot++) {
      let eligible = pool.filter((m) => areaYesterdayOf.get(m.id) !== area.id);
      if (eligible.length === 0) {
        eligible = pool; // truly no option left — relax for just this slot
        conflicts++;
      }

      const lowestCount = Math.min(...eligible.map((m) => tally.get(m.id)!.get(area.id)!));
      const candidates = eligible.filter((m) => tally.get(m.id)!.get(area.id) === lowestCount);
      const chosen = candidates[Math.floor(rand() * candidates.length)];

      assignments[area.id].push(chosen.id);
      pool = pool.filter((m) => m.id !== chosen.id);
    }
  }

  return { assignments, conflicts };
}

/**
 * Generates one day's duty roster:
 * - Fixed members (`fixedArea`, e.g. Yazid -> Asrama) are always placed in their fixed area.
 * - Remaining active piket members (`includePiket && !fixedArea`) are distributed across active
 *   random areas (`Pantry Atas`, `Meja Makan`, `Meja Belajar`, and `Rooftop` when enabled),
 *   balancing cumulative area counts across the period and avoiding back-to-back repeats.
 */
export function generateDutyDay(
  date: string,
  members: Member[],
  history: DutySchedule,
  options?: { includeRooftop?: boolean; seedSalt?: string }
): DutyDayRecord {
  const includeRooftop = options?.includeRooftop ?? isDefaultRooftopDay(date);
  const activeRandomAreas = DUTY_AREAS.filter(
    (a) => !a.fixedOnly && (!a.optional || includeRooftop)
  );
  const fixedAreas = DUTY_AREAS.filter((a) => a.fixedOnly);

  const piketMembers = members.filter((m) => m.includePiket);
  const fixedMembers = piketMembers.filter((m) => Boolean(m.fixedArea));
  const randomMembers = piketMembers.filter((m) => !m.fixedArea);

  const rand = mulberry32(
    seedFromString(`${date}:${includeRooftop ? "rt" : "no-rt"}:${options?.seedSalt ?? ""}`)
  );

  const tally = new Map<string, Map<string, number>>();
  for (const m of randomMembers) {
    tally.set(m.id, new Map(activeRandomAreas.map((a) => [a.id, 0])));
  }
  for (const [recordDate, record] of Object.entries(history)) {
    if (recordDate >= date) continue;
    for (const area of activeRandomAreas) {
      for (const memberId of record.assignments[area.id] ?? []) {
        const memberTally = tally.get(memberId);
        if (memberTally) memberTally.set(area.id, (memberTally.get(area.id) ?? 0) + 1);
      }
    }
  }

  const yesterday = history[addDays(date, -1)];
  const areaYesterdayOf = new Map<string, string>();
  if (yesterday) {
    for (const area of DUTY_AREAS) {
      if (area.fixedOnly) continue;
      for (const memberId of yesterday.assignments[area.id] ?? []) {
        areaYesterdayOf.set(memberId, area.id);
      }
    }
  }

  const capacities = computeAreaCapacities(activeRandomAreas, randomMembers.length);

  let best: { assignments: Record<string, string[]>; conflicts: number } | null = null;
  const MAX_ATTEMPTS = 300;
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const areaOrder = shuffle(activeRandomAreas, rand);
    const result = attemptAssignment(areaOrder, capacities, randomMembers, tally, areaYesterdayOf, rand);
    if (!best || result.conflicts < best.conflicts) best = result;
    if (best.conflicts === 0) break;
  }

  const assignments: Record<string, string[]> = {};
  for (const area of DUTY_AREAS) {
    if (area.fixedOnly) {
      const assigned = fixedMembers.filter((m) => m.fixedArea === area.id).map((m) => m.id);
      if (assigned.length > 0) assignments[area.id] = assigned;
    } else if (!area.optional || includeRooftop) {
      assignments[area.id] = best?.assignments[area.id] ?? [];
    }
  }

  // Fallback: if a fixed member points to a non-fixedOnly area, leave fixedAreas cleanly handled
  for (const area of fixedAreas) {
    if (!assignments[area.id]) assignments[area.id] = [];
  }

  return {
    date,
    assignments,
    hadConflicts: (best?.conflicts ?? 0) > 0,
    includeRooftop,
  };
}
