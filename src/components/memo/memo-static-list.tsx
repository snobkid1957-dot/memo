"use client";

import { PostItNote } from "@/components/memo/post-it-note";
import type { StickerMemoItem } from "@/domain/entities/sticker-memo-item";

type Props = {
  memos: StickerMemoItem[];
  stickingId: string | null;
  onStickAnimationEnd: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export function MemoStaticList({
  memos,
  stickingId,
  onStickAnimationEnd,
  onDelete,
  onEdit,
}: Props) {
  return (
    <ul className="flex flex-wrap gap-8 pt-2">
      {memos.map((memo) => (
        <li key={memo.id} className="list-none">
          <PostItNote
            text={memo.text}
            category={memo.category}
            color={memo.color}
            rotation={memo.rotation}
            stickOnMount={stickingId === memo.id}
            onStickAnimationEnd={() => onStickAnimationEnd(memo.id)}
            onDelete={() => onDelete(memo.id)}
            onEdit={(text) => onEdit(memo.id, text)}
          />
        </li>
      ))}
    </ul>
  );
}