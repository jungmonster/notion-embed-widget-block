import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

// 위젯 컴포넌트 lazy 로딩
const DDay = lazy(() => import("./components/widgets/DDay"));
const Quote = lazy(() => import("./components/widgets/Quote"));

/** 로딩 스피너 */
function Loading() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
    </div>
  );
}

/** 홈 페이지 (위젯 목록) */
function Home() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6 bg-white text-gray-900 p-8">
      <h1 className="text-2xl font-bold">Notion Embed Widget Block</h1>
      <p className="text-gray-500 text-center">
        Notion에 embed할 수 있는 위젯 모음
      </p>
      <div className="flex flex-col gap-3 text-sm">
        <a
          href="dday?date=2026-12-31&title=올해%20남은%20날&theme=light"
          className="text-blue-500 hover:underline"
        >
          /dday — D-Day 카운트다운
        </a>
        <a
          href="quote?lang=ko&refresh=click&theme=light"
          className="text-blue-500 hover:underline"
        >
          /quote — 오늘의 명언
        </a>
      </div>
    </div>
  );
}

const BASE = "/notion-embed-widget-block";

export default function App() {
  return (
    <BrowserRouter basename={BASE}>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dday" element={<DDay />} />
          <Route path="/quote" element={<Quote />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
