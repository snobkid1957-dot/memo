import type { LightPostItColor } from "@/domain/entities/memo";

export const MEMO_CATEGORIES = [
  { id: "todo", label: "할일", color: "yellow" },
  { id: "idea", label: "아이디어", color: "pink" },
  { id: "other", label: "기타", color: "mint" },
] as const;

export type MemoCategoryId = (typeof MEMO_CATEGORIES)[number]["id"];

export type MemoCategoryFilter = MemoCategoryId | "all";

export const DEFAULT_MEMO_CATEGORY: MemoCategoryId = "other";

const CATEGORY_COLOR_MAP: Record<MemoCategoryId, LightPostItColor> = {
  todo: "yellow",
  idea: "pink",
  other: "mint",
};

export function isMemoCategoryId(value: string): value is MemoCategoryId {
  return MEMO_CATEGORIES.some((category) => category.id === value);
}

export function getPostItColorForCategory(
  category: MemoCategoryId,
): LightPostItColor {
  return CATEGORY_COLOR_MAP[category];
}

const POST_IT_COLOR_LABELS: Record<LightPostItColor, string> = {
  yellow: "노란색",
  pink: "분홍색",
  mint: "연한 녹색",
};

export function getPostItColorLabelForCategory(category: MemoCategoryId): string {
  return POST_IT_COLOR_LABELS[getPostItColorForCategory(category)];
}

export function getMemoCategoryLabel(id: MemoCategoryId): string {
  return (
    MEMO_CATEGORIES.find((category) => category.id === id)?.label ?? "기타"
  );
}

export function getMemoCategoryFilterLabel(filter: MemoCategoryFilter): string {
  if (filter === "all") return "전체";
  return getMemoCategoryLabel(filter);
}