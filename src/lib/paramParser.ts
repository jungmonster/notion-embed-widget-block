/** URL 파라미터를 파싱하는 유틸리티 함수들 */

/** 문자열 파라미터 가져오기 (기본값 지원) */
export function getStringParam(
  params: URLSearchParams,
  key: string,
  defaultValue: string
): string {
  return params.get(key) ?? defaultValue;
}

/** 숫자 파라미터 가져오기 (기본값 지원) */
export function getNumberParam(
  params: URLSearchParams,
  key: string,
  defaultValue: number
): number {
  const value = params.get(key);
  if (value === null) return defaultValue;
  const parsed = Number(value);
  return isNaN(parsed) ? defaultValue : parsed;
}

/** 불리언 파라미터 가져오기 (기본값 지원) */
export function getBooleanParam(
  params: URLSearchParams,
  key: string,
  defaultValue: boolean
): boolean {
  const value = params.get(key);
  if (value === null) return defaultValue;
  return value === "true";
}

/** 날짜 파라미터 가져오기 (YYYY-MM-DD 형식) */
export function getDateParam(
  params: URLSearchParams,
  key: string
): Date | null {
  const value = params.get(key);
  if (!value) return null;
  const date = new Date(value);
  return isNaN(date.getTime()) ? null : date;
}
