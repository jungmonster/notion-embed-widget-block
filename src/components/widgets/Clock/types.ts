/** Clock 위젯 파라미터 타입 */
export interface ClockParams {
  mode: "digital" | "analog";
  showSeconds: boolean;
  showDate: boolean;
  timezone: string; // IANA timezone (e.g. "Asia/Seoul")
  hour12: boolean; // 12시간제 여부
}
