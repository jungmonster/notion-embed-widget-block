# 📦 Notion Embed Widget Service — 프로젝트 기획서

## 1. 프로젝트 개요

**프로젝트명:** Notion Embed Widget Block

**목적:** Notion 페이지에 embed할 수 있는 다양한 위젯을 제공하는 웹 서비스. GitHub Pages로 배포하며, URL 파라미터를 통해 위젯 종류와 설정을 제어한다.

**사용 예시:**

```
https://{username}.github.io/notion-embed-widget-block/dday?title=프로젝트마감&date=2026-03-01&theme=dark
https://{username}.github.io/notion-embed-widget-block/quote?category=motivation&lang=ko
```

Notion에서 `/embed` 명령어로 위 URL을 붙여넣으면 위젯이 바로 렌더링된다.

---

## 2. 기술 스택

| 영역       | 기술                                 | 선택 이유                               |
| ---------- | ------------------------------------ | --------------------------------------- |
| Framework  | **React 18+ (Vite)**                 | 빠른 빌드, HMR, 트리쉐이킹              |
| 라우팅     | **React Router v6**                  | 위젯별 경로 분리 (`/dday`, `/quote` 등) |
| 스타일링   | **Tailwind CSS**                     | 유틸리티 기반, 빠른 프로토타이핑        |
| 언어       | **TypeScript**                       | 타입 안전성, 위젯 설정 인터페이스 정의  |
| 배포       | **GitHub Pages** (`gh-pages` 패키지) | 무료, 자동 배포                         |
| CI/CD      | **GitHub Actions**                   | push 시 자동 빌드 & 배포                |
| 애니메이션 | **Framer Motion**                    | 위젯 전환 및 인터랙션                   |
| 아이콘     | **Lucide React**                     | 경량, 트리쉐이킹 지원                   |

---

## 3. 프로젝트 구조

