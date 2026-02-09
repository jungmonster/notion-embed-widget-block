import { useState, useRef, useCallback, useMemo } from "react";
import { Play, Pause, RotateCcw, Flag } from "lucide-react";
import { useWidgetParams } from "../../../hooks/useWidgetParams";
import { WidgetWrapper } from "../../common/WidgetWrapper";
import { getBooleanParam } from "../../../lib/paramParser";
import type { StopwatchParams } from "./types";

function formatTime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  const centis = Math.floor((ms % 1000) / 10);

  if (h > 0) {
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(centis).padStart(2, "0")}`;
}

export default function Stopwatch() {
  const { searchParams, config } = useWidgetParams();

  const params = useMemo<StopwatchParams>(() => ({
    showLaps: getBooleanParam(searchParams, "showLaps", true),
  }), [searchParams]);

  const [elapsed, setElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef(0);

  const start = useCallback(() => {
    startTimeRef.current = Date.now() - elapsed;
    intervalRef.current = setInterval(() => {
      setElapsed(Date.now() - startTimeRef.current);
    }, 10);
    setIsRunning(true);
  }, [elapsed]);

  const pause = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsRunning(false);
    setElapsed(0);
    setLaps([]);
  }, []);

  const lap = useCallback(() => {
    setLaps((prev) => [elapsed, ...prev]);
  }, [elapsed]);

  return (
    <WidgetWrapper config={config}>
      <div className="flex flex-col items-center gap-4 w-full max-w-xs">
        {/* 타이머 표시 */}
        <div className="text-5xl font-bold tabular-nums tracking-tight">
          {formatTime(elapsed)}
        </div>

        {/* 버튼 */}
        <div className="flex items-center gap-3">
          <button
            onClick={reset}
            className="p-2 rounded-full hover:bg-black/5 transition-colors cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-5 h-5 opacity-50" />
          </button>
          <button
            onClick={isRunning ? pause : start}
            className={`p-3 rounded-full text-white cursor-pointer ${
              isRunning ? "bg-red-500" : "bg-green-500"
            }`}
            title={isRunning ? "Pause" : "Start"}
          >
            {isRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
          </button>
          {params.showLaps && isRunning && (
            <button
              onClick={lap}
              className="p-2 rounded-full hover:bg-black/5 transition-colors cursor-pointer"
              title="Lap"
            >
              <Flag className="w-5 h-5 opacity-50" />
            </button>
          )}
        </div>

        {/* 랩 타임 */}
        {params.showLaps && laps.length > 0 && (
          <div className="w-full max-h-28 overflow-y-auto text-sm">
            {laps.map((lapTime, i) => (
              <div
                key={i}
                className="flex justify-between py-1 border-b border-current/5 px-2"
              >
                <span className="opacity-40">Lap {laps.length - i}</span>
                <span className="tabular-nums">{formatTime(lapTime)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </WidgetWrapper>
  );
}
