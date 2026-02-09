import { useState, useMemo, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, RotateCcw } from "lucide-react";
import { useWidgetParams } from "../../../hooks/useWidgetParams";
import { WidgetWrapper } from "../../common/WidgetWrapper";
import { getStringParam, getNumberParam, getBooleanParam } from "../../../lib/paramParser";
import type { CounterParams } from "./types";

/** Counter 위젯 메인 컴포넌트 */
export default function Counter() {
  const { searchParams, config } = useWidgetParams();

  const params = useMemo<CounterParams>(() => ({
    title: getStringParam(searchParams, "title", "Counter"),
    initial: getNumberParam(searchParams, "initial", 0),
    step: getNumberParam(searchParams, "step", 1),
    persist: getBooleanParam(searchParams, "persist", true),
    id: getStringParam(searchParams, "id", "default"),
  }), [searchParams]);

  const storageKey = `notion-widget-counter-${params.id}`;

  const [count, setCount] = useState(() => {
    if (params.persist) {
      const saved = localStorage.getItem(storageKey);
      if (saved !== null) return parseInt(saved, 10);
    }
    return params.initial;
  });

  // localStorage에 저장
  useEffect(() => {
    if (params.persist) {
      localStorage.setItem(storageKey, String(count));
    }
  }, [count, params.persist, storageKey]);

  const increment = useCallback(() => setCount((c) => c + params.step), [params.step]);
  const decrement = useCallback(() => setCount((c) => c - params.step), [params.step]);
  const reset = useCallback(() => setCount(params.initial), [params.initial]);

  return (
    <WidgetWrapper config={config}>
      <div className="flex flex-col items-center gap-5">
        {/* 제목 */}
        <h2 className="text-sm font-medium opacity-60 uppercase tracking-wider">
          {params.title}
        </h2>

        {/* 카운터 숫자 */}
        <div className="relative overflow-hidden h-20 min-w-[8rem]">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={count}
              initial={{ y: -60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="absolute inset-0 flex items-center justify-center text-6xl font-bold tabular-nums"
            >
              {count}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 컨트롤 버튼 */}
        <div className="flex items-center gap-3">
          <button
            onClick={decrement}
            className="p-3 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors cursor-pointer"
            title={`Decrease by ${params.step}`}
          >
            <Minus className="w-5 h-5" />
          </button>
          <button
            onClick={reset}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4 opacity-40" />
          </button>
          <button
            onClick={increment}
            className="p-3 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors cursor-pointer"
            title={`Increase by ${params.step}`}
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </WidgetWrapper>
  );
}
