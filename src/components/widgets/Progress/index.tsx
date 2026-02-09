import { useMemo } from "react";
import { motion } from "framer-motion";
import { useWidgetParams } from "../../../hooks/useWidgetParams";
import { WidgetWrapper } from "../../common/WidgetWrapper";
import { getStringParam, getNumberParam, getBooleanParam } from "../../../lib/paramParser";
import { hexToColor } from "../../../lib/theme";
import type { ProgressParams } from "./types";

const SIZE_MAP = {
  sm: "h-2",
  md: "h-4",
  lg: "h-6",
};

/** Progress 위젯 메인 컴포넌트 */
export default function Progress() {
  const { searchParams, config } = useWidgetParams();

  const params = useMemo<ProgressParams>(() => ({
    value: Math.min(100, Math.max(0, getNumberParam(searchParams, "value", 0))),
    label: getStringParam(searchParams, "label", "Progress"),
    color: getStringParam(searchParams, "color", "3b82f6"),
    showPercent: getBooleanParam(searchParams, "showPercent", true),
    size: getStringParam(searchParams, "size", "md") as ProgressParams["size"],
  }), [searchParams]);

  const barColor = hexToColor(params.color);

  return (
    <WidgetWrapper config={config}>
      <div className="flex flex-col gap-3 w-full max-w-sm px-4">
        {/* 라벨 및 퍼센트 */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">{params.label}</span>
          {params.showPercent && (
            <motion.span
              className="text-sm font-bold tabular-nums"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {params.value}%
            </motion.span>
          )}
        </div>

        {/* 프로그레스 바 */}
        <div className={`w-full ${SIZE_MAP[params.size]} bg-gray-200 rounded-full overflow-hidden`}>
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: barColor }}
            initial={{ width: 0 }}
            animate={{ width: `${params.value}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>
    </WidgetWrapper>
  );
}
