import {
  createMemo,
  randomRotation,
  randomStickerColor,
  type Memo,
} from "@/domain/entities/memo";
import type { MemoRepository } from "@/domain/repositories/memo-repository";

export class MemoService {
  constructor(private readonly repository: MemoRepository) {}

  async list(): Promise<Memo[]> {
    const memos = await this.repository.findAll();
    return [...memos].sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
  }

  async create(
    input: Partial<Pick<Memo, "title" | "content" | "color">> = {},
  ): Promise<Memo> {
    const memos = await this.repository.findAll();
    const memo = createMemo({
      title: input.title ?? "",
      content: input.content ?? "",
      color: input.color ?? randomStickerColor(),
      rotation: randomRotation(),
    });
    await this.repository.saveAll([memo, ...memos]);
    return memo;
  }

  async update(
    id: string,
    patch: Partial<Pick<Memo, "title" | "content" | "color">>,
  ): Promise<Memo | null> {
    const memos = await this.repository.findAll();
    const index = memos.findIndex((m) => m.id === id);
    if (index === -1) return null;

    const updated: Memo = {
      ...memos[index],
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    const next = [...memos];
    next[index] = updated;
    await this.repository.saveAll(next);
    return updated;
  }

  async remove(id: string): Promise<void> {
    const memos = await this.repository.findAll();
    await this.repository.saveAll(memos.filter((m) => m.id !== id));
  }
}
