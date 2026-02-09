import { useState, useMemo } from "react";
import { Copy, Check, ExternalLink, Calendar, Quote, Github, Clock, Timer, Hash, BarChart3, ListChecks, CalendarDays, CirclePlay, Type, TrendingUp, Dices } from "lucide-react";

const BASE_URL =
  typeof window !== "undefined"
    ? `${window.location.origin}/notion-embed-widget-block`
    : "https://jungmonster.github.io/notion-embed-widget-block";

/** 위젯 설정 정의 */
interface WidgetField {
  key: string;
  label: string;
  type: "text" | "date" | "select" | "boolean";
  required?: boolean;
  defaultValue: string;
  options?: { value: string; label: string }[];
  placeholder?: string;
}

interface WidgetDefinition {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  path: string;
  fields: WidgetField[];
}

const WIDGETS: WidgetDefinition[] = [
  {
    id: "dday",
    name: "D-Day Countdown",
    description:
      "Real-time countdown timer with animated numbers. Supports progress bar and custom emoji.",
    icon: <Calendar className="w-6 h-6" />,
    path: "/dday",
    fields: [
      {
        key: "date",
        label: "Target Date",
        type: "date",
        required: true,
        defaultValue: "",
        placeholder: "YYYY-MM-DD",
      },
      {
        key: "title",
        label: "Title",
        type: "text",
        defaultValue: "D-Day",
        placeholder: "Widget title",
      },
      {
        key: "emoji",
        label: "Emoji",
        type: "text",
        defaultValue: "🎯",
        placeholder: "e.g. 🎯 🏖️ 🎉",
      },
      {
        key: "theme",
        label: "Theme",
        type: "select",
        defaultValue: "light",
        options: [
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
          { value: "transparent", label: "Transparent" },
        ],
      },
      {
        key: "showProgress",
        label: "Show Progress Bar",
        type: "boolean",
        defaultValue: "false",
      },
      {
        key: "startDate",
        label: "Start Date (for progress)",
        type: "date",
        defaultValue: "",
        placeholder: "YYYY-MM-DD",
      },
    ],
  },
  {
    id: "quote",
    name: "Daily Quote",
    description:
      "Inspirational quotes with typing animation. Supports Korean & English, multiple categories.",
    icon: <Quote className="w-6 h-6" />,
    path: "/quote",
    fields: [
      {
        key: "lang",
        label: "Language",
        type: "select",
        defaultValue: "en",
        options: [
          { value: "en", label: "English" },
          { value: "ko", label: "Korean" },
        ],
      },
      {
        key: "category",
        label: "Category",
        type: "select",
        defaultValue: "all",
        options: [
          { value: "all", label: "All" },
          { value: "motivation", label: "Motivation" },
          { value: "life", label: "Life" },
          { value: "tech", label: "Tech" },
          { value: "philosophy", label: "Philosophy" },
        ],
      },
      {
        key: "refresh",
        label: "Refresh Mode",
        type: "select",
        defaultValue: "page",
        options: [
          { value: "page", label: "Every page load" },
          { value: "daily", label: "Once per day" },
          { value: "click", label: "On click" },
        ],
      },
      {
        key: "theme",
        label: "Theme",
        type: "select",
        defaultValue: "light",
        options: [
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
          { value: "transparent", label: "Transparent" },
        ],
      },
    ],
  },
  {
    id: "clock",
    name: "Clock",
    description:
      "Digital or analog clock with timezone support. Perfect for displaying time across different regions.",
    icon: <Clock className="w-6 h-6" />,
    path: "/clock",
    fields: [
      {
        key: "mode",
        label: "Mode",
        type: "select",
        defaultValue: "digital",
        options: [
          { value: "digital", label: "Digital" },
          { value: "analog", label: "Analog" },
        ],
      },
      {
        key: "showSeconds",
        label: "Show Seconds",
        type: "boolean",
        defaultValue: "true",
      },
      {
        key: "showDate",
        label: "Show Date",
        type: "boolean",
        defaultValue: "false",
      },
      {
        key: "hour12",
        label: "12-Hour Format",
        type: "boolean",
        defaultValue: "false",
      },
      {
        key: "timezone",
        label: "Timezone",
        type: "select",
        defaultValue: "",
        options: [
          { value: "", label: "Local" },
          { value: "Asia/Seoul", label: "Seoul (KST)" },
          { value: "America/New_York", label: "New York (EST)" },
          { value: "America/Los_Angeles", label: "Los Angeles (PST)" },
          { value: "Europe/London", label: "London (GMT)" },
          { value: "Europe/Paris", label: "Paris (CET)" },
          { value: "Asia/Tokyo", label: "Tokyo (JST)" },
        ],
      },
      {
        key: "theme",
        label: "Theme",
        type: "select",
        defaultValue: "light",
        options: [
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
          { value: "transparent", label: "Transparent" },
        ],
      },
    ],
  },
  {
    id: "pomodoro",
    name: "Pomodoro Timer",
    description:
      "Focus timer with work/break cycles. Customizable durations and visual progress ring.",
    icon: <Timer className="w-6 h-6" />,
    path: "/pomodoro",
    fields: [
      {
        key: "work",
        label: "Work Duration (min)",
        type: "text",
        defaultValue: "25",
        placeholder: "25",
      },
      {
        key: "break",
        label: "Break Duration (min)",
        type: "text",
        defaultValue: "5",
        placeholder: "5",
      },
      {
        key: "longBreak",
        label: "Long Break (min)",
        type: "text",
        defaultValue: "15",
        placeholder: "15",
      },
      {
        key: "rounds",
        label: "Rounds before Long Break",
        type: "text",
        defaultValue: "4",
        placeholder: "4",
      },
      {
        key: "theme",
        label: "Theme",
        type: "select",
        defaultValue: "light",
        options: [
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
          { value: "transparent", label: "Transparent" },
        ],
      },
    ],
  },
  {
    id: "counter",
    name: "Click Counter",
    description:
      "Simple counter with increment/decrement buttons. Persists count in localStorage across sessions.",
    icon: <Hash className="w-6 h-6" />,
    path: "/counter",
    fields: [
      {
        key: "title",
        label: "Title",
        type: "text",
        defaultValue: "Counter",
        placeholder: "Widget title",
      },
      {
        key: "initial",
        label: "Initial Value",
        type: "text",
        defaultValue: "0",
        placeholder: "0",
      },
      {
        key: "step",
        label: "Step",
        type: "text",
        defaultValue: "1",
        placeholder: "1",
      },
      {
        key: "id",
        label: "Counter ID",
        type: "text",
        defaultValue: "default",
        placeholder: "Unique ID for persistence",
      },
      {
        key: "theme",
        label: "Theme",
        type: "select",
        defaultValue: "light",
        options: [
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
          { value: "transparent", label: "Transparent" },
        ],
      },
    ],
  },
  {
    id: "progress",
    name: "Progress Bar",
    description:
      "Visual progress indicator with customizable color and size. Great for tracking goals.",
    icon: <BarChart3 className="w-6 h-6" />,
    path: "/progress",
    fields: [
      {
        key: "value",
        label: "Progress (%)",
        type: "text",
        required: true,
        defaultValue: "",
        placeholder: "0-100",
      },
      {
        key: "label",
        label: "Label",
        type: "text",
        defaultValue: "Progress",
        placeholder: "Label text",
      },
      {
        key: "color",
        label: "Bar Color (hex)",
        type: "text",
        defaultValue: "3b82f6",
        placeholder: "e.g. 3b82f6",
      },
      {
        key: "size",
        label: "Bar Size",
        type: "select",
        defaultValue: "md",
        options: [
          { value: "sm", label: "Small" },
          { value: "md", label: "Medium" },
          { value: "lg", label: "Large" },
        ],
      },
      {
        key: "showPercent",
        label: "Show Percentage",
        type: "boolean",
        defaultValue: "true",
      },
      {
        key: "theme",
        label: "Theme",
        type: "select",
        defaultValue: "light",
        options: [
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
          { value: "transparent", label: "Transparent" },
        ],
      },
    ],
  },
  {
    id: "habits",
    name: "Habit Tracker",
    description:
      "Weekly habit checklist with persistence. Track your daily routines at a glance.",
    icon: <ListChecks className="w-6 h-6" />,
    path: "/habits",
    fields: [
      {
        key: "habits",
        label: "Habits (pipe-separated)",
        type: "text",
        required: true,
        defaultValue: "",
        placeholder: "Exercise|Reading|Meditation",
      },
      {
        key: "id",
        label: "Tracker ID",
        type: "text",
        defaultValue: "default",
        placeholder: "Unique ID for persistence",
      },
      {
        key: "theme",
        label: "Theme",
        type: "select",
        defaultValue: "light",
        options: [
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
          { value: "transparent", label: "Transparent" },
        ],
      },
    ],
  },
  {
    id: "calendar",
    name: "Mini Calendar",
    description:
      "Current month calendar with highlighted dates. Perfect for marking milestones or deadlines.",
    icon: <CalendarDays className="w-6 h-6" />,
    path: "/calendar",
    fields: [
      {
        key: "highlights",
        label: "Highlight Days (comma-separated)",
        type: "text",
        defaultValue: "",
        placeholder: "1,15,25",
      },
      {
        key: "color",
        label: "Highlight Color (hex)",
        type: "text",
        defaultValue: "3b82f6",
        placeholder: "e.g. 3b82f6",
      },
      {
        key: "startMonday",
        label: "Start on Monday",
        type: "boolean",
        defaultValue: "true",
      },
      {
        key: "theme",
        label: "Theme",
        type: "select",
        defaultValue: "light",
        options: [
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
          { value: "transparent", label: "Transparent" },
        ],
      },
    ],
  },
  {
    id: "stopwatch",
    name: "Stopwatch",
    description:
      "Precise stopwatch with lap time support. Great for tracking study or work sessions.",
    icon: <CirclePlay className="w-6 h-6" />,
    path: "/stopwatch",
    fields: [
      {
        key: "showLaps",
        label: "Show Lap Times",
        type: "boolean",
        defaultValue: "true",
      },
      {
        key: "theme",
        label: "Theme",
        type: "select",
        defaultValue: "light",
        options: [
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
          { value: "transparent", label: "Transparent" },
        ],
      },
    ],
  },
  {
    id: "banner",
    name: "Text Banner",
    description:
      "Stylish text display with gradient presets. Use as page headers or section dividers.",
    icon: <Type className="w-6 h-6" />,
    path: "/banner",
    fields: [
      {
        key: "text",
        label: "Text",
        type: "text",
        required: true,
        defaultValue: "",
        placeholder: "Hello World",
      },
      {
        key: "size",
        label: "Size",
        type: "select",
        defaultValue: "lg",
        options: [
          { value: "sm", label: "Small" },
          { value: "md", label: "Medium" },
          { value: "lg", label: "Large" },
          { value: "xl", label: "Extra Large" },
        ],
      },
      {
        key: "weight",
        label: "Weight",
        type: "select",
        defaultValue: "bold",
        options: [
          { value: "normal", label: "Normal" },
          { value: "bold", label: "Bold" },
          { value: "extrabold", label: "Extra Bold" },
        ],
      },
      {
        key: "gradient",
        label: "Gradient Preset",
        type: "select",
        defaultValue: "",
        options: [
          { value: "", label: "None (use theme color)" },
          { value: "sunset", label: "Sunset" },
          { value: "ocean", label: "Ocean" },
          { value: "forest", label: "Forest" },
          { value: "purple", label: "Purple" },
          { value: "fire", label: "Fire" },
          { value: "rainbow", label: "Rainbow" },
          { value: "mint", label: "Mint" },
          { value: "rose", label: "Rose" },
        ],
      },
      {
        key: "theme",
        label: "Theme",
        type: "select",
        defaultValue: "light",
        options: [
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
          { value: "transparent", label: "Transparent" },
        ],
      },
    ],
  },
  {
    id: "year-progress",
    name: "Year Progress",
    description:
      "Auto-calculated progress for year, month, week, and day. Visualize time passing.",
    icon: <TrendingUp className="w-6 h-6" />,
    path: "/year-progress",
    fields: [
      {
        key: "show",
        label: "Show Items (comma-separated)",
        type: "text",
        defaultValue: "year,month,week,day",
        placeholder: "year,month,week,day",
      },
      {
        key: "color",
        label: "Bar Color (hex)",
        type: "text",
        defaultValue: "3b82f6",
        placeholder: "e.g. 3b82f6",
      },
      {
        key: "theme",
        label: "Theme",
        type: "select",
        defaultValue: "light",
        options: [
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
          { value: "transparent", label: "Transparent" },
        ],
      },
    ],
  },
  {
    id: "dice",
    name: "Dice / Random",
    description:
      "Roll dice, generate random numbers, or flip a coin. Fun for decision-making.",
    icon: <Dices className="w-6 h-6" />,
    path: "/dice",
    fields: [
      {
        key: "mode",
        label: "Mode",
        type: "select",
        defaultValue: "dice",
        options: [
          { value: "dice", label: "Dice" },
          { value: "number", label: "Random Number" },
          { value: "coin", label: "Coin Flip" },
        ],
      },
      {
        key: "sides",
        label: "Sides / Max Number",
        type: "text",
        defaultValue: "6",
        placeholder: "6",
      },
      {
        key: "count",
        label: "Number of Dice",
        type: "text",
        defaultValue: "1",
        placeholder: "1-6",
      },
      {
        key: "theme",
        label: "Theme",
        type: "select",
        defaultValue: "light",
        options: [
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
          { value: "transparent", label: "Transparent" },
        ],
      },
    ],
  },
];

