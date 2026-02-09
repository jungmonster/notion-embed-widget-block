import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useWidgetParams } from "../../../hooks/useWidgetParams";
import { WidgetWrapper } from "../../common/WidgetWrapper";
import { ErrorFallback } from "../../common/ErrorFallback";
import { getStringParam } from "../../../lib/paramParser";
import type { HabitTrackerParams } from "./types";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** 이번 주 월요일 날짜를 YYYY-MM-DD 형식으로 반환 */
function getWeekKey(): string {
  const now = new Date();
  const day = now.getDay();
  const diff = day === 0 ? 6 : day - 1;
  const monday = new Date(now);
  monday.setDate(now.getDate() - diff);
  return monday.toISOString().split("T")[0];
}

type HabitData = Record<string, boolean[]>;

export default function HabitTracker() {
  const { searchParams, config } = useWidgetParams();

  const params = useMemo<HabitTrackerParams>(() => ({
    habits: getStringParam(searchParams, "habits", ""),
    id: getStringParam(searchParams, "id", "default"),
  }), [searchParams]);

  const habits = useMemo(
    () =>
      params.habits
        ? decodeURIComponent(params.habits).split("|").map((h) => h.trim()).filter(Boolean)
        : [],
    [params.habits]
  );

  const storageKey = `notion-widget-habit-${params.id}`;
  const weekKey = getWeekKey();

  const [data, setData] = useState<HabitData>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed._week === weekKey) return parsed;
      }
    } catch { /* 무시 */ }
    const initial: HabitData = { _week: [] as unknown as boolean[] };
    for (const h of habits) {
      initial[h] = Array(7).fill(false);
    }
    return initial;
  });

  // 주가 바뀌면 리셋
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed._week !== weekKey) {
          const fresh: HabitData = {};
          for (const h of habits) {
            fresh[h] = Array(7).fill(false);
          }
          setData(fresh);
        }
      } catch { /* 무시 */ }
    }
  }, [weekKey, habits, storageKey]);

  useEffect(() => {
    localStorage.setItem(
      storageKey,
      JSON.stringify({ ...data, _week: weekKey })
    );
  }, [data, storageKey, weekKey]);

  const toggle = (habit: string, dayIndex: number) => {
    setData((prev) => {
      const arr = [...(prev[habit] || Array(7).fill(false))];
      arr[dayIndex] = !arr[dayIndex];
      return { ...prev, [habit]: arr };
    });
  };

  if (habits.length === 0) {
    return (
      <ErrorFallback message="habits parameter is required. (e.g. ?habits=Exercise|Reading|Meditation)" />
    );
  }

  const today = new Date().getDay();
  const todayIndex = today === 0 ? 6 : today - 1;

  return (
    <WidgetWrapper config={config}>
      <div className="w-full max-w-md px-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left py-2 pr-3 font-medium opacity-60 text-xs">
                Habit
              </th>
              {DAYS.map((d, i) => (
                <th
                  key={d}
                  className={`text-center py-2 px-1 text-xs font-medium ${
                    i === todayIndex ? "opacity-100" : "opacity-40"
                  }`}
                >
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {habits.map((habit) => (
              <tr key={habit} className="border-t border-current/5">
                <td className="py-2 pr-3 font-medium text-xs truncate max-w-[100px]">
                  {habit}
                </td>
                {DAYS.map((_, dayIdx) => {
                  const checked = data[habit]?.[dayIdx] ?? false;
                  return (
                    <td key={dayIdx} className="text-center py-2 px-1">
                      <button
                        onClick={() => toggle(habit, dayIdx)}
                        className={`w-7 h-7 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                          checked
                            ? "bg-green-500 text-white"
                            : "bg-current/5 hover:bg-current/10"
                        }`}
                      >
                        {checked && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 500 }}
                          >
                            <Check className="w-4 h-4" />
                          </motion.div>
                        )}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </WidgetWrapper>
  );
}
