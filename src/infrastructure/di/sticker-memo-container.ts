import { LocalStorageStickerMemoRepository } from "@/infrastructure/persistence/local-storage-sticker-memo-repository";

const repository = new LocalStorageStickerMemoRepository();

export const stickerMemoRepository = repository;