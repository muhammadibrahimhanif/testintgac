"use client";

import { useState } from "react";
import { AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WhatsappPreviewCard } from "@/components/shared/whatsapp-preview-card";
import { dateRange, dayNumberInPeriod, formatIndoDate } from "@/lib/date-utils";
import { LEADERSHIP_PERIOD } from "@/lib/constants";
import { countUnrecorded, formatPrayerMessage } from "@/lib/whatsapp-format";
import type { Member, PrayerRecords } from "@/lib/types";
import { cn } from "@/lib/utils";

export function RecapGenerator({
  clampedToday,
  members,
  records,
}: {
  clampedToday: string;
  members: Member[];
  records: PrayerRecords;
}) {
  const [customMode, setCustomMode] = useState(false);
  const allDates = dateRange(LEADERSHIP_PERIOD.start, LEADERSHIP_PERIOD.end);
  const [customStart, setCustomStart] = useState(LEADERSHIP_PERIOD.start);
  const [customEnd, setCustomEnd] = useState(clampedToday);
  const [generated, setGenerated] = useState<{ start: string; end: string } | null>(null);

  const start = customMode ? customStart : LEADERSHIP_PERIOD.start;
  const end = customMode ? customEnd : clampedToday;
  const rangeValid = start <= end;

  const unrecorded = generated ? countUnrecorded(generated.start, generated.end, members, records) : 0;

  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-[15px] font-bold text-foreground">Buat Rekap</p>
        <button
          type="button"
          onClick={() => setCustomMode((v) => !v)}
          className="text-[12px] font-medium text-secondary"
        >
          {customMode ? "Pakai rentang otomatis" : "Pilih tanggal sendiri"}
        </button>
      </div>

      {customMode ? (
        <div className="flex items-center gap-2">
          <select
            value={customStart}
            onChange={(e) => setCustomStart(e.target.value)}
            className="h-11 flex-1 rounded-xl border border-border bg-card px-2 text-[13px] text-foreground"
          >
            {allDates.map((d) => (
              <option key={d} value={d}>
                {formatIndoDate(d)}
              </option>
            ))}
          </select>
          <span className="text-muted-foreground">–</span>
          <select
            value={customEnd}
            onChange={(e) => setCustomEnd(e.target.value)}
            className="h-11 flex-1 rounded-xl border border-border bg-card px-2 text-[13px] text-foreground"
          >
            {allDates.map((d) => (
              <option key={d} value={d}>
                {formatIndoDate(d)}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <p className="text-[13px] text-muted-foreground">
          {formatIndoDate(LEADERSHIP_PERIOD.start)} – {formatIndoDate(clampedToday)} (Hari{" "}
          {dayNumberInPeriod(clampedToday, LEADERSHIP_PERIOD)})
        </p>
      )}

      {!rangeValid && (
        <p className="text-[12px] font-medium text-destructive">Tanggal awal harus sebelum tanggal akhir.</p>
      )}

      <Button
        variant="secondary"
        disabled={!rangeValid}
        onClick={() => setGenerated({ start, end })}
      >
        Generate Rekap
      </Button>

      {generated && (
        <div className={cn("flex flex-col gap-3", unrecorded > 0 && "gap-2")}>
          {unrecorded > 0 && (
            <div className="flex items-start gap-2 rounded-xl bg-primary-soft px-3 py-2 text-[12px] text-foreground">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              <span>
                {unrecorded} entri belum diisi pada rentang ini — akan ditulis sebagai () (kosong) di teks. Isi dulu di
                daftar atas kalau perlu.
              </span>
            </div>
          )}
          <WhatsappPreviewCard text={formatPrayerMessage(generated.start, generated.end, members, records)} />
        </div>
      )}
    </Card>
  );
}
