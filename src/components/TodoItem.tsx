"use client";

import Link from "next/link";
import Checkbox from "./Checkbox";
import type { ItemSummary } from "@/types/item";

interface TodoItemProps {
  item: ItemSummary;
  onToggle: (id: number) => void;
}

/**
 * 할 일 목록의 개별 항목
 * - 체크박스: 완료/진행 상태 토글
 * - 텍스트 클릭: 상세 페이지로 이동
 */
export default function TodoItem({ item, onToggle }: TodoItemProps) {
  return (
    <li className="group flex items-center gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-bg-secondary sm:gap-4 sm:px-3">
      <Checkbox
        checked={item.isCompleted}
        onChange={() => onToggle(item.id)}
        label={`${item.name} ${item.isCompleted ? "완료" : "진행 중"}`}
      />
      <Link
        href={`/items/${item.id}`}
        className={[
          "flex-1 truncate text-sm transition-colors sm:text-base",
          item.isCompleted
            ? "text-text-tertiary line-through"
            : "text-text-primary group-hover:text-brand-light",
        ].join(" ")}
      >
        {item.name}
      </Link>
    </li>
  );
}
