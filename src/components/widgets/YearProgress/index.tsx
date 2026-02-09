import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { useWidgetParams } from "../../../hooks/useWidgetParams";
import { WidgetWrapper } from "../../common/WidgetWrapper";
import { getStringParam } from "../../../lib/paramParser";
import { hexToColor } from "../../../lib/theme";
import type { YearProgressParams } from "./types";

interface ProgressItem {
  label: string;
  value: number;
}

function calculateProgress(): Record<string, ProgressItem> {
  const now = new Date();
  const year = now.getFullYear();

  // 올해 진행률
  const yearStart = new Date(year, 0, 1).getTime();
  const yearEnd = new Date(year + 1, 0, 1).getTime();
  const yearProgress = ((now.getTime() - yearStart) / (yearEnd - yearStart)) * 100;

  // 이번 달 진행률
  const monthStart = new Date(year, now.getMonth(), 1).getTime();
  const monthEnd = new Date(year, now.getMonth() + 1, 1).getTime();
  const monthProgress = ((now.getTime() - monthStart) / (monthEnd - monthStart)) * 100;

  // 이번 주 진행률 (월요일 시작)
  const day = now.getDay();
  const mondayOffset = day === 0 ? 6 : day - 1;
  const weekStart = new Date(year, now.getMonth(), now.getDate() - mondayOffset, 0, 0, 0).getTime();
  const weekEnd = weekStart + 7 * 24 * 60 * 60 * 1000;
  const weekProgress = ((now.getTime() - weekStart) / (weekEnd - weekStart)) * 100;

  // 오늘 진행률
  const dayStart = new Date(year, now.getMonth(), now.getDate(), 0, 0, 0).getTime();
  const dayEnd = dayStart + 24 * 60 * 60 * 1000;
  const dayProgress = ((now.getTime() - dayStart) / (dayEnd - dayStart)) * 100;

  return {
    year: { label: `${year}`, value: Math.min(100, yearProgress) },
    month: {
      label: now.toLocaleDateString("en-US", { month: "long" }),
      value: Math.min(100, monthProgress),
    },
    week: { label: "This Week", value: Math.min(100, weekProgress) },
    day: { label: "Today", value: Math.min(100, dayProgress) },
  };
}

export default function YearProgress() {
  const { searchParams, config } = useWidgetParams();

  const params = useMemo<YearProgressParams>(() => ({
    show: getStringParam(searchParams, "show", "year,month,week,day"),
    color: getStringParam(searchParams, "color", "3b82f6"),
  }), [searchParams]);

  const [progress, setProgress] = useState(calculateProgress);

  useEffect(() => {
    const timer = setInterval(() => setProgress(calculateProgress()), 60000);
    return () => clearInterval(timer);
  }, []);

  const showItems = params.show.split(",").map((s) => s.trim()).filter(Boolean);
  const barColor = hexToColor(params.color);

  return (
    <WidgetWrapper config={config}>
      <div className="flex flex-col gap-4 w-full max-w-sm px-4">
        {showItems.map((key) => {
          const item = progress[key];
          if (!item) return null;

          return (
            <div key={key}>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium">{item.label}</span>
                <span className="tabular-nums opacity-60">
                  {item.value.toFixed(1)}%
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: barColor }}
                  initial={{ width: 0 }}
                  animate={{ width: `${item.value}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </WidgetWrapper>
  );
}
