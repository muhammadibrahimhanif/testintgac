import { PRAYER_CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function CategorySelector({
  value,
  onChange,
}: {
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Kategori ibadah">
      {PRAYER_CATEGORIES.map((cat) => {
        const active = cat.id === value;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(cat.id)}
            className={cn(
              "rounded-xl px-2.5 py-2.5 text-left text-[12.5px] font-semibold leading-tight transition-colors",
              active ? "bg-secondary text-secondary-foreground" : "border border-border bg-card text-foreground"
            )}
          >
            {cat.name}
          </button>
        );
      })}
    </div>
  );
}
