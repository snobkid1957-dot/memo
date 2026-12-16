"use client";

import { Button } from "@/components/ui/button";
import {
  MEMO_CATEGORIES,
  type MemoCategoryFilter,
} from "@/domain/entities/memo-category";
import { cn } from "@/lib/utils";

type Props = {
  value: MemoCategoryFilter;
  onChange: (value: MemoCategoryFilter) => void;
  ariaLabel?: string;
  className?: string;
};

const SELECTED_BUTTON_CLASS = {
  todo: "border-amber-500/40 bg-amber-100 text-amber-950 hover:bg-amber-100/90 dark:bg-amber-950/50 dark:text-amber-50",
  idea: "border-pink-400/40 bg-pink-100 text-pink-950 hover:bg-pink-100/90 dark:bg-pink-950/50 dark:text-pink-50",
  other: "border-emerald-400/40 bg-emerald-100 text-emerald-950 hover:bg-emerald-100/90 dark:bg-emerald-950/50 dark:text-emerald-50",
} as const;

export function MemoCategoryPicker({
  value,
  onChange,
  ariaLabel = "카테고리 필터",
  className,
}: Props) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn("flex flex-wrap gap-1.5", className)}
    >
      <Button
        type="button"
        size="sm"
        variant={value === "all" ? "secondary" : "outline"}
        className="h-9 min-w-[4.25rem]"
        aria-pressed={value === "all"}
        onClick={() => onChange("all")}
      >
        전체
      </Button>
      {MEMO_CATEGORIES.map((category) => {
        const selected = value === category.id;
        return (
          <Button
            key={category.id}
            type="button"
            size="sm"
            variant={selected ? "secondary" : "outline"}
            className={cn(
              "h-9 min-w-[4.25rem]",
              selected && SELECTED_BUTTON_CLASS[category.id],
            )}
            aria-pressed={selected}
            onClick={() => onChange(category.id)}
          >
            {category.label}
          </Button>
        );
      })}
    </div>
  );
}