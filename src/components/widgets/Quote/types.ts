/** Quote 위젯 파라미터 타입 */
export interface QuoteParams {
  category: "all" | "motivation" | "life" | "tech" | "philosophy";
  lang: "ko" | "en";
  refresh: "page" | "daily" | "click";
  custom: string | null; // 파이프(|) 구분 커스텀 명언
}

/** 명언 데이터 구조 */
export interface Quote {
  text: string;
  author: string;
  category: string;
}
