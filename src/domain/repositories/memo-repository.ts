import type { Memo } from "@/domain/entities/memo";

export interface MemoRepository {
  findAll(): Promise<Memo[]>;
  saveAll(memos: Memo[]): Promise<void>;
}