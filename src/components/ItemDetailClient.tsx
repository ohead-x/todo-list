"use client";

import { ChangeEvent, FormEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Logo from "@/components/Logo";
import Input from "@/components/Input";
import Textarea from "@/components/Textarea";
import Button from "@/components/Button";
import Checkbox from "@/components/Checkbox";
import { deleteItem, updateItem, uploadImage } from "@/lib/api";
import { validateImageFile } from "@/lib/validation";
import type { Item } from "@/types/item";

interface ItemDetailClientProps {
  item: Item;
}

/**
 * 할 일 상세/수정 페이지 클라이언트 컴포넌트
 * - 이름, 상태, 메모, 이미지 수정 및 삭제
 */
export default function ItemDetailClient({ item: initialItem }: ItemDetailClientProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(initialItem.name);
  const [memo, setMemo] = useState(initialItem.memo ?? "");
  const [isCompleted, setIsCompleted] = useState(initialItem.isCompleted);
  const [imageUrl, setImageUrl] = useState<string | null>(initialItem.imageUrl);
  const [imageError, setImageError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      setImageError(validation.error ?? "유효하지 않은 파일입니다.");
      e.target.value = "";
      return;
    }

    setImageError(null);
    setIsUploading(true);

    try {
      const { url } = await uploadImage(file);
      setImageUrl(url);
    } catch {
      setImageError("이미지 업로드에 실패했습니다.");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  const handleRemoveImage = () => {
    setImageUrl(null);
    setImageError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await updateItem(initialItem.id, {
        name: name.trim(),
        memo: memo.trim(),
        isCompleted,
        imageUrl: imageUrl ?? "",
      });
      router.push("/");
    } catch {
      alert("수정에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("정말 삭제하시겠습니까?")) return;

    setIsDeleting(true);
    try {
      await deleteItem(initialItem.id);
      router.push("/");
    } catch {
      alert("삭제에 실패했습니다. 다시 시도해주세요.");
      setIsDeleting(false);
    }
  };

  return (
    <div className="min-h-screen pb-12 pt-6 sm:pt-10">
      <div className="container-app">
        <header className="mb-8 sm:mb-10">
          <Logo />
        </header>

        <main>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <Input
              label="할 일 이름"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="할 일 이름을 입력하세요"
              required
            />

            {/* 진행/완료 상태 토글 */}
            <div className="flex items-center gap-3">
              <Checkbox
                checked={isCompleted}
                onChange={() => setIsCompleted(!isCompleted)}
                label="완료 상태"
              />
              <span className="text-sm text-text-secondary sm:text-base">
                {isCompleted ? "완료" : "진행 중"}
              </span>
            </div>

            <Textarea
              label="메모"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="메모를 입력하세요"
            />

            {/* 이미지 첨부 (최대 1개) */}
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-text-secondary">
                이미지
              </span>

              {imageUrl ? (
                <div className="relative overflow-hidden rounded-lg border border-border">
                  <div className="relative aspect-video w-full max-w-md">
                    <Image
                      src={imageUrl}
                      alt="첨부 이미지"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                  </div>
                  <div className="flex gap-2 border-t border-border bg-bg-secondary p-3">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                    >
                      {isUploading ? "업로드 중..." : "이미지 변경"}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleRemoveImage}
                    >
                      이미지 제거
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="w-fit"
                >
                  {isUploading ? "업로드 중..." : "이미지 첨부하기"}
                </Button>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                aria-label="이미지 파일 선택"
              />

              {imageError && (
                <p className="text-sm text-danger">{imageError}</p>
              )}
              <p className="text-xs text-text-tertiary">
                파일 이름은 영어로만, 크기는 5MB 이하
              </p>
            </div>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:justify-between">
              <Button
                type="submit"
                size="lg"
                disabled={!name.trim() || isSubmitting}
                className="sm:order-1"
              >
                {isSubmitting ? "저장 중..." : "수정 완료"}
              </Button>
              <Button
                type="button"
                variant="danger"
                size="lg"
                onClick={handleDelete}
                disabled={isDeleting}
                className="sm:order-2"
              >
                {isDeleting ? "삭제 중..." : "삭제하기"}
              </Button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
