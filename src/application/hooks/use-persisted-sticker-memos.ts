"use client";

import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

import type { StickerMemoItem } from "@/domain/entities/sticker-memo-item";
import { stickerMemoRepository } from "@/infrastructure/di/sticker-memo-container";

type UsePersistedStickerMemosResult = {
  memos: StickerMemoItem[];
  setMemos: Dispatch<SetStateAction<StickerMemoItem[]>>;
  ready: boolean;
};

export function usePersistedStickerMemos(): UsePersistedStickerMemosResult {
  const [memos, setMemos] = useState<StickerMemoItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void stickerMemoRepository.findAll().then((list) => {
      if (cancelled) return;
      setMemos(list);
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    void stickerMemoRepository.saveAll(memos);
  }, [memos, ready]);

  return { memos, setMemos, ready };
}