import { API_BASE_URL, TENANT_ID } from "./constants";
import type {
  CreateItemDto,
  DeleteResponse,
  ImageUploadResponse,
  Item,
  ItemSummary,
  UpdateItemDto,
} from "@/types/item";

const basePath = `${API_BASE_URL}/api/${TENANT_ID}`;

/** API 공통 fetch 래퍼 */
async function apiFetch<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${basePath}${path}`, {
    ...options,
    headers: {
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

/** 할 일 목록 조회 */
export async function fetchItems(
  page = 1,
  pageSize = 100
): Promise<ItemSummary[]> {
  return apiFetch<ItemSummary[]>(`/items?page=${page}&pageSize=${pageSize}`, {
    cache: "no-store",
  });
}

/** 할 일 단건 조회 */
export async function fetchItem(itemId: number): Promise<Item> {
  return apiFetch<Item>(`/items/${itemId}`, {
    cache: "no-store",
  });
}

/** 할 일 생성 */
export async function createItem(data: CreateItemDto): Promise<Item> {
  return apiFetch<Item>("/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

/** 할 일 수정 */
export async function updateItem(
  itemId: number,
  data: UpdateItemDto
): Promise<Item> {
  return apiFetch<Item>(`/items/${itemId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

/** 할 일 삭제 */
export async function deleteItem(itemId: number): Promise<DeleteResponse> {
  return apiFetch<DeleteResponse>(`/items/${itemId}`, {
    method: "DELETE",
  });
}

/** 이미지 업로드 (multipart/form-data) */
export async function uploadImage(file: File): Promise<ImageUploadResponse> {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(`${basePath}/images/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Image upload failed: ${response.status}`);
  }

  return response.json() as Promise<ImageUploadResponse>;
}
