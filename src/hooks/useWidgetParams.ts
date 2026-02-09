import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type { WidgetConfig, ThemeType } from "../types/widget";
import { getStringParam, getNumberParam } from "../lib/paramParser";

/** URL 파라미터에서 공통 위젯 설정을 파싱하는 훅 */
export function useWidgetParams(): {
  searchParams: URLSearchParams;
  config: WidgetConfig;
} {
  const [searchParams] = useSearchParams();

  const config = useMemo<WidgetConfig>(() => {
    const theme = getStringParam(searchParams, "theme", "light") as ThemeType;
    const bg = searchParams.get("bg") ?? undefined;
    const radius = getNumberParam(searchParams, "radius", 0);
    const padding = getNumberParam(searchParams, "padding", 16);
    const font = searchParams.get("font") ?? undefined;

    return { theme, bg, radius, padding, font };
  }, [searchParams]);

  return { searchParams, config };
}
