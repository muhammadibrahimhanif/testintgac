import { MemberSettingsSheet } from "@/components/shared/member-settings-sheet";

export function AppHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="safe-top flex items-center justify-between px-4 pb-2 pt-5">
      <div>
        <h1 className="text-[22px] font-extrabold leading-tight text-foreground">{title}</h1>
        {subtitle && <p className="text-[13px] text-muted-foreground">{subtitle}</p>}
      </div>
      <MemberSettingsSheet />
    </header>
  );
}
