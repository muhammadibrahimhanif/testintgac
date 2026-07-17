import { DUTY_AREAS } from "./constants";
import { addDays } from "./date-utils";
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

/** One greedy pass: fills every area's slots by lowest-tally-first, in the given area order. */
function attemptAssignment(
  areaOrder: DutyArea[],
  members: Member[],
  tally: Map<string, Map<string, number>>,
  areaYesterdayOf: Map<string, string>,
  rand: () => number
): { assignments: Record<string, string[]>; conflicts: number } {
  let pool = [...members];
  const assignments: Record<string, string[]> = {};
  let conflicts = 0;

  for (const area of areaOrder) {
    assignments[area.id] = [];
    for (let slot = 0; slot < area.capacity; slot++) {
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
 * Generates one day's duty roster.
 *
 * Rules implemented:
 * - Every member is assigned to exactly one area (capacities sum to the
 *   member count, so nobody sits out).
 * - "Distribute fairly across the period": each area slot is filled by
 *   whichever eligible member has done that area the fewest times so far
 *   this period (ties broken by the seeded RNG).
 * - "Avoid the same person/same area on consecutive days, whenever
 *   possible": since every member is only ever barred from the single
 *   area they had *yesterday* (out of four areas), a fully conflict-free
 *   assignment always exists — but a single greedy pass in a *fixed*
 *   area order can still paint itself into a corner on whichever area is
 *   processed last, since by then the leftover pool is whatever's left
 *   with no say in the matter. So this retries the greedy pass with a
 *   freshly shuffled area order (still driven by the same seeded RNG, so
 *   the overall result stays deterministic for a given date) until it
 *   finds a zero-conflict attempt, and only falls back to the
 *   least-bad attempt in the essentially-impossible case that none of
 *   the retries land on zero.
 */
export function generateDutyDay(
  date: string,
  members: Member[],
  history: DutySchedule
): DutyDayRecord {
  const rand = mulberry32(seedFromString(date));

  const tally = new Map<string, Map<string, number>>();
  for (const m of members) {
    tally.set(m.id, new Map(DUTY_AREAS.map((a) => [a.id, 0])));
  }
  for (const [recordDate, record] of Object.entries(history)) {
    if (recordDate >= date) continue;
    for (const area of DUTY_AREAS) {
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
      for (const memberId of yesterday.assignments[area.id] ?? []) {
        areaYesterdayOf.set(memberId, area.id);
      }
    }
  }

  let best: { assignments: Record<string, string[]>; conflicts: number } | null = null;
  const MAX_ATTEMPTS = 300;
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const areaOrder = shuffle(DUTY_AREAS, rand);
    // Tally is only read (lowestCount lookups), never mutated mid-attempt,
    // so every attempt starts from the same fairness baseline — retries
    // explore different *orderings*, not different fairness states.
    const result = attemptAssignment(areaOrder, members, tally, areaYesterdayOf, rand);
    if (!best || result.conflicts < best.conflicts) best = result;
    if (best.conflicts === 0) break;
  }

  return { date, assignments: best!.assignments, hadConflicts: best!.conflicts > 0 };
}

