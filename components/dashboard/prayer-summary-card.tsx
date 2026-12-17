import Link from "next/link";
import { BookOpenCheck, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PRAYER_CATEGORIES } from "@/lib/constants";
import type { Member, PrayerRecords } from "@/lib/types";

export function PrayerSummaryCard({
  today,
  members,
  records,
}: {
  today: string;
  members: Member[];
  records: PrayerRecords;
}) {
  const todayRecords = records[today] ?? {};
  const ibadahMembers = members.filter((m) => m.includeIbadah);

  return (
    <Link href="/ibadah">
      <Card className="transition-transform active:scale-[0.98]">
        <div className="mb-3 flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-soft text-secondary">
            <BookOpenCheck size={18} />
          </span>
          <p className="flex-1 text-[14px] font-bold text-foreground">Ibadah Hari Ini</p>
          <ChevronRight size={18} className="shrink-0 text-muted-foreground" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {PRAYER_CATEGORIES.map((cat) => {
            const catRecords = todayRecords[cat.id] ?? {};
            const recorded = ibadahMembers.filter((m) => Boolean(catRecords[m.id])).length;
            return (
              <div key={cat.id} className="rounded-xl bg-muted px-2.5 py-2">
                <p className="truncate text-[11px] font-medium text-muted-foreground">{cat.name}</p>
                <p className="font-mono text-[13px] font-bold text-foreground">
                  {recorded}/{ibadahMembers.length}
                </p>
              </div>
            );
          })}
        </div>
      </Card>
    </Link>
  );
}
