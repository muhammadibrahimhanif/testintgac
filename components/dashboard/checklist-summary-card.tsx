import Link from "next/link";
import { ListChecks, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CHECKLIST_ITEMS } from "@/lib/constants";

export function ChecklistSummaryCard({ checked }: { checked: Record<string, boolean> }) {
  const total = CHECKLIST_ITEMS.length;
  const done = CHECKLIST_ITEMS.filter((item) => checked[item.id]).length;
  const complete = done === total;

  return (
    <Link href="/checklist">
      <Card className="transition-transform active:scale-[0.98]">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
            <ListChecks size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-bold text-foreground">Checklist Hari Ini</p>
            <p className="text-[13px] text-muted-foreground">
              {complete ? "Semua tugas selesai" : `${done} dari ${total} selesai`}
            </p>
          </div>
          <Badge variant={complete ? "success" : "default"}>
            {done}/{total}
          </Badge>
          <ChevronRight size={18} className="shrink-0 text-muted-foreground" />
        </div>
      </Card>
    </Link>
  );
}
