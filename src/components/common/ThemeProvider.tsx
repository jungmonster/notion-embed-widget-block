import { createContext, useContext } from "react";
import type { ThemeType } from "../../types/widget";

interface ThemeContextValue {
  theme: ThemeType;
}

const ThemeContext = createContext<ThemeContextValue>({ theme: "light" });

export function useTheme() {
  return useContext(ThemeContext);
}

interface ThemeProviderProps {
  theme: ThemeType;
  children: React.ReactNode;
}

/** 테마 컨텍스트를 제공하는 프로바이더 */
export function ThemeProvider({ theme, children }: ThemeProviderProps) {
  return (
    <ThemeContext.Provider value={{ theme }}>{children}</ThemeContext.Provider>
  );
}
