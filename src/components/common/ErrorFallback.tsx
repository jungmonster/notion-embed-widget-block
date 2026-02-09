import { AlertCircle } from "lucide-react";

interface ErrorFallbackProps {
  message?: string;
}

/** 잘못된 파라미터 또는 에러 발생 시 표시하는 폴백 컴포넌트 */
export function ErrorFallback({
  message = "잘못된 파라미터입니다. URL을 확인해주세요.",
}: ErrorFallbackProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gray-50 text-gray-500">
      <AlertCircle className="w-10 h-10" />
      <p className="text-sm text-center px-4">{message}</p>
    </div>
  );
}
