import { Card } from "@/components/ui/card";
import { DawnArc } from "@/components/dashboard/dawn-arc";
import { formatIndoDate, formatIndoDateFull } from "@/lib/date-utils";
import type { LeadershipPeriod } from "@/lib/types";

export function LeadershipProgressCard({
  today,
  period,
  dayNumber,
  totalDays,
}: {
  today: string;
  period: LeadershipPeriod;
  dayNumber: number;
  totalDays: number;
}) {
  const beforeStart = today < period.start;
  const afterEnd = today > period.end;

  let statusText: string;
  if (beforeStart) {
    statusText = `Periode kepemimpinan dimulai ${formatIndoDate(period.start)}`;
  } else if (afterEnd) {
    statusText = `Periode kepemimpinan selesai — berakhir ${formatIndoDate(period.end)}`;
  } else {
    statusText = formatIndoDateFull(today);
  }

  return (
    <Card>
      <DawnArc
        dayNumber={dayNumber}
        totalDays={totalDays}
        label={`Hari ke-${dayNumber} dari ${totalDays}`}
      />
      <p className="-mt-1 text-center text-[13px] font-medium text-muted-foreground">{statusText}</p>
    </Card>
  );
}
