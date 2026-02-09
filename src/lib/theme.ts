import type { ThemeType } from "../types/widget";

/** 테마별 기본 스타일 매핑 */
export const themeStyles: Record<ThemeType, { bg: string; text: string }> = {
  light: {
    bg: "bg-white",
    text: "text-gray-900",
  },
  dark: {
    bg: "bg-gray-900",
    text: "text-white",
  },
  transparent: {
    bg: "bg-transparent",
    text: "text-gray-900",
  },
};

/** hex 문자열을 CSS 색상으로 변환 (# 없이 전달받음) */
export function hexToColor(hex: string): string {
  return `#${hex.replace(/^#/, "")}`;
}
