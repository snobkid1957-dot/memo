"use client";

import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  getMemoCategoryLabel,
  getPostItColorLabelForCategory,
  MEMO_CATEGORIES,
  type MemoCategoryId,
} from "@/domain/entities/memo-category";
import { cn } from "@/lib/utils";

type Props = {
  value: MemoCategoryId;
  onChange: (value: MemoCategoryId) => void;
  className?: string;
};

export function MemoAddCategoryDropdown({
  value,
  onChange,
  className,
}: Props) {
  const label = getMemoCategoryLabel(value);

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              type="button"
              variant="outline"
              className="h-10 w-full min-w-36 justify-between gap-2 bg-background sm:w-40"
              aria-label="추가할 메모 카테고리"
            />
          }
        >
          {label}
          <ChevronDown className="size-4 opacity-60" aria-hidden />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-40" align="start">
          <DropdownMenuGroup>
            <DropdownMenuLabel>추가 카테고리</DropdownMenuLabel>
            <DropdownMenuRadioGroup
              value={value}
              onValueChange={(next) => {
                if (!next) return;
                onChange(next as MemoCategoryId);
              }}
            >
              {MEMO_CATEGORIES.map((category) => (
                <DropdownMenuRadioItem
                  key={category.id}
                  value={category.id}
                >
                  {category.label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p className="text-[11px] text-muted-foreground">
        {getPostItColorLabelForCategory(value)} 포스트잇으로 추가됩니다
      </p>
    </div>
  );
}