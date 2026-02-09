export interface DiceParams {
  mode: "dice" | "number" | "coin";
  sides: number; // 주사위 면 수 (number 모드에서 최대값)
  count: number; // 주사위 개수
}
