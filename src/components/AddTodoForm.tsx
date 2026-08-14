"use client";

import { FormEvent, useState } from "react";
import Input from "./Input";
import Button from "./Button";

interface AddTodoFormProps {
  onAdd: (name: string) => Promise<void>;
}

/**
 * 할 일 추가 폼
 * 입력 후 '추가하기' 버튼 클릭 또는 Enter로 생성
 */
export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onAdd(trimmed);
      setName("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 sm:flex-row sm:items-start"
    >
      <div className="flex-1">
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="할 일을 입력해주세요"
          aria-label="할 일 입력"
          disabled={isSubmitting}
        />
      </div>
      <Button
        type="submit"
        disabled={!name.trim() || isSubmitting}
        className="shrink-0 sm:mt-0"
      >
        {isSubmitting ? "추가 중..." : "추가하기"}
      </Button>
    </form>
  );
}
