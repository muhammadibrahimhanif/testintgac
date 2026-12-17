"use client";

import { Settings } from "lucide-react";
import { DEFAULT_MEMBERS, STORAGE_KEYS } from "@/lib/constants";
import { useLocalStorage } from "@/hooks/use-local-storage";
import type { Member } from "@/lib/types";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export function MemberSettingsSheet() {
  const [members, setMembers] = useLocalStorage<Member[]>(STORAGE_KEYS.members, DEFAULT_MEMBERS);

  function updateMember(id: string, patch: Partial<Member>) {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Pengaturan anggota"
          className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted"
        >
          <Settings size={19} />
        </button>
      </SheetTrigger>
      <SheetContent title="Daftar Anggota">
        <p className="mb-4 text-[13px] text-muted-foreground">
          Ubah nama atau keikutsertaan Piket dan Ibadah di sini. Perubahan langsung berlaku untuk jadwal dan rekap.
        </p>
        <div className="flex flex-col gap-3">
          {members.map((member, i) => (
            <div key={member.id} className="flex flex-col gap-2 rounded-xl border border-border p-3">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor={`member-${member.id}`}>Anggota {i + 1}</Label>
                {member.fixedArea && (
                  <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[11px] font-semibold text-foreground">
                    Tetap: Asrama
                  </span>
                )}
              </div>
              <Input
                id={`member-${member.id}`}
                value={member.name}
                onChange={(e) => updateMember(member.id, { name: e.target.value })}
                maxLength={40}
              />
              <div className="flex items-center gap-4 pt-1 text-[12.5px]">
                <label className="flex cursor-pointer items-center gap-2 text-foreground">
                  <Checkbox
                    checked={member.includePiket}
                    onCheckedChange={(checked) => updateMember(member.id, { includePiket: checked === true })}
                  />
                  <span>Ikut Piket</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-foreground">
                  <Checkbox
                    checked={member.includeIbadah}
                    onCheckedChange={(checked) => updateMember(member.id, { includeIbadah: checked === true })}
                  />
                  <span>Ikut Ibadah</span>
                </label>
              </div>
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
