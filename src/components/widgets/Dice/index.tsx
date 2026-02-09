import { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { Dices, RotateCcw } from "lucide-react";
import { useWidgetParams } from "../../../hooks/useWidgetParams";
import { WidgetWrapper } from "../../common/WidgetWrapper";
import { getStringParam, getNumberParam } from "../../../lib/paramParser";
import type { DiceParams } from "./types";

/** 주사위 눈금 위치 */
const DOT_POSITIONS: Record<number, number[][]> = {
  1: [[1, 1]],
  2: [[0, 2], [2, 0]],
  3: [[0, 2], [1, 1], [2, 0]],
  4: [[0, 0], [0, 2], [2, 0], [2, 2]],
  5: [[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]],
  6: [[0, 0], [0, 2], [1, 0], [1, 2], [2, 0], [2, 2]],
};

/** 주사위 면 컴포넌트 */
function DiceFace({ value }: { value: number }) {
  const dots = DOT_POSITIONS[value] || DOT_POSITIONS[1];

  return (
    <div className="w-20 h-20 bg-white border-2 border-gray-200 rounded-xl p-2 grid grid-cols-3 grid-rows-3 gap-0.5 shadow-sm">
      {Array.from({ length: 9 }).map((_, i) => {
        const row = Math.floor(i / 3);
        const col = i % 3;
        const hasDot = dots.some(([r, c]) => r === row && c === col);
        return (
          <div key={i} className="flex items-center justify-center">
            {hasDot && (
              <div className="w-3 h-3 bg-gray-800 rounded-full" />
            )}
          </div>
        );
      })}
    </div>
  );
}

function roll(sides: number): number {
  return Math.floor(Math.random() * sides) + 1;
}

export default function Dice() {
  const { searchParams, config } = useWidgetParams();

  const params = useMemo<DiceParams>(() => ({
    mode: getStringParam(searchParams, "mode", "dice") as DiceParams["mode"],
    sides: getNumberParam(searchParams, "sides", 6),
    count: Math.min(getNumberParam(searchParams, "count", 1), 6),
  }), [searchParams]);

  const [results, setResults] = useState<number[]>(() =>
    Array.from({ length: params.count }, () => roll(params.sides))
  );
  const [isRolling, setIsRolling] = useState(false);
  const [coinFace, setCoinFace] = useState<"heads" | "tails">("heads");

  const doRoll = useCallback(() => {
    setIsRolling(true);

    if (params.mode === "coin") {
      setTimeout(() => {
        setCoinFace(Math.random() < 0.5 ? "heads" : "tails");
        setIsRolling(false);
      }, 500);
      return;
    }

    // 애니메이션을 위해 여러 번 랜덤 값을 보여줌
    let count = 0;
    const interval = setInterval(() => {
      setResults(Array.from({ length: params.count }, () => roll(params.sides)));
      count++;
      if (count >= 8) {
        clearInterval(interval);
        setIsRolling(false);
      }
    }, 60);
  }, [params]);

  const total = results.reduce((a, b) => a + b, 0);

  return (
    <WidgetWrapper config={config}>
      <div className="flex flex-col items-center gap-5">
        {params.mode === "coin" ? (
          /* 동전 */
          <motion.div
            animate={isRolling ? { rotateY: [0, 360, 720] } : {}}
            transition={{ duration: 0.5 }}
            className={`w-24 h-24 rounded-full flex items-center justify-center text-2xl font-bold border-4 ${
              coinFace === "heads"
                ? "bg-yellow-100 border-yellow-400 text-yellow-700"
                : "bg-gray-100 border-gray-400 text-gray-700"
            }`}
          >
            {coinFace === "heads" ? "H" : "T"}
          </motion.div>
        ) : params.mode === "dice" && params.sides === 6 ? (
          /* 6면 주사위 시각화 */
          <div className="flex gap-3 flex-wrap justify-center">
            {results.map((val, i) => (
              <motion.div
                key={i}
                animate={isRolling ? { rotate: [0, 360] } : { rotate: 0 }}
                transition={{ duration: 0.3 }}
              >
                <DiceFace value={val} />
              </motion.div>
            ))}
          </div>
        ) : (
          /* 숫자 표시 */
          <div className="flex gap-3 flex-wrap justify-center">
            {results.map((val, i) => (
              <motion.div
                key={i}
                animate={isRolling ? { scale: [1, 1.2, 1] } : {}}
                className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-2xl font-bold"
              >
                {val}
              </motion.div>
            ))}
          </div>
        )}

        {/* 합계 (여러 개일 때) */}
        {params.mode !== "coin" && params.count > 1 && (
          <p className="text-sm opacity-50">
            Total: <span className="font-bold">{total}</span>
          </p>
        )}

        {/* 결과 라벨 (동전) */}
        {params.mode === "coin" && (
          <p className="text-lg font-semibold">
            {coinFace === "heads" ? "Heads" : "Tails"}
          </p>
        )}

        {/* 굴리기 버튼 */}
        <button
          onClick={doRoll}
          disabled={isRolling}
          className="flex items-center gap-2 px-5 py-2 bg-blue-500 text-white rounded-full text-sm font-medium hover:bg-blue-600 disabled:opacity-50 transition-colors cursor-pointer"
        >
          {params.mode === "coin" ? (
            <><RotateCcw className="w-4 h-4" /> Flip</>
          ) : (
            <><Dices className="w-4 h-4" /> Roll</>
          )}
        </button>
      </div>
    </WidgetWrapper>
  );
}
