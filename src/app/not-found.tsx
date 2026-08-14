import Link from "next/link";
import Logo from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4">
      <Logo />
      <h1 className="text-2xl font-bold text-text-primary">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="text-text-secondary">
        요청하신 할 일을 찾을 수 없습니다.
      </p>
      <Link
        href="/"
        className="rounded-lg bg-brand px-6 py-3 font-medium text-white transition-colors hover:bg-brand-hover"
      >
        목록으로 돌아가기
      </Link>
    </div>
  );
}
