import { notFound } from "next/navigation";
import ItemDetailClient from "@/components/ItemDetailClient";
import { fetchItem } from "@/lib/api";

interface ItemPageProps {
  params: Promise<{ itemId: string }>;
}

/**
 * 할 일 상세/수정 페이지 (/items/{itemId})
 * - 이름, 상태, 메모, 이미지 수정
 * - 삭제 기능
 */
export default async function ItemPage({ params }: ItemPageProps) {
  const { itemId } = await params;
  const id = Number(itemId);

  if (Number.isNaN(id)) {
    notFound();
  }

  let item;
  try {
    item = await fetchItem(id);
  } catch {
    notFound();
  }

  return <ItemDetailClient item={item} />;
}