```
notion-embed-widget-block/
├── public/
│   └── 404.html              # SPA fallback for GitHub Pages
├── src/
│   ├── main.tsx
│   ├── App.tsx                # Router 설정
│   ├── hooks/
│   │   └── useWidgetParams.ts # URL 파라미터 파싱 공통 훅
│   ├── components/
│   │   ├── common/
│   │   │   ├── WidgetWrapper.tsx   # 공통 레이아웃 (배경, 테마)
│   │   │   ├── ThemeProvider.tsx    # 다크/라이트 테마
│   │   │   └── ErrorFallback.tsx   # 잘못된 파라미터 처리
│   │   └── widgets/
│   │       ├── DDay/
│   │       │   ├── index.tsx
│   │       │   └── types.ts
│   │       ├── Quote/
│   │       │   ├── index.tsx
│   │       │   ├── types.ts
│   │       │   └── data/
│   │       │       └── quotes.json
│   │       └── [future-widget]/
│   ├── lib/
│   │   ├── paramParser.ts     # URL 파라미터 유틸리티
│   │   └── theme.ts           # 테마 설정
│   └── types/
│       └── widget.ts          # 공통 위젯 타입 정의
├── .github/
│   └── workflows/
│       └── deploy.yml         # GitHub Actions 배포
├── index.html
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 4. 핵심 설계 원칙

### 4.1 위젯 확장 패턴

새 위젯 추가 시 최소한의 작업만 필요하도록 설계한다.

**새 위젯 추가 절차:**

1. `src/components/widgets/NewWidget/` 디렉토리 생성
2. `index.tsx` (컴포넌트)와 `types.ts` (파라미터 타입) 작성
3. `App.tsx`의 Router에 경로 1줄 추가

**위젯 공통 인터페이스:**

```typescript
interface WidgetConfig {
  theme?: "light" | "dark" | "transparent";
  bg?: string; // 커스텀 배경색 (hex)
  radius?: number; // border-radius
  padding?: number; // 내부 여백
  font?: string; // 폰트 패밀리
}
```

### 4.2 Notion 호환성 고려사항

- Notion embed iframe은 **고정 크기**로 렌더링 → 위젯은 100vw/100vh로 채우되, 내부 레이아웃은 반응형
- 배경을 transparent로 설정할 수 있어야 Notion 페이지와 자연스럽게 어울림
- 외부 리소스 요청 최소화 (폰트 등은 번들에 포함하거나 시스템 폰트 사용)
- `<html>`, `<body>` 기본 마진/패딩 제거

### 4.3 URL 파라미터 설계 규칙

- 모든 설정은 **query parameter**로 전달
- 파라미터명은 **camelCase** 통일
- 날짜 형식: `YYYY-MM-DD`
- 색상: `hex` (# 없이, e.g. `bg=1a1a2e`)
- boolean: `true` / `false`

---

## 5. Phase 1 위젯 상세

### 5.1 D-Day 위젯

**경로:** `/dday`

**파라미터:**

| 파라미터       | 필수 | 기본값  | 설명                         |
| -------------- | ---- | ------- | ---------------------------- |
| `date`         | ✅   | —       | 목표 날짜 (YYYY-MM-DD)       |
| `title`        | ❌   | "D-Day" | 위젯 제목                    |
| `theme`        | ❌   | "light" | light / dark / transparent   |
| `showProgress` | ❌   | "false" | 시작일~목표일 진행률 바 표시 |
| `startDate`    | ❌   | —       | 진행률 계산용 시작일         |
| `emoji`        | ❌   | "🎯"    | 제목 옆 이모지               |

**기능:**

- 실시간 카운트다운 (일/시/분/초 또는 일수만)
- D-Day 경과 시 "D+N" 표시
- 선택적 프로그레스 바
- 부드러운 숫자 전환 애니메이션

**예시 URL:**

```
/dday?date=2026-06-01&title=여름휴가&theme=dark&emoji=🏖️
```

### 5.2 명언 (Quote) 위젯

**경로:** `/quote`

**파라미터:**

| 파라미터   | 필수 | 기본값  | 설명                                                     |
| ---------- | ---- | ------- | -------------------------------------------------------- |
| `category` | ❌   | "all"   | motivation / life / tech / philosophy                    |
| `lang`     | ❌   | "ko"    | ko / en                                                  |
| `theme`    | ❌   | "light" | light / dark / transparent                               |
| `refresh`  | ❌   | "page"  | page (새로고침마다) / daily (하루 1번) / click (클릭 시) |
| `custom`   | ❌   | —       | 커스텀 명언 리스트 (파이프 구분)                         |

**기능:**

- 내장 명언 DB (한/영 각 50개+)
- 페이지 로드 시 랜덤 선택 또는 날짜 기반 고정
- `custom` 파라미터로 사용자 명언 입력 가능: `custom=인생은짧다|배움은길다|...`
- 타이핑 애니메이션 (선택적)
- 출처/저자 표시

**예시 URL:**

```
/quote?category=tech&lang=en&theme=dark&refresh=daily
```

---

## 6. 향후 확장 위젯 아이디어 (Phase 2+)

| 위젯                     | 설명                               | 난이도 |
| ------------------------ | ---------------------------------- | ------ |
| **Pomodoro**             | 뽀모도로 타이머 (25분/5분)         | ⭐⭐   |
| **Clock**                | 아날로그/디지털 시계, 타임존 지원  | ⭐     |
| **Weather**              | 위치 기반 날씨 (외부 API)          | ⭐⭐   |
| **Counter**              | 클릭 카운터 (localStorage)         | ⭐     |
| **Progress**             | 수동 진행률 표시 바                | ⭐     |
| **Habit Tracker**        | 주간 습관 체크리스트               | ⭐⭐⭐ |
| **Mini Calendar**        | 이번 달 달력, 특정 날짜 하이라이트 | ⭐⭐   |
| **GitHub Contributions** | GitHub 잔디 표시                   | ⭐⭐   |
| **Spotify Now Playing**  | 현재 재생 곡 표시                  | ⭐⭐⭐ |
| **Visitor Counter**      | 페이지 방문 횟수                   | ⭐⭐   |

---

## 7. 개발 로드맵

### Phase 1 — MVP (1~2일)

- [ ] Vite + React + TypeScript + Tailwind 프로젝트 초기 설정
- [ ] 공통 WidgetWrapper, ThemeProvider, useWidgetParams 훅 구현
- [ ] D-Day 위젯 구현
- [ ] Quote 위젯 구현 (내장 명언 데이터 포함)
- [ ] GitHub Pages 배포 파이프라인 설정 (GitHub Actions)
- [ ] 404.html SPA fallback 처리

### Phase 2 — 안정화 (1일)

- [ ] 잘못된 파라미터 입력 시 에러 화면 / 기본값 폴백
- [ ] 위젯별 메타 태그 (OG image 등)
- [ ] 랜딩 페이지: 위젯 목록 & 실시간 미리보기 & URL 생성기
- [ ] README 문서화

### Phase 3 — 확장

- [ ] 위젯 추가 (위 아이디어 목록에서 선택)
- [ ] 커스텀 테마/폰트 지원 확대
- [ ] 위젯 설정 GUI (URL 생성기 고도화)

---

## 8. GitHub Pages 배포 설정

**vite.config.ts 핵심 설정:**

```typescript
export default defineConfig({
  base: "/notion-embed-widget-block/", // GitHub repo 이름
  plugins: [react()],
});
```

**GitHub Actions (`deploy.yml`) 요약:**

```yaml
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

**SPA 라우팅 처리:**
GitHub Pages는 SPA 라우팅을 지원하지 않으므로, `public/404.html`에 리다이렉트 스크립트를 추가하여 모든 경로를 `index.html`로 포워딩한다.

---

## 9. Claude Code 작업 가이드

Claude Code로 개발 시 아래 순서로 진행하면 효율적이다.

```
1. "프로젝트 초기 설정해줘 (Vite + React + TS + Tailwind + React Router)"
2. "공통 WidgetWrapper와 useWidgetParams 훅 만들어줘"
3. "D-Day 위젯 만들어줘"
4. "Quote 위젯 만들어줘 (한국어 명언 50개 포함)"
5. "GitHub Actions 배포 설정해줘"
6. "랜딩 페이지 만들어줘"
```

각 단계에서 이 기획서를 컨텍스트로 제공하면 일관된 설계를 유지할 수 있다.
