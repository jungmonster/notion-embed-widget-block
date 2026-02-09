/** 모든 위젯이 공유하는 기본 설정 인터페이스 */
export interface WidgetConfig {
  theme?: "light" | "dark" | "transparent";
  bg?: string; // 커스텀 배경색 (hex, # 없이)
  radius?: number; // border-radius (px)
  padding?: number; // 내부 여백 (px)
  font?: string; // 폰트 패밀리
}

export type ThemeType = "light" | "dark" | "transparent";
