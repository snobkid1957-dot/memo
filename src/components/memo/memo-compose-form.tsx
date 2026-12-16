"use client";

import { Pin } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  onSubmit: (data: { title: string; content: string }) => Promise<void>;
};

export function MemoComposeForm({ onSubmit }: Props) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = content.trim().length > 0 && !submitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    try {
      await onSubmit({
        title: title.trim(),
        content: content.trim(),
      });
      setTitle("");
      setContent("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="border-border/60 bg-card/95 shadow-lg backdrop-blur-sm">
      <form onSubmit={(e) => void handleSubmit(e)}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <span className="flex size-8 items-center justify-center rounded-lg bg-amber-100 text-amber-900">
              <Pin className="size-4" aria-hidden />
            </span>
            새 포스트잇 작성
          </CardTitle>
          <CardDescription>
            붙이기를 누르면 무작위 색 포스트잇이 보드에 「착!」 하고 붙어요.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="space-y-1.5">
            <label htmlFor="memo-title" className="text-sm font-medium">
              제목 <span className="text-muted-foreground">(선택)</span>
            </label>
            <Input
              id="memo-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="짧은 제목을 적어 보세요"
              autoComplete="off"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="memo-content" className="text-sm font-medium">
              메모
            </label>
            <Textarea
              id="memo-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="할 일, 아이디어, 메모 내용…"
              rows={4}
              required
            />
          </div>
        </CardContent>
        <CardFooter className="justify-end gap-2 border-t-0 bg-transparent">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setTitle("");
              setContent("");
            }}
            disabled={submitting || (!title && !content)}
          >
            지우기
          </Button>
          <Button type="submit" disabled={!canSubmit} className="min-w-28">
            {submitting ? "붙이는 중…" : "포스트잇 붙이기"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}