/** Counter 위젯 파라미터 타입 */
export interface CounterParams {
  title: string;
  initial: number; // 초기값
  step: number; // 증가/감소 단위
  persist: boolean; // localStorage 저장 여부
  id: string; // localStorage 키 (여러 카운터 구분)
}
