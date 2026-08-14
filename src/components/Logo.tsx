"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MouseEvent } from "react";

interface LogoProps {
  /** 클릭 시 새로고침 여부 (목록 페이지에서 true) */
  refresh?: boolean;
}

/**
 * 로고 버튼 컴포넌트
 * refresh=true일 때 '/' 이동 시 전체 페이지 새로고침
 */
export default function Logo({ refresh = false }: LogoProps) {
  const pathname = usePathname();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!refresh) return;

    e.preventDefault();
    if (pathname === "/") {
      window.location.reload();
    } else {
      window.location.href = "/";
    }
  };

  return (
    <Link
      href="/"
      onClick={handleClick}
      className="inline-flex items-center gap-2 text-xl font-bold text-brand transition-colors hover:text-brand-hover sm:text-2xl"
      aria-label="홈으로 이동"
    >
      <CheckIcon />
      <span>do-it;</span>
    </Link>
  );
}

function CheckIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="sm:h-7 sm:w-7"
    >
      <rect width="24" height="24" rx="6" fill="currentColor" />
      <path
        d="M7 12.5L10.5 16L17 9"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
