"use client";

import type { CSSProperties } from "react";
import { Trash2 } from "lucide-react";

import type { Memo } from "@/domain/entities/memo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Props = {
  memo: Memo;
  onDelete: () => void;
  stickOnMount?: boolean;
  onStickAnimationEnd?: () => void;
};

export function StickerMemoCard({
  memo,
  onDelete,
  stickOnMount,
  onStickAnimationEnd,
}: Props) {
  const displayTitle = memo.title.trim() || "제목 없음";
  const dateLabel = formatMemoDate(memo.updatedAt);

  return (
    <Card
      size="sm"
      className={cn(
        "post-it group/card relative min-h-[200px] overflow-visible border-0 bg-transparent py-0 shadow-none ring-0",
        `post-it-${memo.color}`,
        stickOnMount && "post-it-stick",
      )}
      style={
        {
          "--memo-rotate": `${memo.rotation}deg`,
          transform: stickOnMount ? undefined : `rotate(${memo.rotation}deg)`,
        } as CSSProperties
      }
      onAnimationEnd={() => {
        if (stickOnMount) onStickAnimationEnd?.();
      }}
    >
      <div className="post-it-tape pointer-events-none" aria-hidden />

      <CardHeader className="border-0 pt-7 pb-0">
        <CardTitle className="line-clamp-2 pr-6 font-semibold text-stone-900">
          {displayTitle}
        </CardTitle>
        <CardAction>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            className="text-stone-800/60 opacity-0 transition-opacity hover:bg-black/5 hover:text-destructive group-hover/card:opacity-100 group-focus-within/card:opacity-100"
            onClick={onDelete}
            aria-label="메모 삭제"
          >
            <Trash2 />
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="flex-1 pb-2">
        <p className="post-it-body line-clamp-[10] text-sm leading-relaxed whitespace-pre-wrap text-stone-800/90">
          {memo.content.trim() || "내용 없음"}
        </p>
      </CardContent>

      <CardFooter className="border-0 bg-transparent py-3 pt-0 text-[11px] text-stone-700/55">
        {dateLabel}
      </CardFooter>

      <div className="post-it-fold pointer-events-none" aria-hidden />
    </Card>
  );
}

function formatMemoDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("ko-KR", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}