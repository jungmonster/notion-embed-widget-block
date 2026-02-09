import { useMemo } from "react";
import { useWidgetParams } from "../../../hooks/useWidgetParams";
import { WidgetWrapper } from "../../common/WidgetWrapper";
import { ErrorFallback } from "../../common/ErrorFallback";
import { getStringParam } from "../../../lib/paramParser";
import type { TextBannerParams } from "./types";

const SIZE_MAP = {
  sm: "text-xl",
  md: "text-3xl",
  lg: "text-5xl",
  xl: "text-7xl",
};

const WEIGHT_MAP = {
  normal: "font-normal",
  bold: "font-bold",
  extrabold: "font-extrabold",
};

const ALIGN_MAP = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

/** 미리 정의된 그라데이션 프리셋 */
const GRADIENT_PRESETS: Record<string, string> = {
  sunset: "from-orange-500 via-red-500 to-pink-500",
  ocean: "from-cyan-500 via-blue-500 to-indigo-500",
  forest: "from-green-400 via-emerald-500 to-teal-600",
  purple: "from-purple-500 via-violet-500 to-indigo-500",
  fire: "from-yellow-400 via-orange-500 to-red-600",
  rainbow: "from-red-500 via-yellow-500 to-blue-500",
  mint: "from-teal-400 to-cyan-300",
  rose: "from-pink-400 via-rose-500 to-red-400",
};

export default function TextBanner() {
  const { searchParams, config } = useWidgetParams();

  const params = useMemo<TextBannerParams>(() => ({
    text: decodeURIComponent(getStringParam(searchParams, "text", "")),
    size: getStringParam(searchParams, "size", "lg") as TextBannerParams["size"],
    weight: getStringParam(searchParams, "weight", "bold") as TextBannerParams["weight"],
    gradient: getStringParam(searchParams, "gradient", ""),
    align: getStringParam(searchParams, "align", "center") as TextBannerParams["align"],
  }), [searchParams]);

  if (!params.text) {
    return (
      <ErrorFallback message="text parameter is required. (e.g. ?text=Hello%20World)" />
    );
  }

  const gradientClasses = params.gradient
    ? GRADIENT_PRESETS[params.gradient] || params.gradient
    : "";

  const hasGradient = !!gradientClasses;

  return (
    <WidgetWrapper config={config}>
      <div className={`w-full px-6 ${ALIGN_MAP[params.align]}`}>
        <h1
          className={`${SIZE_MAP[params.size]} ${WEIGHT_MAP[params.weight]} leading-tight ${
            hasGradient
              ? `bg-gradient-to-r ${gradientClasses} bg-clip-text text-transparent`
              : ""
          }`}
        >
          {params.text}
        </h1>
      </div>
    </WidgetWrapper>
  );
}
