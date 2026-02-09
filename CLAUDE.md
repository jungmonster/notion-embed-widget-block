# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

Notion 페이지에 embed할 수 있는 위젯 모음 서비스. GitHub Pages로 배포되며, URL query parameter로 위젯 설정을 제어한다. 상세 기획은 `plan.md` 참고.

## 커맨드

- `npm run dev` — 로컬 개발 서버
- `npm run build` — TypeScript 체크 + Vite 빌드 (`tsc -b && vite build`)
- `npm run lint` — ESLint 실행
- `npm run preview` — 빌드 결과 미리보기
- `npm run deploy` — 빌드 후 gh-pages 배포

## 아키텍처

### 위젯 시스템

각 위젯은 `src/components/widgets/{WidgetName}/` 디렉토리에 독립적으로 존재한다:
- `index.tsx` — 위젯 컴포넌트 (default export, App.tsx에서 lazy import)
- `types.ts` — 위젯 고유 파라미터 타입

위젯 컴포넌트는 `useWidgetParams()` 훅으로 공통 설정(WidgetConfig)과 searchParams를 받고, `WidgetWrapper`로 감싸서 테마/배경/패딩을 적용한다.

### 새 위젯 추가 절차

1. `src/components/widgets/NewWidget/` 디렉토리에 `index.tsx`, `types.ts` 생성
2. `App.tsx`에 lazy import + Route 1줄 추가

### URL 파라미터 규칙

- 파라미터명: **camelCase**
- 날짜: `YYYY-MM-DD`
- 색상: hex (`#` 없이, e.g. `bg=1a1a2e`)
- boolean: `true` / `false` 문자열
- 파싱 유틸: `src/lib/paramParser.ts`

### 배포

- Vite `base`가 `/notion-embed-widget-block/`으로 설정됨
- `public/404.html` + `index.html` 스크립트로 GitHub Pages SPA 라우팅 처리
- GitHub Actions (`deploy.yml`)가 main 브랜치 push 시 자동 배포

## 코드 컨벤션

- 응답, 주석, 커밋 메시지, 문서: **한국어**
- 변수명/함수명: **영어**
- Tailwind CSS v4 사용 (`@import "tailwindcss"`, 별도 config 파일 없음)
- 애니메이션은 Framer Motion 사용
- Notion embed iframe(100vw/100vh)에 맞춰 위젯이 전체 화면을 채우도록 구현
