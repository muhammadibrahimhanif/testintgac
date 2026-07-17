"use client";

import { Settings } from "lucide-react";
import { DEFAULT_MEMBERS, STORAGE_KEYS } from "@/lib/constants";
import { useLocalStorage } from "@/hooks/use-local-storage";
import type { Member } from "@/lib/types";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function MemberSettingsSheet() {
  const [members, setMembers] = useLocalStorage<Member[]>(STORAGE_KEYS.members, DEFAULT_MEMBERS);

  function updateName(id: string, name: string) {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, name } : m)));
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Edit nama anggota"
          className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted"
        >
          <Settings size={19} />
        </button>
      </SheetTrigger>
      <SheetContent title="Nama Anggota">
        <p className="mb-4 text-[13px] text-muted-foreground">
          Ubah nama di sini akan otomatis berlaku di jadwal piket dan rekap ibadah — termasuk yang sudah pernah dibuat.
        </p>
        <div className="flex flex-col gap-3">
          {members.map((member, i) => (
            <div key={member.id} className="flex flex-col gap-1.5">
              <Label htmlFor={`member-${member.id}`}>Anggota {i + 1}</Label>
              <Input
                id={`member-${member.id}`}
                value={member.name}
                onChange={(e) => updateName(member.id, e.target.value)}
                maxLength={40}
              />
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
