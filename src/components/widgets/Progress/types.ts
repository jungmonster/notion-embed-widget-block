/** Progress 위젯 파라미터 타입 */
export interface ProgressParams {
  value: number; // 현재값 (0~100)
  label: string; // 라벨
  color: string; // 바 색상 (hex)
  showPercent: boolean; // 퍼센트 표시
  size: "sm" | "md" | "lg"; // 바 크기
}
