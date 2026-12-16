"use client";

import { useEffect, useMemo, useState } from "react";

import { usePersistedStickerMemos } from "@/application/hooks/use-persisted-sticker-memos";
import { MemoAddCategoryDropdown } from "@/components/memo/memo-add-category-dropdown";
import { MemoCategoryPicker } from "@/components/memo/memo-category-picker";
import { MemoDndList } from "@/components/memo/memo-dnd-list";
import { MemoStaticList } from "@/components/memo/memo-static-list";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { randomRotation } from "@/domain/entities/memo";
import {
  DEFAULT_MEMO_CATEGORY,
  getPostItColorForCategory,
  type MemoCategoryFilter,
  type MemoCategoryId,
} from "@/domain/entities/memo-category";

export default function Home() {
  const [input, setInput] = useState("");
  const { memos, setMemos, ready } = usePersistedStickerMemos();
  const [stickingId, setStickingId] = useState<string | null>(null);
  const [dndReady, setDndReady] = useState(false);
  const [addCategory, setAddCategory] = useState<MemoCategoryId>(
    DEFAULT_MEMO_CATEGORY,
  );
  const [categoryFilter, setCategoryFilter] =
    useState<MemoCategoryFilter>("all");

  useEffect(() => {
    setDndReady(true);
  }, []);

  const filteredMemos = useMemo(() => {
    if (categoryFilter === "all") return memos;
    return memos.filter((memo) => memo.category === categoryFilter);
  }, [memos, categoryFilter]);

  const addMemo = () => {
    const text = input.trim();
    if (!text) return;
    const category = addCategory;
    const id = crypto.randomUUID();
    setMemos((prev) => [
      ...prev,
      {
        id,
        text,
        color: getPostItColorForCategory(category),
        rotation: randomRotation(),
        category,
      },
    ]);
    setStickingId(id);
    setInput("");
  };

  const deleteMemo = (id: string) => {
    setMemos((prev) => prev.filter((m) => m.id !== id));
    setStickingId((current) => (current === id ? null : current));
  };

  const updateMemoText = (id: string, text: string) => {
    setMemos((prev) =>
      prev.map((m) => (m.id === id ? { ...m, text } : m)),
    );
  };

  return (
    <div className="memo-corkboard min-h-screen px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-10">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-50">
              스티커 메모
            </h1>
            <p className="mt-1 text-sm text-stone-700/85 dark:text-stone-300/90">
              메모를 입력하고 추가 버튼을 눌러 보세요.
            </p>
          </div>
          <ThemeToggle />
        </header>

        <div className="flex flex-col gap-3 rounded-xl border border-border bg-card/95 p-4 shadow-lg backdrop-blur-sm sm:flex-row sm:flex-wrap sm:items-center">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addMemo();
              }
            }}
            placeholder="스티커 메모 내용을 입력하세요"
            className="h-10 flex-1 bg-background shadow-sm"
            aria-label="스티커 메모 입력"
          />
          <MemoAddCategoryDropdown
            value={addCategory}
            onChange={setAddCategory}
            className="w-full sm:w-auto"
          />
          <Button
            type="button"
            size="lg"
            onClick={addMemo}
            className="shrink-0 border-green-950/30 bg-green-950 text-white hover:bg-green-900 focus-visible:border-green-900 focus-visible:ring-green-900/50 sm:min-w-28"
          >
            추가
          </Button>
        </div>

        <section aria-labelledby="sticker-list-heading">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <h2
              id="sticker-list-heading"
              className="text-sm font-semibold tracking-wide text-stone-800 uppercase dark:text-stone-200"
            >
              내 메모
            </h2>
            <div className="flex flex-col items-start gap-1.5 sm:items-end">
              <span className="text-xs font-medium text-muted-foreground">
                카테고리 필터
              </span>
              <MemoCategoryPicker
                value={categoryFilter}
                onChange={setCategoryFilter}
                ariaLabel="카테고리 필터"
              />
            </div>
          </div>
          {!ready ? (
            <p className="py-12 text-center text-sm text-stone-700/80 dark:text-stone-300/85">
              저장된 메모를 불러오는 중…
            </p>
          ) : memos.length === 0 ? (
            <p className="rounded-lg border border-dashed border-stone-600/30 bg-white/20 py-12 text-center text-sm text-stone-700/80 dark:border-stone-400/25 dark:bg-black/20 dark:text-stone-300/85">
              아직 붙인 메모가 없습니다.
            </p>
          ) : filteredMemos.length === 0 ? (
            <p className="rounded-lg border border-dashed border-stone-600/30 bg-white/20 py-12 text-center text-sm text-stone-700/80 dark:border-stone-400/25 dark:bg-black/20 dark:text-stone-300/85">
              이 카테고리에 해당하는 메모가 없습니다.
            </p>
          ) : !dndReady ? (
            <p className="py-8 text-center text-sm text-stone-700/75 dark:text-stone-300/85">
              메모 보드를 준비하는 중…
            </p>
          ) : categoryFilter === "all" ? (
            <MemoDndList
              memos={filteredMemos}
              stickingId={stickingId}
              onReorder={setMemos}
              onStickAnimationEnd={(id) =>
                setStickingId((current) => (current === id ? null : current))
              }
              onDelete={deleteMemo}
              onEdit={updateMemoText}
            />
          ) : (
            <MemoStaticList
              memos={filteredMemos}
              stickingId={stickingId}
              onStickAnimationEnd={(id) =>
                setStickingId((current) => (current === id ? null : current))
              }
              onDelete={deleteMemo}
              onEdit={updateMemoText}
            />
          )}
        </section>
      </div>
    </div>
  );
}