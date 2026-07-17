"use client";

import { useEffect, useState } from "react";
import { AppHeader } from "@/components/shared/app-header";
import { ChecklistList } from "@/components/checklist/checklist-list";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { STORAGE_KEYS } from "@/lib/constants";
import { formatIndoDateFull, todayStr } from "@/lib/date-utils";
import type { ChecklistRecords } from "@/lib/types";

export default function ChecklistPage() {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(todayStr()), []);

  const [checklist, setChecklist] = useLocalStorage<ChecklistRecords>(STORAGE_KEYS.checklist, {});

  if (!today) return null;

  function handleToggle(itemId: string, value: boolean) {
    setChecklist((prev) => ({
      ...prev,
      [today!]: { ...(prev[today!] ?? {}), [itemId]: value },
    }));
  }

  return (
    <div className="flex flex-col gap-4 px-4">
      <AppHeader title="Checklist" subtitle={formatIndoDateFull(today)} />
      <ChecklistList checked={checklist[today] ?? {}} onToggle={handleToggle} />
    </div>
  );
}
