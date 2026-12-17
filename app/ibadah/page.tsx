"use client";

import { useEffect, useState } from "react";
import { AppHeader } from "@/components/shared/app-header";
import { Card } from "@/components/ui/card";
import { DayGridPicker } from "@/components/shared/day-grid-picker";
import { CategorySelector } from "@/components/ibadah/category-selector";
import { MemberStatusList } from "@/components/ibadah/member-status-list";
import { RecapGenerator } from "@/components/ibadah/recap-generator";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { DEFAULT_MEMBERS, LEADERSHIP_PERIOD, PRAYER_CATEGORIES, STORAGE_KEYS } from "@/lib/constants";
import { clampDate, formatIndoDate, todayStr } from "@/lib/date-utils";
import { PRAYER_LEGEND_ITEMS, type Member, type PrayerRecords, type StatusCode } from "@/lib/types";

export default function IbadahPage() {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(todayStr()), []);

  const [members] = useLocalStorage<Member[]>(STORAGE_KEYS.members, DEFAULT_MEMBERS);
  const [records, setRecords] = useLocalStorage<PrayerRecords>(STORAGE_KEYS.prayerRecords, {});

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState(PRAYER_CATEGORIES[0].id);

  useEffect(() => {
    if (today && !selectedDate) {
      setSelectedDate(clampDate(today, LEADERSHIP_PERIOD.start, LEADERSHIP_PERIOD.end));
    }
  }, [today, selectedDate]);

  if (!today || !selectedDate) return null;

  function handleCycle(memberId: string, next: StatusCode | undefined) {
    setRecords((prev) => {
      const day = { ...(prev[selectedDate!] ?? {}) };
      const cat = { ...(day[categoryId] ?? {}) };
      if (next) cat[memberId] = next;
      else delete cat[memberId];
      day[categoryId] = cat;
      return { ...prev, [selectedDate!]: day };
    });
  }

  const markedDates = new Set(
    Object.entries(records)
      .filter(([, day]) => Object.values(day).some((cat) => Object.keys(cat).length > 0))
      .map(([date]) => date)
  );

  const ibadahMembers = members.filter((m) => m.includeIbadah);

  return (
    <div className="flex flex-col gap-4 px-4">
      <AppHeader title="Ibadah" subtitle="Pantau kehadiran harian" />

      <Card className="flex flex-col gap-3">
        <DayGridPicker
          period={LEADERSHIP_PERIOD}
          value={selectedDate}
          onChange={setSelectedDate}
          today={today}
          markedDates={markedDates}
        />
        <p className="text-center text-[12px] font-medium text-muted-foreground">
          Mengisi untuk {formatIndoDate(selectedDate)}
        </p>
      </Card>

      <CategorySelector value={categoryId} onChange={setCategoryId} />

      <div className="rounded-xl border border-border bg-card px-3 py-2 text-[12px] leading-relaxed text-muted-foreground">
        <p className="font-semibold text-foreground">Keterangan:</p>
        <ul role="list" className="mt-1 space-y-0.5">
          {PRAYER_LEGEND_ITEMS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <MemberStatusList
        members={ibadahMembers}
        statuses={records[selectedDate]?.[categoryId] ?? {}}
        onCycle={handleCycle}
      />

      <RecapGenerator
        clampedToday={clampDate(today, LEADERSHIP_PERIOD.start, LEADERSHIP_PERIOD.end)}
        members={ibadahMembers}
        records={records}
      />
    </div>
  );
}
