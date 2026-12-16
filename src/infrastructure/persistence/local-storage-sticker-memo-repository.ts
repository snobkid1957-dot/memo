import {
  DEFAULT_MEMO_CATEGORY,
  getPostItColorForCategory,
  isMemoCategoryId,
} from "@/domain/entities/memo-category";
import type { StickerMemoItem } from "@/domain/entities/sticker-memo-item";
import type { StickerMemoRepository } from "@/domain/repositories/sticker-memo-repository";

const STORAGE_KEY = "sticker-memo-app:board-memos";

function normalizeStickerMemoItem(value: unknown): StickerMemoItem | null {
  if (!value || typeof value !== "object") return null;
  const m = value as Record<string, unknown>;
  if (
    typeof m.id !== "string" ||
    typeof m.text !== "string" ||
    typeof m.rotation !== "number"
  ) {
    return null;
  }

  const category =
    typeof m.category === "string" && isMemoCategoryId(m.category)
      ? m.category
      : DEFAULT_MEMO_CATEGORY;

  return {
    id: m.id,
    text: m.text,
    color: getPostItColorForCategory(category),
    rotation: m.rotation,
    category,
  };
}

function parseMemos(raw: string | null): StickerMemoItem[] {
  if (!raw) return [];
  try {
    const data = JSON.parse(raw) as unknown;
    if (!Array.isArray(data)) return [];
    return data
      .map(normalizeStickerMemoItem)
      .filter((memo): memo is StickerMemoItem => memo !== null);
  } catch {
    return [];
  }
}

export class LocalStorageStickerMemoRepository implements StickerMemoRepository {
  async findAll(): Promise<StickerMemoItem[]> {
    if (typeof window === "undefined") return [];
    return parseMemos(localStorage.getItem(STORAGE_KEY));
  }

  async saveAll(memos: StickerMemoItem[]): Promise<void> {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memos));
  }
}