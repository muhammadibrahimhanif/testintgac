"use client";

import { motion, AnimatePresence } from "framer-motion";
import { PartyPopper } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { CHECKLIST_ITEMS } from "@/lib/constants";

export function ChecklistList({
  checked,
  onToggle,
}: {
  checked: Record<string, boolean>;
  onToggle: (itemId: string, value: boolean) => void;
}) {
  const ungrouped = CHECKLIST_ITEMS.filter((i) => !i.group);
  const groups = Array.from(new Set(CHECKLIST_ITEMS.filter((i) => i.group).map((i) => i.group!)));
  const allDone = CHECKLIST_ITEMS.every((i) => checked[i.id]);

  return (
    <div className="flex flex-col gap-4">
      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            className="overflow-hidden"
          >
            <div className="flex items-center gap-2 rounded-[1.25rem] bg-success-soft px-4 py-3 text-success">
              <PartyPopper size={18} />
              <p className="text-[14px] font-bold">✅ Semua tugas hari ini selesai</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Card className="flex flex-col divide-y divide-border p-1">
        {ungrouped.map((item) => (
          <ChecklistRow
            key={item.id}
            id={item.id}
            label={item.label}
            checked={!!checked[item.id]}
            onToggle={onToggle}
          />
        ))}
      </Card>

      {groups.map((group) => (
        <Card key={group} className="flex flex-col gap-1 p-1">
          <p className="px-3 pb-1 pt-2.5 text-[12px] font-bold uppercase tracking-wide text-muted-foreground">
            {group}
          </p>
          <div className="flex flex-col divide-y divide-border">
            {CHECKLIST_ITEMS.filter((i) => i.group === group).map((item) => (
              <ChecklistRow
                key={item.id}
                id={item.id}
                label={item.label}
                checked={!!checked[item.id]}
                onToggle={onToggle}
              />
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}

function ChecklistRow({
  id,
  label,
  checked,
  onToggle,
}: {
  id: string;
  label: string;
  checked: boolean;
  onToggle: (itemId: string, value: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-3 px-3 py-3.5">
      <Checkbox id={id} checked={checked} onCheckedChange={(v) => onToggle(id, v === true)} />
      <Label htmlFor={id} className="flex-1 text-[14px] font-medium text-foreground">
        {label}
      </Label>
    </div>
  );
}
