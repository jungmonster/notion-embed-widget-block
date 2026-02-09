/** D-Day 위젯 파라미터 타입 */
export interface DDayParams {
  date: string; // 목표 날짜 (YYYY-MM-DD) - 필수
  title: string; // 위젯 제목
  showProgress: boolean; // 진행률 바 표시 여부
  startDate: string | null; // 진행률 계산용 시작일
  emoji: string; // 제목 옆 이모지
}
