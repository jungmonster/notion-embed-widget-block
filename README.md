# Notion Embed Widget Block

Beautiful, customizable widgets for your Notion pages. Simply paste an embed URL and it just works.

**[Live Demo & URL Generator](https://jungmonster.github.io/notion-embed-widget-block/)**

## Widgets

### D-Day Countdown

Real-time countdown timer with animated number transitions.

```
https://jungmonster.github.io/notion-embed-widget-block/dday?date=2026-12-31&title=New%20Year&theme=dark
```

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `date` | Yes | — | Target date (`YYYY-MM-DD`) |
| `title` | No | `D-Day` | Widget title |
| `theme` | No | `light` | `light` / `dark` / `transparent` |
| `showProgress` | No | `false` | Show progress bar |
| `startDate` | No | — | Start date for progress calculation |
| `emoji` | No | `🎯` | Emoji next to the title |

### Daily Quote

Inspirational quotes with typing animation. Supports Korean & English.

```
https://jungmonster.github.io/notion-embed-widget-block/quote?lang=en&category=tech&refresh=daily
```

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `lang` | No | `ko` | `ko` / `en` |
| `category` | No | `all` | `motivation` / `life` / `tech` / `philosophy` / `all` |
| `theme` | No | `light` | `light` / `dark` / `transparent` |
| `refresh` | No | `page` | `page` (every load) / `daily` (once per day) / `click` (on click) |
| `custom` | No | — | Custom quotes separated by pipe (`\|`) |

### Clock

Digital or analog clock with timezone support.

```
https://jungmonster.github.io/notion-embed-widget-block/clock?mode=analog&showDate=true&timezone=Asia/Seoul
```

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `mode` | No | `digital` | `digital` / `analog` |
| `showSeconds` | No | `true` | Show seconds |
| `showDate` | No | `false` | Show date below clock |
| `hour12` | No | `false` | 12-hour format |
| `timezone` | No | local | IANA timezone (e.g. `Asia/Seoul`) |

### Pomodoro Timer

Focus timer with work/break cycles and visual progress ring.

```
https://jungmonster.github.io/notion-embed-widget-block/pomodoro?work=25&break=5&theme=dark
```

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `work` | No | `25` | Work duration in minutes |
| `break` | No | `5` | Short break in minutes |
| `longBreak` | No | `15` | Long break in minutes |
| `rounds` | No | `4` | Rounds before long break |
| `autoStart` | No | `false` | Auto-start on load |

### Click Counter

Simple counter with persistence via localStorage.

```
https://jungmonster.github.io/notion-embed-widget-block/counter?title=Reading%20Days&step=1
```

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `title` | No | `Counter` | Widget title |
| `initial` | No | `0` | Initial value |
| `step` | No | `1` | Increment/decrement step |
| `persist` | No | `true` | Save to localStorage |
| `id` | No | `default` | Unique ID for persistence |

### Progress Bar

Visual progress indicator with customizable color and size.

```
https://jungmonster.github.io/notion-embed-widget-block/progress?value=75&label=Project&color=22c55e
```

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `value` | Yes | — | Progress percentage (0-100) |
| `label` | No | `Progress` | Label text |
| `color` | No | `3b82f6` | Bar color (hex without `#`) |
| `size` | No | `md` | Bar height: `sm` / `md` / `lg` |
| `showPercent` | No | `true` | Show percentage number |

### Habit Tracker

Weekly habit checklist with localStorage persistence.

```
https://jungmonster.github.io/notion-embed-widget-block/habits?habits=Exercise|Reading|Meditation
```

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `habits` | Yes | — | Habits separated by pipe (`\|`) |
| `id` | No | `default` | Unique ID for persistence |

### Mini Calendar

Current month calendar with highlighted dates.

```
https://jungmonster.github.io/notion-embed-widget-block/calendar?highlights=1,15,25&color=22c55e
```

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `highlights` | No | — | Comma-separated days to highlight (e.g. `1,15,25`) |
| `color` | No | `3b82f6` | Highlight color (hex without `#`) |
| `startMonday` | No | `true` | Start week on Monday |

### Stopwatch

Precise stopwatch with lap time support.

```
https://jungmonster.github.io/notion-embed-widget-block/stopwatch?showLaps=true
```

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `showLaps` | No | `true` | Show lap time list |

### Text Banner

Stylish text display with gradient presets.

```
https://jungmonster.github.io/notion-embed-widget-block/banner?text=Hello%20World&gradient=sunset&size=xl
```

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `text` | Yes | — | Display text |
| `size` | No | `lg` | `sm` / `md` / `lg` / `xl` |
| `weight` | No | `bold` | `normal` / `bold` / `extrabold` |
| `gradient` | No | — | Preset: `sunset` `ocean` `forest` `purple` `fire` `rainbow` `mint` `rose` |
| `align` | No | `center` | `left` / `center` / `right` |

### Year Progress

Auto-calculated progress bars for year, month, week, and day.

```
https://jungmonster.github.io/notion-embed-widget-block/year-progress?show=year,month&color=22c55e
```

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `show` | No | `year,month,week,day` | Comma-separated items to display |
| `color` | No | `3b82f6` | Bar color (hex without `#`) |

### Dice / Random

Roll dice, generate random numbers, or flip a coin.

```
https://jungmonster.github.io/notion-embed-widget-block/dice?mode=dice&count=2
```

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `mode` | No | `dice` | `dice` / `number` / `coin` |
| `sides` | No | `6` | Number of sides (or max for number mode) |
| `count` | No | `1` | Number of dice (max 6) |

## How to Use in Notion

1. Visit the [URL Generator](https://jungmonster.github.io/notion-embed-widget-block/) and configure your widget
2. Copy the generated URL
3. In Notion, type `/embed` and paste the URL

## Common Parameters

All widgets support these shared parameters:

| Parameter | Description |
|-----------|-------------|
| `theme` | `light` / `dark` / `transparent` |
| `bg` | Custom background color (hex without `#`, e.g. `bg=1a1a2e`) |
| `radius` | Border radius in px |
| `padding` | Inner padding in px |
| `font` | Font family |

## Development

```bash
npm install
npm run dev       # Start dev server
npm run build     # Type check + build
npm run lint      # Run ESLint
npm run preview   # Preview production build
```

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- React Router v7
- Framer Motion
- GitHub Pages + GitHub Actions

## License

MIT
