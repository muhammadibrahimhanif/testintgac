"use client";

import { Sparkles, RefreshCw, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DUTY_AREAS } from "@/lib/constants";
import { formatIndoDate } from "@/lib/date-utils";
import type { DutyDayRecord, Member } from "@/lib/types";

export function DutyScheduleView({
  date,
  record,
  members,
  onGenerate,
}: {
  date: string;
  record: DutyDayRecord | undefined;
  members: Member[];
  onGenerate: () => void;
}) {
  const nameOf = (id: string) => members.find((m) => m.id === id)?.name ?? id;

  if (!record) {
    return (
      <Card className="flex flex-col items-center gap-3 py-8 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-foreground">
          <Sparkles size={22} />
        </span>
        <div>
          <p className="text-[15px] font-bold text-foreground">Belum ada jadwal</p>
          <p className="text-[13px] text-muted-foreground">{formatIndoDate(date)} belum digenerate</p>
        </div>
        <Button onClick={onGenerate} size="lg" className="mt-1 w-full">
          Generate Jadwal
        </Button>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-[15px] font-bold text-foreground">Piket {formatIndoDate(date)}</p>
        <button
          type="button"
          onClick={onGenerate}
          className="flex items-center gap-1 rounded-full px-2 py-1 text-[12px] font-medium text-muted-foreground hover:bg-muted"
        >
          <RefreshCw size={13} />
          Generate ulang
        </button>
      </div>

      {record.hadConflicts && (
        <div className="flex items-start gap-2 rounded-xl bg-primary-soft px-3 py-2 text-[12px] text-foreground">
          <AlertTriangle size={14} className="mt-0.5 shrink-0" />
          <span>Ada anggota yang terpaksa kebagian area sama seperti kemarin — pilihan lain sudah habis hari ini.</span>
        </div>
      )}

      <div className="flex flex-col gap-3.5">
        {DUTY_AREAS.map((area) => (
          <div key={area.id}>
            <p className="mb-1.5 text-[12px] font-bold uppercase tracking-wide text-muted-foreground">
              {area.name}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(record.assignments[area.id] ?? []).map((id) => (
                <span
                  key={id}
                  className="rounded-full bg-muted px-3 py-1.5 text-[13px] font-medium text-foreground"
                >
                  {nameOf(id)}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
