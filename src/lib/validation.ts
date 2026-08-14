import { ENGLISH_FILENAME_REGEX, MAX_IMAGE_SIZE } from "./constants";

/** 이미지 파일 유효성 검사 결과 */
export interface ImageValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * 이미지 파일 유효성 검사
 * - 파일명은 영어(알파벳, 숫자, ., _, -)만 허용
 * - 크기는 5MB 이하
 */
export function validateImageFile(file: File): ImageValidationResult {
  if (!ENGLISH_FILENAME_REGEX.test(file.name)) {
    return {
      valid: false,
      error: "이미지 파일 이름은 영어로만 이루어져야 합니다.",
    };
  }

  if (file.size > MAX_IMAGE_SIZE) {
    return {
      valid: false,
      error: "파일 크기는 5MB 이하여야 합니다.",
    };
  }

  if (!file.type.startsWith("image/")) {
    return {
      valid: false,
      error: "이미지 파일만 업로드할 수 있습니다.",
    };
  }

  return { valid: true };
}
