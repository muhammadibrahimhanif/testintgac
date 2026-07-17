"use client";

import { dateRange, dayNumberInPeriod } from "@/lib/date-utils";
import type { LeadershipPeriod } from "@/lib/types";
import { cn } from "@/lib/utils";

export function DayGridPicker({
  period,
  value,
  onChange,
  today,
  markedDates,
}: {
  period: LeadershipPeriod;
  value: string;
  onChange: (date: string) => void;
  today: string;
  /** dates that have something recorded — shown with a small dot */
  markedDates?: Set<string>;
}) {
  const days = dateRange(period.start, period.end);

  return (
    <div className="grid grid-cols-7 gap-1.5">
      {days.map((date) => {
        const isSelected = date === value;
        const isToday = date === today;
        const dayNum = new Date(date + "T12:00:00").getUTCDate();
        return (
          <button
            key={date}
            type="button"
            onClick={() => onChange(date)}
            aria-label={`Hari ke-${dayNumberInPeriod(date, period)}, tanggal ${dayNum}`}
            aria-current={isSelected ? "date" : undefined}
            className={cn(
              "relative flex aspect-square flex-col items-center justify-center rounded-xl text-[13px] font-semibold transition-colors",
              isSelected
                ? "bg-secondary text-secondary-foreground"
                : isToday
                  ? "border-2 border-primary text-foreground"
                  : "border border-border text-foreground"
            )}
          >
            {dayNum}
            {markedDates?.has(date) && !isSelected && (
              <span className="absolute bottom-1 h-1 w-1 rounded-full bg-primary" />
            )}
          </button>
        );
      })}
    </div>
  );
}
