interface EmptyStateProps {
  message: string;
}

/** 목록이 비어 있을 때 표시하는 컴포넌트 */
export default function EmptyState({ message }: EmptyStateProps) {
  return (
    <p className="py-8 text-center text-sm text-text-tertiary sm:text-base">
      {message}
    </p>
  );
}
