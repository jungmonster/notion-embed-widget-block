export interface TextBannerParams {
  text: string;
  size: "sm" | "md" | "lg" | "xl";
  weight: "normal" | "bold" | "extrabold";
  gradient: string; // 그라데이션 (예: "from-purple-500,to-pink-500")
  align: "left" | "center" | "right";
}
