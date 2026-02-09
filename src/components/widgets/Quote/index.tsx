import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw } from "lucide-react";
import { useWidgetParams } from "../../../hooks/useWidgetParams";
import { WidgetWrapper } from "../../common/WidgetWrapper";
import { getStringParam } from "../../../lib/paramParser";
import quotesData from "./data/quotes.json";
import type { QuoteParams, Quote } from "./types";

/** 날짜 기반 시드로 일관된 랜덤 인덱스 생성 */
function getDailyIndex(max: number): number {
  const today = new Date();
  const seed =
    today.getFullYear() * 10000 +
    (today.getMonth() + 1) * 100 +
    today.getDate();
  return seed % max;
}

/** 랜덤 인덱스 생성 */
function getRandomIndex(max: number): number {
  return Math.floor(Math.random() * max);
}

/** 커스텀 명언 파싱 (파이프 구분) */
function parseCustomQuotes(custom: string): Quote[] {
  return custom.split("|").map((text) => ({
    text: text.trim(),
    author: "",
    category: "custom",
  }));
}

/** Quote 위젯 메인 컴포넌트 */
export default function QuoteWidget() {
  const { searchParams, config } = useWidgetParams();

  // 파라미터 파싱
  const params = useMemo<QuoteParams>(() => {
    return {
      category: getStringParam(searchParams, "category", "all") as QuoteParams["category"],
      lang: getStringParam(searchParams, "lang", "ko") as QuoteParams["lang"],
      refresh: getStringParam(searchParams, "refresh", "page") as QuoteParams["refresh"],
      custom: searchParams.get("custom"),
    };
  }, [searchParams]);

  // 명언 목록 필터링
  const quotes = useMemo<Quote[]>(() => {
    if (params.custom) {
      return parseCustomQuotes(decodeURIComponent(params.custom));
    }

    const langQuotes = quotesData[params.lang] as Quote[];
    if (params.category === "all") return langQuotes;
    return langQuotes.filter((q) => q.category === params.category);
  }, [params.custom, params.lang, params.category]);

  // 현재 표시할 명언 인덱스
  const [currentIndex, setCurrentIndex] = useState(() => {
    if (quotes.length === 0) return 0;
    if (params.refresh === "daily") return getDailyIndex(quotes.length);
    return getRandomIndex(quotes.length);
  });

  // 클릭 시 새로고침
  const handleRefresh = useCallback(() => {
    if (quotes.length <= 1) return;
    let newIndex: number;
    do {
      newIndex = getRandomIndex(quotes.length);
    } while (newIndex === currentIndex);
    setCurrentIndex(newIndex);
  }, [quotes.length, currentIndex]);

  // 타이핑 애니메이션 상태
  const [displayedText, setDisplayedText] = useState("");
  const currentQuote = quotes[currentIndex] ?? null;

  useEffect(() => {
    if (!currentQuote) return;

    setDisplayedText("");
    let i = 0;
    const text = currentQuote.text;
    const timer = setInterval(() => {
      i++;
      setDisplayedText(text.slice(0, i));
      if (i >= text.length) clearInterval(timer);
    }, 30);

    return () => clearInterval(timer);
  }, [currentQuote]);

  if (quotes.length === 0 || !currentQuote) {
    return (
      <WidgetWrapper config={config}>
        <p className="text-sm opacity-50">표시할 명언이 없습니다.</p>
      </WidgetWrapper>
    );
  }

  return (
    <WidgetWrapper config={config}>
      <div className="flex flex-col items-center gap-4 w-full max-w-md px-4">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={currentIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <p className="text-lg font-medium leading-relaxed">
              &ldquo;{displayedText}&rdquo;
            </p>
            {currentQuote.author && (
              <footer className="mt-3 text-sm opacity-60">
                — {currentQuote.author}
              </footer>
            )}
          </motion.blockquote>
        </AnimatePresence>

        {params.refresh === "click" && (
          <button
            onClick={handleRefresh}
            className="mt-2 p-2 rounded-full opacity-40 hover:opacity-100 transition-opacity cursor-pointer"
            aria-label="다른 명언 보기"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>
    </WidgetWrapper>
  );
}
