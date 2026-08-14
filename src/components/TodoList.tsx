import TodoItem from "./TodoItem";
import EmptyState from "./EmptyState";
import type { ItemSummary } from "@/types/item";

interface TodoListProps {
  title: string;
  items: ItemSummary[];
  onToggle: (id: number) => void;
  emptyMessage: string;
}

/**
 * 할 일 목록 섹션 (진행 중 / 완료 구분)
 */
export default function TodoList({
  title,
  items,
  onToggle,
  emptyMessage,
}: TodoListProps) {
  return (
    <section className="mt-6 sm:mt-8">
      <h2 className="mb-3 text-base font-semibold text-text-secondary sm:text-lg">
        {title}
        <span className="ml-2 text-sm font-normal text-text-tertiary">
          {items.length}
        </span>
      </h2>
      {items.length === 0 ? (
        <EmptyState message={emptyMessage} />
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-bg-secondary/50">
          {items.map((item) => (
            <TodoItem key={item.id} item={item} onToggle={onToggle} />
          ))}
        </ul>
      )}
    </section>
  );
}
