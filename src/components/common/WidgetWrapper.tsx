import type { WidgetConfig } from "../../types/widget";
import { ThemeProvider } from "./ThemeProvider";
import { themeStyles, hexToColor } from "../../lib/theme";

interface WidgetWrapperProps {
  config: WidgetConfig;
  children: React.ReactNode;
}

/** 모든 위젯을 감싸는 공통 래퍼 (배경, 테마, 패딩 등 적용) */
export function WidgetWrapper({ config, children }: WidgetWrapperProps) {
  const theme = config.theme ?? "light";
  const style = themeStyles[theme];

  const customStyle: React.CSSProperties = {
    ...(config.bg && { backgroundColor: hexToColor(config.bg) }),
    ...(config.radius && { borderRadius: `${config.radius}px` }),
    ...(config.padding !== undefined && { padding: `${config.padding}px` }),
    ...(config.font && { fontFamily: config.font }),
  };

  return (
    <ThemeProvider theme={theme}>
      <div
        className={`w-full h-full overflow-hidden flex items-center justify-center ${!config.bg ? style.bg : ""} ${style.text}`}
        style={customStyle}
      >
        {children}
      </div>
    </ThemeProvider>
  );
}
