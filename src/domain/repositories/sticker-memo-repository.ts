import type { StickerMemoItem } from "@/domain/entities/sticker-memo-item";

export interface StickerMemoRepository {
  findAll(): Promise<StickerMemoItem[]>;
  saveAll(memos: StickerMemoItem[]): Promise<void>;
}