/** 복사 버튼 */
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
      title="Copy to clipboard"
    >
      {copied ? (
        <Check className="w-4 h-4 text-green-500" />
      ) : (
        <Copy className="w-4 h-4 text-gray-400" />
      )}
    </button>
  );
}

/** 위젯 설정 카드 */
function WidgetCard({ widget }: { widget: WidgetDefinition }) {
  const [values, setValues] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const field of widget.fields) {
      initial[field.key] = field.defaultValue;
    }
    return initial;
  });

  // URL 생성
  const generatedUrl = useMemo(() => {
    const params = new URLSearchParams();
    for (const field of widget.fields) {
      const val = values[field.key];
      if (val && val !== field.defaultValue) {
        params.set(field.key, val);
      } else if (field.required && val) {
        params.set(field.key, val);
      }
    }
    const qs = params.toString();
    return `${BASE_URL}${widget.path}${qs ? `?${qs}` : ""}`;
  }, [values, widget]);

  // 미리보기 URL (기본값도 포함)
  const previewUrl = useMemo(() => {
    const params = new URLSearchParams();
    for (const field of widget.fields) {
      const val = values[field.key];
      if (val) {
        params.set(field.key, val);
      }
    }
    const qs = params.toString();
    return `${BASE_URL}${widget.path}${qs ? `?${qs}` : ""}`;
  }, [values, widget]);

  const hasRequiredFields = widget.fields
    .filter((f) => f.required)
    .every((f) => values[f.key]);

  const updateValue = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      {/* 헤더 */}
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
            {widget.icon}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {widget.name}
            </h3>
            <p className="text-sm text-gray-500">{widget.description}</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100">
        {/* 설정 패널 */}
        <div className="p-6 space-y-4">
          <h4 className="text-sm font-medium text-gray-700 uppercase tracking-wide">
            Configuration
          </h4>
          {widget.fields.map((field) => (
            <div key={field.key}>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                {field.label}
                {field.required && (
                  <span className="text-red-400 ml-1">*</span>
                )}
              </label>
              {field.type === "select" ? (
                <select
                  value={values[field.key]}
                  onChange={(e) => updateValue(field.key, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {field.options?.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : field.type === "boolean" ? (
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={values[field.key] === "true"}
                    onChange={(e) =>
                      updateValue(field.key, e.target.checked ? "true" : "false")
                    }
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-600">Enable</span>
                </label>
              ) : (
                <input
                  type={field.type === "date" ? "date" : "text"}
                  value={values[field.key]}
                  onChange={(e) => updateValue(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              )}
            </div>
          ))}
        </div>

        {/* 미리보기 패널 */}
        <div className="p-6 space-y-4">
          <h4 className="text-sm font-medium text-gray-700 uppercase tracking-wide">
            Preview
          </h4>
          <div className="rounded-xl border border-gray-200 overflow-hidden bg-gray-50 h-52">
            {hasRequiredFields ? (
              <iframe
                key={previewUrl}
                src={previewUrl}
                className="w-full h-full border-0"
                title={`${widget.name} preview`}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-sm text-gray-400">
                Fill in required fields to see preview
              </div>
            )}
          </div>

          {/* 생성된 URL */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">
              Embed URL
            </h4>
            <div className="flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
              <code className="text-xs text-gray-600 flex-1 overflow-x-auto whitespace-nowrap">
                {hasRequiredFields ? generatedUrl : "Configure required fields first..."}
              </code>
              {hasRequiredFields && <CopyButton text={generatedUrl} />}
            </div>
            {hasRequiredFields && (
              <a
                href={generatedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-500 hover:text-blue-600 mt-2"
              >
                Open in new tab <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** 랜딩 페이지 */
export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-50 overflow-y-auto">
      {/* 히어로 */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Notion Embed Widget Block
          </h1>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Beautiful, customizable widgets for your Notion pages. Simply paste
            the embed URL and it just works.
          </p>
          <div className="mt-6 flex items-center justify-center gap-4 text-sm">
            <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full font-medium">
              Free & Open Source
            </span>
            <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full font-medium">
              No Sign-up Required
            </span>
          </div>
        </div>
      </header>

      {/* 사용법 */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">
          How to Use
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              step: "1",
              title: "Configure",
              desc: "Choose a widget below and customize the options to your liking.",
            },
            {
              step: "2",
              title: "Copy URL",
              desc: "Copy the generated embed URL with the copy button.",
            },
            {
              step: "3",
              title: "Paste in Notion",
              desc: 'Type /embed in Notion, paste the URL, and press Enter.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-xl border border-gray-200 p-5 text-center"
            >
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-3">
                {item.step}
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 위젯 목록 */}
      <section className="max-w-5xl mx-auto px-6 pb-16 space-y-8">
        <h2 className="text-xl font-semibold text-gray-900 text-center">
          Available Widgets
        </h2>
        {WIDGETS.map((widget) => (
          <WidgetCard key={widget.id} widget={widget} />
        ))}
      </section>

      {/* 푸터 */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <span>Notion Embed Widget Block</span>
          <a
            href="https://github.com/jungmonster/notion-embed-widget-block"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-gray-600 transition-colors"
          >
            <Github className="w-4 h-4" /> GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
