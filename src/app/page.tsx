import TodoPageClient from "@/components/TodoPageClient";
import { fetchItems } from "@/lib/api";
import type { ItemSummary } from "@/types/item";

/**
 * 할 일 목록 페이지 (/)
 * - 진행 중 / 완료 할 일 구분 표시
 * - 할 일 추가 및 완료 토글
 */
export default async function HomePage() {
  let items: ItemSummary[] = [];

  try {
    items = await fetchItems();
  } catch {
    // API 연결 실패 시 빈 목록으로 렌더링
    items = [];
  }

  return <TodoPageClient initialItems={items} />;
}
