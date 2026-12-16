"use client";

import { Search, StickyNote } from "lucide-react";
import { useState } from "react";

import { useMemos } from "@/application/hooks/use-memos";
import { MemoComposeForm } from "@/components/memo/memo-compose-form";
import { StickerMemoCard } from "@/components/memo/sticker-memo-card";
import { Input } from "@/components/ui/input";

export function MemoBoard() {
  const {
    memos,
    totalCount,
    ready,
    query,
    setQuery,
    addMemo,
    deleteMemo,
  } = useMemos();
  const [stickingId, setStickingId] = useState<string | null>(null);

  if (!ready) {
    return (
      <div className="memo-corkboard flex min-h-screen items-center justify-center">
        <p className="text-sm text-stone-600/80">메모를 불러오는 중…</p>
      </div>
    );
  }

  return (
    <div className="memo-corkboard min-h-screen pb-12">
      <header className="border-b border-stone-900/10 bg-stone-900/5 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-amber-100 text-amber-900 shadow-sm">
              <StickyNote className="size-5" aria-hidden />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-stone-900">
                포스트잇 메모
              </h1>
              <p className="text-sm text-stone-600/85">
                {totalCount}개의 스티커 · 브라우저에 자동 저장
              </p>
            </div>
          </div>

          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="메모 검색…"
              className="h-10 bg-card/90 pl-9"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-10 px-4 pt-8">
        <MemoComposeForm
          onSubmit={async (data) => {
            const created = await addMemo(data);
            setStickingId(created.id);
          }}
        />

        <section aria-labelledby="memo-list-heading">
          <div className="mb-5 flex items-end justify-between gap-2">
            <h2
              id="memo-list-heading"
              className="text-sm font-semibold tracking-wide text-stone-800 uppercase"
            >
              내 포스트잇
            </h2>
            <span className="text-xs text-stone-600/75">
              {memos.length}개 표시 중
            </span>
          </div>

          {memos.length === 0 ? (
            <EmptyState hasMemos={totalCount > 0} />
          ) : (
            <ul className="grid gap-8 sm:grid-cols-2">
              {memos.map((memo) => (
                <li key={memo.id} className="list-none">
                  <StickerMemoCard
                    memo={memo}
                    stickOnMount={stickingId === memo.id}
                    onStickAnimationEnd={() =>
                      setStickingId((current) =>
                        current === memo.id ? null : current,
                      )
                    }
                    onDelete={() => void deleteMemo(memo.id)}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

function EmptyState({ hasMemos }: { hasMemos: boolean }) {
  return (
    <div className="rounded-xl border border-dashed border-stone-500/35 bg-white/25 px-6 py-14 text-center">
      <StickyNote className="mx-auto size-11 text-amber-800/35" aria-hidden />
      <p className="mt-4 text-base font-medium text-stone-800">
        {hasMemos ? "검색 결과가 없어요" : "아직 붙인 포스트잇이 없어요"}
      </p>
      <p className="mt-1 text-sm text-stone-600/85">
        {hasMemos
          ? "다른 키워드로 검색해 보세요."
          : "위 입력창에 메모를 적고 「포스트잇 붙이기」를 눌러 보세요."}
      </p>
    </div>
  );
}