/** 할 일 아이템 타입 (API Item 스키마) */
export interface Item {
  id: number;
  tenantId: string;
  name: string;
  memo: string | null;
  imageUrl: string | null;
  isCompleted: boolean;
}

/** 목록 조회 시 반환되는 간략 타입 */
export interface ItemSummary {
  id: number;
  name: string;
  isCompleted: boolean;
}

/** 할 일 생성 요청 DTO */
export interface CreateItemDto {
  name: string;
}

/** 할 일 수정 요청 DTO */
export interface UpdateItemDto {
  name?: string;
  memo?: string;
  imageUrl?: string;
  isCompleted?: boolean;
}

/** 이미지 업로드 응답 */
export interface ImageUploadResponse {
  url: string;
}

/** 삭제 응답 */
export interface DeleteResponse {
  message: string;
}
