import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw, SkipForward } from "lucide-react";
import { useWidgetParams } from "../../../hooks/useWidgetParams";
import { WidgetWrapper } from "../../common/WidgetWrapper";
import { getNumberParam, getBooleanParam } from "../../../lib/paramParser";
import type { PomodoroParams } from "./types";

type Phase = "work" | "break" | "longBreak";

const PHASE_LABELS: Record<Phase, string> = {
  work: "Focus",
  break: "Short Break",
  longBreak: "Long Break",
};

const PHASE_COLORS: Record<Phase, string> = {
  work: "#ef4444",
  break: "#22c55e",
  longBreak: "#3b82f6",
};

/** Pomodoro 위젯 메인 컴포넌트 */
export default function Pomodoro() {
  const { searchParams, config } = useWidgetParams();

  const params = useMemo<PomodoroParams>(() => ({
    work: getNumberParam(searchParams, "work", 25),
    break_: getNumberParam(searchParams, "break", 5),
    longBreak: getNumberParam(searchParams, "longBreak", 15),
    rounds: getNumberParam(searchParams, "rounds", 4),
    autoStart: getBooleanParam(searchParams, "autoStart", false),
  }), [searchParams]);

  const [phase, setPhase] = useState<Phase>("work");
  const [round, setRound] = useState(1);
  const [secondsLeft, setSecondsLeft] = useState(params.work * 60);
  const [isRunning, setIsRunning] = useState(params.autoStart);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const totalSeconds = useMemo(() => {
    if (phase === "work") return params.work * 60;
    if (phase === "break") return params.break_ * 60;
    return params.longBreak * 60;
  }, [phase, params]);

  const progress = totalSeconds > 0 ? ((totalSeconds - secondsLeft) / totalSeconds) * 100 : 0;

  // 다음 페이즈로 전환
  const nextPhase = useCallback(() => {
    if (phase === "work") {
      if (round >= params.rounds) {
        setPhase("longBreak");
        setSecondsLeft(params.longBreak * 60);
      } else {
        setPhase("break");
        setSecondsLeft(params.break_ * 60);
      }
    } else {
      if (phase === "longBreak") {
        setRound(1);
      } else {
        setRound((r) => r + 1);
      }
      setPhase("work");
      setSecondsLeft(params.work * 60);
    }
    setIsRunning(false);
  }, [phase, round, params]);

  // 타이머 동작
  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          nextPhase();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, nextPhase]);

  const reset = () => {
    setIsRunning(false);
    setPhase("work");
    setRound(1);
    setSecondsLeft(params.work * 60);
  };

  const skip = () => {
    nextPhase();
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  // 원형 프로그레스 바 계산
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <WidgetWrapper config={config}>
      <div className="flex flex-col items-center gap-4">
        {/* 페이즈 라벨 */}
        <div className="text-sm font-medium opacity-60 uppercase tracking-wider">
          {PHASE_LABELS[phase]} · Round {round}/{params.rounds}
        </div>

        {/* 원형 타이머 */}
        <div className="relative w-48 h-48 flex items-center justify-center">
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              opacity={0.1}
            />
            <motion.circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke={PHASE_COLORS[phase]}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.5, ease: "linear" }}
            />
          </svg>
          <div className="text-center">
            <span className="text-4xl font-bold tabular-nums">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* 컨트롤 버튼 */}
        <div className="flex items-center gap-3">
          <button
            onClick={reset}
            className="p-2 rounded-full hover:bg-black/5 transition-colors cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-5 h-5 opacity-50" />
          </button>
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="p-3 rounded-full text-white cursor-pointer"
            style={{ backgroundColor: PHASE_COLORS[phase] }}
            title={isRunning ? "Pause" : "Start"}
          >
            {isRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
          </button>
          <button
            onClick={skip}
            className="p-2 rounded-full hover:bg-black/5 transition-colors cursor-pointer"
            title="Skip"
          >
            <SkipForward className="w-5 h-5 opacity-50" />
          </button>
        </div>
      </div>
    </WidgetWrapper>
  );
}
