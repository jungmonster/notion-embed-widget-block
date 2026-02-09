import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWidgetParams } from "../../../hooks/useWidgetParams";
import { WidgetWrapper } from "../../common/WidgetWrapper";
import { getStringParam, getBooleanParam } from "../../../lib/paramParser";
import type { ClockParams } from "./types";

/** 아날로그 시계 컴포넌트 */
function AnalogClock({ hours, minutes, seconds }: { hours: number; minutes: number; seconds: number }) {
  const hourDeg = (hours % 12) * 30 + minutes * 0.5;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const secondDeg = seconds * 6;

  return (
    <div className="relative w-48 h-48">
      <div className="absolute inset-0 rounded-full border-2 border-current opacity-20" />

      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="absolute top-0 left-1/2 h-full w-px origin-bottom"
          style={{ transform: `translateX(-50%) rotate(${i * 30}deg)` }}
        >
          <div className={`w-0.5 bg-current mx-auto ${i % 3 === 0 ? "h-3 opacity-60" : "h-1.5 opacity-30"}`} />
        </div>
      ))}

      <div
        className="absolute top-1/2 left-1/2 origin-bottom"
        style={{
          transform: `translate(-50%, -100%) rotate(${hourDeg}deg)`,
          width: "3px",
          height: "28%",
          backgroundColor: "currentColor",
          borderRadius: "2px",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 origin-bottom"
        style={{
          transform: `translate(-50%, -100%) rotate(${minuteDeg}deg)`,
          width: "2px",
          height: "36%",
          backgroundColor: "currentColor",
          borderRadius: "2px",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 origin-bottom"
        style={{
          transform: `translate(-50%, -100%) rotate(${secondDeg}deg)`,
          width: "1px",
          height: "40%",
          backgroundColor: "#ef4444",
          borderRadius: "1px",
        }}
      />
      <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-current rounded-full -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}

/** 디지털 시계 숫자 애니메이션 (2자리 단위) */
function DigitPair({ value }: { value: string }) {
  return (
    <div className="relative overflow-hidden h-16 w-16">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center text-5xl font-bold tabular-nums"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

/** 타임존에서 시/분/초 추출 */
function getTimeParts(date: Date, timezone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hour12: false,
  }).formatToParts(date);

  const h = parseInt(parts.find((p) => p.type === "hour")?.value ?? "0");
  const m = parseInt(parts.find((p) => p.type === "minute")?.value ?? "0");
  const s = parseInt(parts.find((p) => p.type === "second")?.value ?? "0");
  return { hours: h, minutes: m, seconds: s };
}

/** Clock 위젯 메인 컴포넌트 */
export default function Clock() {
  const { searchParams, config } = useWidgetParams();

  const params = useMemo<ClockParams>(() => ({
    mode: getStringParam(searchParams, "mode", "digital") as ClockParams["mode"],
    showSeconds: getBooleanParam(searchParams, "showSeconds", true),
    showDate: getBooleanParam(searchParams, "showDate", false),
    timezone: getStringParam(searchParams, "timezone", Intl.DateTimeFormat().resolvedOptions().timeZone),
    hour12: getBooleanParam(searchParams, "hour12", false),
  }), [searchParams]);

  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const { hours, minutes, seconds } = getTimeParts(now, params.timezone);

  // 12시간제 변환
  const displayHours = params.hour12
    ? hours === 0 ? 12 : hours > 12 ? hours - 12 : hours
    : hours;
  const ampm = params.hour12 ? (hours >= 12 ? "PM" : "AM") : null;

  const pad = (n: number) => String(n).padStart(2, "0");

  const dateStr = now.toLocaleDateString("en-US", {
    timeZone: params.timezone,
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <WidgetWrapper config={config}>
      <div className="flex flex-col items-center gap-3">
        {params.mode === "analog" ? (
          <AnalogClock hours={hours} minutes={minutes} seconds={seconds} />
        ) : (
          <div className="flex items-center gap-1">
            <DigitPair value={pad(displayHours)} />
            <span className="text-4xl font-light opacity-30">:</span>
            <DigitPair value={pad(minutes)} />
            {params.showSeconds && (
              <>
                <span className="text-4xl font-light opacity-30">:</span>
                <DigitPair value={pad(seconds)} />
              </>
            )}
            {ampm && (
              <span className="text-lg font-medium opacity-50 ml-2 self-end mb-2">
                {ampm}
              </span>
            )}
          </div>
        )}

        {params.showDate && (
          <p className="text-sm opacity-50">{dateStr}</p>
        )}
      </div>
    </WidgetWrapper>
  );
}
