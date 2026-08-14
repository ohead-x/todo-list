"use client";

import { useCallback, useState } from "react";
import Logo from "@/components/Logo";
import AddTodoForm from "@/components/AddTodoForm";
import TodoList from "@/components/TodoList";
import { createItem, updateItem } from "@/lib/api";
import type { ItemSummary } from "@/types/item";

interface TodoPageClientProps {
  initialItems: ItemSummary[];
}

/**
 * 할 일 목록 페이지 클라이언트 컴포넌트
 * - 할 일 추가, 완료 토글, 진행/완료 구분 표시
 */
export default function TodoPageClient({ initialItems }: TodoPageClientProps) {
  const [items, setItems] = useState<ItemSummary[]>(initialItems);

  const activeItems = items.filter((item) => !item.isCompleted);
  const completedItems = items.filter((item) => item.isCompleted);

  const handleAdd = useCallback(async (name: string) => {
    const created = await createItem({ name });
    setItems((prev) => [
      { id: created.id, name: created.name, isCompleted: created.isCompleted },
      ...prev,
    ]);
  }, []);

  const handleToggle = useCallback(async (id: number) => {
    const target = items.find((item) => item.id === id);
    if (!target) return;

    const newCompleted = !target.isCompleted;

    // 낙관적 업데이트
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isCompleted: newCompleted } : item
      )
    );

    try {
      await updateItem(id, { isCompleted: newCompleted });
    } catch {
      // 실패 시 롤백
      setItems((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, isCompleted: !newCompleted } : item
        )
      );
    }
  }, [items]);

  return (
    <div className="min-h-screen pb-12 pt-6 sm:pt-10">
      <div className="container-app">
        <header className="mb-8 sm:mb-10">
          <Logo refresh />
        </header>

        <main>
          <AddTodoForm onAdd={handleAdd} />

          <TodoList
            title="진행 중"
            items={activeItems}
            onToggle={handleToggle}
            emptyMessage="진행 중인 할 일이 없습니다."
          />

          <TodoList
            title="완료"
            items={completedItems}
            onToggle={handleToggle}
            emptyMessage="완료된 할 일이 없습니다."
          />
        </main>
      </div>
    </div>
  );
}
