"use client";

import { Pencil, Trash2 } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import type { DraggableProvidedDragHandleProps } from "@hello-pangea/dnd";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { LightPostItColor } from "@/domain/entities/memo";
import {
  getMemoCategoryLabel,
  type MemoCategoryId,
} from "@/domain/entities/memo-category";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  category: MemoCategoryId;
  color: LightPostItColor;
  rotation: number;
  stickOnMount?: boolean;
  isDragging?: boolean;
  dragHandleProps?: DraggableProvidedDragHandleProps | null;
  onStickAnimationEnd?: () => void;
  onDelete: () => void;
  onEdit: (text: string) => void;
  onEditingChange?: (editing: boolean) => void;
};

export function PostItNote({
  text,
  category,
  color,
  rotation,
  stickOnMount,
  isDragging,
  dragHandleProps,
  onStickAnimationEnd,
  onDelete,
  onEdit,
  onEditingChange,
}: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(text);
  const [isRemoving, setIsRemoving] = useState(false);

  useEffect(() => {
    if (!isEditing) setDraft(text);
  }, [text, isEditing]);

  useEffect(() => {
    onEditingChange?.(isEditing);
  }, [isEditing, onEditingChange]);

  const startEdit = () => {
    setDraft(text);
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setDraft(text);
    setIsEditing(false);
  };

  const saveEdit = () => {
    const next = draft.trim();
    if (!next) return;
    onEdit(next);
    setIsEditing(false);
  };

  const requestDelete = () => {
    if (isRemoving) return;
    setIsEditing(false);
    setIsRemoving(true);
  };

  return (
    <article
      {...(!isEditing && dragHandleProps ? dragHandleProps : {})}
      className={cn(
        "group/post-it post-it relative flex aspect-square w-52 flex-col overflow-visible px-4 pt-8 pb-3",
        !isEditing && dragHandleProps && "cursor-grab active:cursor-grabbing",
        `post-it-${color}`,
        stickOnMount && "post-it-stick",
        isRemoving && "post-it-fade-out",
        isDragging && "post-it-dragging",
      )}
      style={
        {
          "--memo-rotate": `${rotation}deg`,
        } as CSSProperties
      }
      onAnimationEnd={(e) => {
        if (e.target !== e.currentTarget) return;
        const name = e.animationName;
        if (isRemoving && name.includes("fade-out")) {
          onDelete();
          return;
        }
        if (stickOnMount && name.includes("post-it-stick")) {
          onStickAnimationEnd?.();
        }
      }}
    >
      <div className="post-it-tape pointer-events-none" aria-hidden />

      {!isEditing && (
        <div className="absolute top-5 right-1.5 z-10 flex gap-0.5 opacity-100 transition-opacity sm:opacity-0 sm:group-hover/post-it:opacity-100 sm:group-focus-within/post-it:opacity-100">
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            className="size-7 bg-white/55 text-stone-800 shadow-sm hover:bg-white/85"
            onClick={startEdit}
            aria-label="메모 편집"
          >
            <Pencil className="size-3.5" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            className="size-7 bg-white/55 text-stone-800 shadow-sm hover:bg-destructive/15 hover:text-destructive"
            onClick={requestDelete}
            aria-label="메모 삭제"
          >
            <Trash2 className="size-3.5" />
          </Button>
        </div>
      )}

      {isEditing ? (
        <div className="flex min-h-0 flex-1 flex-col gap-2">
          <Textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="min-h-0 flex-1 resize-none border-stone-900/15 bg-white/60 text-sm text-stone-900 shadow-inner"
            aria-label="메모 내용 편집"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                cancelEdit();
              }
              if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                saveEdit();
              }
            }}
          />
          <div className="flex justify-end gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="xs"
              className="h-7 bg-white/70"
              onClick={cancelEdit}
            >
              취소
            </Button>
            <Button
              type="button"
              size="xs"
              className="h-7"
              disabled={!draft.trim()}
              onClick={saveEdit}
            >
              저장
            </Button>
          </div>
        </div>
      ) : (
        <>
          <p className="post-it-body flex-1 overflow-hidden text-sm leading-relaxed whitespace-pre-wrap text-stone-900/90">
            {text}
          </p>
          <p className="mt-2 text-[10px] font-semibold tracking-wide text-stone-800/55 uppercase">
            {getMemoCategoryLabel(category)}
          </p>
        </>
      )}

      <div className="post-it-fold pointer-events-none" aria-hidden />
    </article>
  );
}