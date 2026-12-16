import type { Memo } from "@/domain/entities/memo";
import type { MemoRepository } from "@/domain/repositories/memo-repository";

const STORAGE_KEY = "sticker-memo-app:memos";

function parseMemos(raw: string | null): Memo[] {
  if (!raw) return [];
  try {
    const data = JSON.parse(raw) as unknown;
    if (!Array.isArray(data)) return [];
    return data.filter(isMemo);
  } catch {
    return [];
  }
}

function isMemo(value: unknown): value is Memo {
  if (!value || typeof value !== "object") return false;
  const m = value as Record<string, unknown>;
  return (
    typeof m.id === "string" &&
    typeof m.title === "string" &&
    typeof m.content === "string" &&
    typeof m.color === "string" &&
    typeof m.rotation === "number" &&
    typeof m.createdAt === "string" &&
    typeof m.updatedAt === "string"
  );
}

export class LocalStorageMemoRepository implements MemoRepository {
  async findAll(): Promise<Memo[]> {
    if (typeof window === "undefined") return [];
    return parseMemos(localStorage.getItem(STORAGE_KEY));
  }

  async saveAll(memos: Memo[]): Promise<void> {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memos));
  }
}