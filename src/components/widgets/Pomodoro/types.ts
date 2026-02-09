/** Pomodoro 위젯 파라미터 타입 */
export interface PomodoroParams {
  work: number; // 작업 시간 (분)
  break_: number; // 휴식 시간 (분)
  longBreak: number; // 긴 휴식 시간 (분)
  rounds: number; // 긴 휴식 전 라운드 수
  autoStart: boolean; // 자동 시작 여부
}
