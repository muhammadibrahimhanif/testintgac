"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ClipboardList, BookOpenCheck, ListChecks } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/", label: "Beranda", icon: LayoutDashboard },
  { href: "/piket", label: "Piket", icon: ClipboardList },
  { href: "/ibadah", label: "Ibadah", icon: BookOpenCheck },
  { href: "/checklist", label: "Checklist", icon: ListChecks },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-md safe-bottom">
      <div className="mx-3 mb-3 flex items-center justify-around rounded-[1.25rem] border border-border bg-card/95 px-1 py-1.5 shadow-soft backdrop-blur">
        {TABS.map((tab) => {
          const active = tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex min-w-[4.25rem] flex-col items-center gap-1 rounded-2xl px-2 py-2 transition-colors"
              aria-current={active ? "page" : undefined}
            >
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full transition-colors",
                  active ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                )}
              >
                <Icon size={19} strokeWidth={2.25} />
              </span>
              <span
                className={cn(
                  "text-[11px] font-medium transition-colors",
                  active ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
