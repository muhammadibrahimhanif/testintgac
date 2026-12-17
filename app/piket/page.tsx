"use client";

import { useEffect, useState } from "react";
import { AppHeader } from "@/components/shared/app-header";
import { Card } from "@/components/ui/card";
import { DayGridPicker } from "@/components/shared/day-grid-picker";
import { DutyScheduleView } from "@/components/piket/duty-schedule-view";
import { WhatsappPreviewCard } from "@/components/shared/whatsapp-preview-card";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { DEFAULT_MEMBERS, LEADERSHIP_PERIOD, STORAGE_KEYS } from "@/lib/constants";
import { clampDate, isDefaultRooftopDay, todayStr } from "@/lib/date-utils";
import { generateDutyDay } from "@/lib/duty-generator";
import { formatDutyMessage } from "@/lib/whatsapp-format";
import type { DutySchedule, Member } from "@/lib/types";

export default function PiketPage() {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(todayStr()), []);

  const [members] = useLocalStorage<Member[]>(STORAGE_KEYS.members, DEFAULT_MEMBERS);
  const [dutySchedule, setDutySchedule] = useLocalStorage<DutySchedule>(STORAGE_KEYS.dutySchedule, {});
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [rooftopOverrides, setRooftopOverrides] = useState<Record<string, boolean>>({});
  const [regenCount, setRegenCount] = useState(0);

  useEffect(() => {
    if (today && !selectedDate) {
      setSelectedDate(clampDate(today, LEADERSHIP_PERIOD.start, LEADERSHIP_PERIOD.end));
    }
  }, [today, selectedDate]);

  if (!today || !selectedDate) return null;

  const record = dutySchedule[selectedDate];
  const includeRooftop =
    rooftopOverrides[selectedDate] ??
    record?.includeRooftop ??
    (record ? (record.assignments["rooftop"]?.length ?? 0) > 0 : isDefaultRooftopDay(selectedDate));

  function handleGenerate() {
    if (
      record &&
      !window.confirm(
        "Jadwal tanggal ini sudah pernah dibuat. Generate ulang akan mengganti susunan yang lama — lanjutkan?"
      )
    ) {
      return;
    }
    const nextRegen = record ? regenCount + 1 : 0;
    if (record) setRegenCount(nextRegen);
    const newRecord = generateDutyDay(selectedDate!, members, dutySchedule, {
      includeRooftop,
      seedSalt: nextRegen > 0 ? String(nextRegen) : undefined,
    });
    setDutySchedule((prev) => ({ ...prev, [selectedDate!]: newRecord }));
  }

  function handleToggleRooftop(nextValue: boolean) {
    setRooftopOverrides((prev) => ({ ...prev, [selectedDate!]: nextValue }));
    if (record) {
      const newRecord = generateDutyDay(selectedDate!, members, dutySchedule, {
        includeRooftop: nextValue,
      });
      setDutySchedule((prev) => ({ ...prev, [selectedDate!]: newRecord }));
    }
  }

  return (
    <div className="flex flex-col gap-4 px-4">
      <AppHeader title="Piket" subtitle="Jadwal piket harian" />

      <Card>
        <DayGridPicker
          period={LEADERSHIP_PERIOD}
          value={selectedDate}
          onChange={setSelectedDate}
          today={today}
          markedDates={new Set(Object.keys(dutySchedule))}
        />
      </Card>

      <DutyScheduleView
        date={selectedDate}
        record={record}
        members={members}
        includeRooftop={includeRooftop}
        isDefaultRooftop={isDefaultRooftopDay(selectedDate)}
        onToggleRooftop={handleToggleRooftop}
        onGenerate={handleGenerate}
      />

      {record && <WhatsappPreviewCard text={formatDutyMessage(record, members)} />}
    </div>
  );
}
