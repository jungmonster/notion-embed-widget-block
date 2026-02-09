import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Landing from "./components/Landing";

// 위젯 컴포넌트 lazy 로딩
const DDay = lazy(() => import("./components/widgets/DDay"));
const Quote = lazy(() => import("./components/widgets/Quote"));
const Clock = lazy(() => import("./components/widgets/Clock"));
const Pomodoro = lazy(() => import("./components/widgets/Pomodoro"));
const Counter = lazy(() => import("./components/widgets/Counter"));
const Progress = lazy(() => import("./components/widgets/Progress"));
const HabitTracker = lazy(() => import("./components/widgets/HabitTracker"));
const MiniCalendar = lazy(() => import("./components/widgets/MiniCalendar"));
const Stopwatch = lazy(() => import("./components/widgets/Stopwatch"));
const TextBanner = lazy(() => import("./components/widgets/TextBanner"));
const YearProgress = lazy(() => import("./components/widgets/YearProgress"));
const Dice = lazy(() => import("./components/widgets/Dice"));

/** 로딩 스피너 */
function Loading() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
    </div>
  );
}

const BASE = "/notion-embed-widget-block";

export default function App() {
  return (
    <BrowserRouter basename={BASE}>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dday" element={<DDay />} />
          <Route path="/quote" element={<Quote />} />
          <Route path="/clock" element={<Clock />} />
          <Route path="/pomodoro" element={<Pomodoro />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/habits" element={<HabitTracker />} />
          <Route path="/calendar" element={<MiniCalendar />} />
          <Route path="/stopwatch" element={<Stopwatch />} />
          <Route path="/banner" element={<TextBanner />} />
          <Route path="/year-progress" element={<YearProgress />} />
          <Route path="/dice" element={<Dice />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
