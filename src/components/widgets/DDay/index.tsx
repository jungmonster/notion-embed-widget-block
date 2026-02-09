import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWidgetParams } from "../../../hooks/useWidgetParams";
import { WidgetWrapper } from "../../common/WidgetWrapper";
import { ErrorFallback } from "../../common/ErrorFallback";
import {
  getStringParam,
  getBooleanParam,
  getDateParam,
} from "../../../lib/paramParser";
import type { DDayParams } from "./types";

/** 남은 시간 계산 결과 */
interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
  isPast: boolean;
}

function calculateTimeLeft(targetDate: Date): TimeLeft {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();
  const isPast = diff < 0;
  const absDiff = Math.abs(diff);

  const totalDays = Math.floor(absDiff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((absDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((absDiff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((absDiff % (1000 * 60)) / 1000);

  return { days: totalDays, hours, minutes, seconds, totalDays, isPast };
}

/** 진행률 계산 (0~100) */
function calculateProgress(startDate: Date, targetDate: Date): number {
  const now = new Date();
  const total = targetDate.getTime() - startDate.getTime();
  const elapsed = now.getTime() - startDate.getTime();

  if (total <= 0) return 100;
  return Math.min(100, Math.max(0, (elapsed / total) * 100));
}

/** 숫자 전환 애니메이션 컴포넌트 */
function AnimatedNumber({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative overflow-hidden h-12 w-16">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={value}
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center justify-center text-3xl font-bold tabular-nums"
          >
            {String(value).padStart(2, "0")}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="text-xs opacity-60 mt-1">{label}</span>
    </div>
  );
}

/** D-Day 위젯 메인 컴포넌트 */
export default function DDay() {
  const { searchParams, config } = useWidgetParams();

  // 파라미터 파싱
  const params = useMemo<DDayParams | null>(() => {
    const targetDate = getDateParam(searchParams, "date");
    if (!targetDate) return null;

    return {
      date: searchParams.get("date")!,
      title: getStringParam(searchParams, "title", "D-Day"),
      showProgress: getBooleanParam(searchParams, "showProgress", false),
      startDate: searchParams.get("startDate"),
      emoji: decodeURIComponent(
        getStringParam(searchParams, "emoji", "🎯")
      ),
    };
  }, [searchParams]);

  const targetDate = useMemo(
    () => (params ? new Date(params.date) : null),
    [params]
  );

  const startDate = useMemo(
    () => (params?.startDate ? new Date(params.startDate) : null),
    [params]
  );

  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(
    targetDate ? calculateTimeLeft(targetDate) : null
  );

  // 1초마다 카운트다운 업데이트
  useEffect(() => {
    if (!targetDate) return;

    setTimeLeft(calculateTimeLeft(targetDate));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!params || !targetDate || !timeLeft) {
    return (
      <ErrorFallback message="date 파라미터가 필요합니다. (예: ?date=2026-03-01)" />
    );
  }

  const progress =
    params.showProgress && startDate
      ? calculateProgress(startDate, targetDate)
      : null;

  const dDayLabel = timeLeft.isPast
    ? `D+${timeLeft.totalDays}`
    : timeLeft.totalDays === 0
      ? "D-Day"
      : `D-${timeLeft.totalDays}`;

  return (
    <WidgetWrapper config={config}>
      <div className="flex flex-col items-center gap-4 w-full max-w-sm">
        {/* 제목 */}
        <div className="flex items-center gap-2">
          <span className="text-2xl">{params.emoji}</span>
          <h2 className="text-lg font-semibold">{params.title}</h2>
        </div>

        {/* D-Day 라벨 */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-4xl font-extrabold"
        >
          {dDayLabel}
        </motion.div>

        {/* 카운트다운 타이머 */}
        <div className="flex gap-3">
          <AnimatedNumber value={timeLeft.days} label="일" />
          <span className="text-2xl font-light opacity-30 self-start mt-2">
            :
          </span>
          <AnimatedNumber value={timeLeft.hours} label="시" />
          <span className="text-2xl font-light opacity-30 self-start mt-2">
            :
          </span>
          <AnimatedNumber value={timeLeft.minutes} label="분" />
          <span className="text-2xl font-light opacity-30 self-start mt-2">
            :
          </span>
          <AnimatedNumber value={timeLeft.seconds} label="초" />
        </div>

        {/* 프로그레스 바 */}
        {progress !== null && (
          <div className="w-full mt-2">
            <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-blue-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
            <p className="text-xs opacity-50 text-center mt-1">
              {progress.toFixed(1)}% 경과
            </p>
          </div>
        )}
      </div>
    </WidgetWrapper>
  );
}
