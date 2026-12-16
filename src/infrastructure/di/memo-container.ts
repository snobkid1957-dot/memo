import { MemoService } from "@/application/services/memo-service";
import { LocalStorageMemoRepository } from "@/infrastructure/persistence/local-storage-memo-repository";

const repository = new LocalStorageMemoRepository();

export const memoService = new MemoService(repository);