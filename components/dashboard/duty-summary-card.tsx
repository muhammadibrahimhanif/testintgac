import Link from "next/link";
import { ClipboardList, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { DUTY_AREAS } from "@/lib/constants";
import type { DutyDayRecord, Member } from "@/lib/types";

export function DutySummaryCard({
  record,
  members,
}: {
  record: DutyDayRecord | undefined;
  members: Member[];
}) {
  const nameOf = (id: string) => members.find((m) => m.id === id)?.name ?? id;

  return (
    <Link href="/piket">
      <Card className="transition-transform active:scale-[0.98]">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-foreground">
            <ClipboardList size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-bold text-foreground">Piket Hari Ini</p>
            {record ? (
              <p className="truncate text-[13px] text-muted-foreground">
                {DUTY_AREAS.map((a) => (record.assignments[a.id] ?? []).map(nameOf).join(", "))
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            ) : (
              <p className="text-[13px] text-muted-foreground">Belum dibuat — ketuk untuk generate</p>
            )}
          </div>
          <ChevronRight size={18} className="shrink-0 text-muted-foreground" />
        </div>
      </Card>
    </Link>
  );
}
