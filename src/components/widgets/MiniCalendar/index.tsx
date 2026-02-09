import { useMemo } from "react";
import { useWidgetParams } from "../../../hooks/useWidgetParams";
import { WidgetWrapper } from "../../common/WidgetWrapper";
import { getStringParam, getBooleanParam } from "../../../lib/paramParser";
import { hexToColor } from "../../../lib/theme";
import type { MiniCalendarParams } from "./types";

const WEEK_LABELS_SUN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WEEK_LABELS_MON = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function MiniCalendar() {
  const { searchParams, config } = useWidgetParams();

  const params = useMemo<MiniCalendarParams>(() => ({
    highlights: getStringParam(searchParams, "highlights", ""),
    color: getStringParam(searchParams, "color", "3b82f6"),
    startMonday: getBooleanParam(searchParams, "startMonday", true),
  }), [searchParams]);

  const highlightSet = useMemo(() => {
    if (!params.highlights) return new Set<number>();
    return new Set(
      params.highlights.split(",").map((d) => parseInt(d.trim())).filter((n) => !isNaN(n))
    );
  }, [params.highlights]);

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const todayDate = today.getDate();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // 시작 요일 오프셋 계산
  const offset = params.startMonday
    ? (firstDay === 0 ? 6 : firstDay - 1)
    : firstDay;

  const weeks = WEEK_LABELS_SUN;
  const labels = params.startMonday ? WEEK_LABELS_MON : weeks;

  const monthName = today.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const accentColor = hexToColor(params.color);

  // 달력 셀 생성
  const cells: (number | null)[] = [];
  for (let i = 0; i < offset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <WidgetWrapper config={config}>
      <div className="w-full max-w-xs px-2">
        {/* 월 헤더 */}
        <h3 className="text-center font-semibold mb-3">{monthName}</h3>

        {/* 요일 헤더 */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {labels.map((d) => (
            <div key={d} className="text-center text-xs font-medium opacity-40 py-1">
              {d}
            </div>
          ))}
        </div>

        {/* 날짜 그리드 */}
        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            if (day === null) {
              return <div key={i} className="aspect-square" />;
            }

            const isToday = day === todayDate;
            const isHighlight = highlightSet.has(day);

            return (
              <div
                key={i}
                className={`aspect-square flex items-center justify-center text-sm rounded-lg transition-colors ${
                  isToday ? "font-bold ring-2 ring-current/20" : ""
                }`}
                style={
                  isHighlight
                    ? { backgroundColor: accentColor, color: "white", fontWeight: 600 }
                    : isToday
                      ? { backgroundColor: accentColor + "20" }
                      : undefined
                }
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>
    </WidgetWrapper>
  );
}
