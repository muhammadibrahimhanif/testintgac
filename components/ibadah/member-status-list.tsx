"use client";

import { Card } from "@/components/ui/card";
import {
  STATUS_CYCLE,
  STATUS_LABEL,
  STATUS_SYMBOL,
  UNRECORDED_SYMBOL,
  type Member,
  type StatusCode,
} from "@/lib/types";
import { cn } from "@/lib/utils";

function nextStatus(current: StatusCode | undefined): StatusCode | undefined {
  if (!current) return STATUS_CYCLE[0];
  const idx = STATUS_CYCLE.indexOf(current);
  if (idx === STATUS_CYCLE.length - 1) return undefined; // cycle back to "not recorded"
  return STATUS_CYCLE[idx + 1];
}

export function MemberStatusList({
  members,
  statuses,
  onCycle,
}: {
  members: Member[];
  statuses: Record<string, StatusCode | undefined>;
  onCycle: (memberId: string, next: StatusCode | undefined) => void;
}) {
  return (
    <Card className="flex flex-col divide-y divide-border p-1">
      {members.map((member) => {
        const status = statuses[member.id];
        return (
          <button
            key={member.id}
            type="button"
            onClick={() => onCycle(member.id, nextStatus(status))}
            className="flex items-center justify-between gap-3 px-3 py-3 text-left"
          >
            <span className="text-[14px] font-medium text-foreground">{member.name}</span>
            <span
              className={cn(
                "flex h-9 min-w-[3.25rem] items-center justify-center rounded-xl px-2 text-[15px] font-semibold",
                status ? "bg-muted" : "border border-dashed border-border text-muted-foreground"
              )}
              aria-label={status ? STATUS_LABEL[status] : "Kosong ()"}
            >
              {status ? STATUS_SYMBOL[status] : UNRECORDED_SYMBOL}
            </span>
          </button>
        );
      })}
    </Card>
  );
}
