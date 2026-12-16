import type { LightPostItColor } from "@/domain/entities/memo";
import type { MemoCategoryId } from "@/domain/entities/memo-category";

export type StickerMemoItem = {
  id: string;
  text: string;
  color: LightPostItColor;
  rotation: number;
  category: MemoCategoryId;
};