"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import type { Memo, StickerColor } from "@/domain/entities/memo";
import { memoService } from "@/infrastructure/di/memo-container";

export function useMemos() {
  const [memos, setMemos] = useState<Memo[]>([]);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState("");

  const load = useCallback(async () => {
    const list = await memoService.list();
    setMemos(list);
    setReady(true);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return memos;
    return memos.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.content.toLowerCase().includes(q),
    );
  }, [memos, query]);

  const addMemo = useCallback(
    async (input?: { title?: string; content?: string }) => {
      const created = await memoService.create(input);
      setMemos((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const updateMemo = useCallback(
    async (
      id: string,
      patch: Partial<Pick<Memo, "title" | "content" | "color">>,
    ) => {
      const updated = await memoService.update(id, patch);
      if (!updated) return;
      setMemos((prev) =>
        prev.map((m) => (m.id === id ? updated : m)).sort(byUpdatedDesc),
      );
    },
    [],
  );

  const deleteMemo = useCallback(async (id: string) => {
    await memoService.remove(id);
    setMemos((prev) => prev.filter((m) => m.id !== id));
  }, []);

  return {
    memos: filtered,
    totalCount: memos.length,
    ready,
    query,
    setQuery,
    addMemo,
    updateMemo,
    deleteMemo,
  };
}

function byUpdatedDesc(a: Memo, b: Memo): number {
  return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
}

export type { StickerColor };