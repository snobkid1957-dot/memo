export const STICKER_COLORS = [
  "yellow",
  "pink",
  "mint",
  "blue",
  "lavender",
] as const;

export type StickerColor = (typeof STICKER_COLORS)[number];

export const LIGHT_POST_IT_COLORS = ["yellow", "pink", "mint"] as const;

export type LightPostItColor = (typeof LIGHT_POST_IT_COLORS)[number];

export interface Memo {
  id: string;
  title: string;
  content: string;
  color: StickerColor;
  rotation: number;
  createdAt: string;
  updatedAt: string;
}

export function createMemo(
  input: Pick<Memo, "title" | "content" | "color"> & Partial<Pick<Memo, "rotation">>,
): Memo {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    title: input.title,
    content: input.content,
    color: input.color,
    rotation: input.rotation ?? randomRotation(),
    createdAt: now,
    updatedAt: now,
  };
}

export function randomRotation(): number {
  return Math.round((Math.random() * 6 - 3) * 10) / 10;
}

export function randomStickerColor(): StickerColor {
  const index = Math.floor(Math.random() * STICKER_COLORS.length);
  return STICKER_COLORS[index];
}

export function randomLightPostItColor(): LightPostItColor {
  const index = Math.floor(Math.random() * LIGHT_POST_IT_COLORS.length);
  return LIGHT_POST_IT_COLORS[index];
}