"use client";

import { useState } from "react";
import {
  DragDropContext,
  Draggable,
  Droppable,
  type DropResult,
} from "@hello-pangea/dnd";

import { PostItNote } from "@/components/memo/post-it-note";
import type { StickerMemoItem } from "@/domain/entities/sticker-memo-item";
import { reorderList } from "@/lib/reorder-list";
import { cn } from "@/lib/utils";

type Props = {
  memos: StickerMemoItem[];
  stickingId: string | null;
  onReorder: (memos: StickerMemoItem[]) => void;
  onStickAnimationEnd: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

function MemoDndList({
  memos,
  stickingId,
  onReorder,
  onStickAnimationEnd,
  onDelete,
  onEdit,
}: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);

  const onDragEnd = (result: DropResult) => {
    const { destination, source } = result;
    if (!destination) return;
    if (destination.index === source.index) return;
    onReorder(reorderList(memos, source.index, destination.index));
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="memo-board" direction="horizontal">
        {(droppableProvided) => (
          <ul
            ref={droppableProvided.innerRef}
            {...droppableProvided.droppableProps}
            className="flex flex-wrap gap-8 pt-2"
          >
            {memos.map((memo, index) => (
              <Draggable
                key={memo.id}
                draggableId={memo.id}
                index={index}
                isDragDisabled={editingId === memo.id}
              >
                {(draggableProvided, snapshot) => (
                  <li
                    ref={draggableProvided.innerRef}
                    {...draggableProvided.draggableProps}
                    className={cn(
                      "list-none",
                      snapshot.isDragging && "z-50",
                    )}
                    style={draggableProvided.draggableProps.style}
                  >
                    <PostItNote
                      text={memo.text}
                      category={memo.category}
                      color={memo.color}
                      rotation={memo.rotation}
                      isDragging={snapshot.isDragging}
                      dragHandleProps={draggableProvided.dragHandleProps}
                      stickOnMount={stickingId === memo.id}
                      onStickAnimationEnd={() => onStickAnimationEnd(memo.id)}
                      onDelete={() => onDelete(memo.id)}
                      onEdit={(text) => onEdit(memo.id, text)}
                      onEditingChange={(editing) =>
                        setEditingId(editing ? memo.id : null)
                      }
                    />
                  </li>
                )}
              </Draggable>
            ))}
            {droppableProvided.placeholder}
          </ul>
        )}
      </Droppable>
    </DragDropContext>
  );
}

export { MemoDndList };