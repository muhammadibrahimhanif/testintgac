"use client";

import { useEffect, useState } from "react";
import { AppHeader } from "@/components/shared/app-header";
import { LeadershipProgressCard } from "@/components/dashboard/leadership-progress-card";
import { DutySummaryCard } from "@/components/dashboard/duty-summary-card";
import { ChecklistSummaryCard } from "@/components/dashboard/checklist-summary-card";
import { PrayerSummaryCard } from "@/components/dashboard/prayer-summary-card";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { DEFAULT_MEMBERS, LEADERSHIP_PERIOD, STORAGE_KEYS } from "@/lib/constants";
import { clampDate, dayNumberInPeriod, todayStr, totalPeriodDays } from "@/lib/date-utils";
import type { ChecklistRecords, DutySchedule, Member, PrayerRecords } from "@/lib/types";

export default function DashboardPage() {
  // today is computed on the client only — avoids any server/client date mismatch
  // (the server has no meaningful "today" for a client-only tool like this).
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(todayStr()), []);

  const [members] = useLocalStorage<Member[]>(STORAGE_KEYS.members, DEFAULT_MEMBERS);
  const [dutySchedule] = useLocalStorage<DutySchedule>(STORAGE_KEYS.dutySchedule, {});
  const [prayerRecords] = useLocalStorage<PrayerRecords>(STORAGE_KEYS.prayerRecords, {});
  const [checklist] = useLocalStorage<ChecklistRecords>(STORAGE_KEYS.checklist, {});

  if (!today) return null; // one-tick render gap while the client clock resolves

  const clampedToday = clampDate(today, LEADERSHIP_PERIOD.start, LEADERSHIP_PERIOD.end);
  const dayNumber = dayNumberInPeriod(today, LEADERSHIP_PERIOD);
  const totalDays = totalPeriodDays(LEADERSHIP_PERIOD);

  return (
    <div className="flex flex-col gap-4 px-4">
      <AppHeader title="IDN Academy" subtitle="Dashboard Ketua" />

      <LeadershipProgressCard
        today={today}
        period={LEADERSHIP_PERIOD}
        dayNumber={dayNumber}
        totalDays={totalDays}
      />

      <div className="flex flex-col gap-3">
        <DutySummaryCard record={dutySchedule[clampedToday]} members={members} />
        <ChecklistSummaryCard checked={checklist[today] ?? {}} />
        <PrayerSummaryCard today={clampedToday} members={members} records={prayerRecords} />
      </div>
    </div>
  );
}
