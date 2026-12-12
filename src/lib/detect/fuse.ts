import type { Reliability, Signal } from "./types";

const SPAN = 40;

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function fuse(
  signals: Signal[],
  sufficiency: number,
  strongProvenance: boolean,
): { score: number; confidence: Reliability; headline: string; detail: string } {
  let numerator = 0;
  let denominator = 0;
  for (const item of signals) {
    const signed = item.lean === "ai" ? item.strength : item.lean === "human" ? -item.strength : 0;
    numerator += signed * item.weight;
    denominator += item.weight;
  }
  const raw = denominator === 0 ? 0 : numerator / denominator;
  const shifted = 50 + raw * SPAN;
  const shrink = strongProvenance ? 1 : clamp(sufficiency, 0.2, 1);
  let score = Math.round(50 + (shifted - 50) * shrink);
  score = clamp(score, strongProvenance ? 8 : 16, strongProvenance ? 93 : 84);

  let confidence: Reliability;
  if (strongProvenance) confidence = "높음";
  else if (sufficiency < 0.45 || denominator < 1) confidence = "낮음";
  else confidence = "보통";

  if (strongProvenance && score >= 70) {
    return {
      score,
      confidence,
      headline: "파일에 AI 생성 도구 기록이 있습니다.",
      detail: "이 기록은 강한 단서입니다. 파일 내용 전체가 AI라는 뜻은 아닙니다.",
    };
  }
  if (confidence === "낮음") {
    return {
      score,
      confidence,
      headline: "단서가 적습니다. 숫자보다 신뢰도를 먼저 보세요.",
      detail: "글이 짧거나 이미지에 기록이 없으면 점수는 50 근처에 있습니다. 50은 AI가 썼다는 뜻도, 사람이 썼다는 뜻도 아닙니다.",
    };
  }
  if (score >= 68) {
    return {
      score,
      confidence,
      headline: "AI가 자주 쓰는 문장 패턴이 더 많습니다.",
      detail: "사람이 고친 글이거나, 처음부터 격식을 갖춘 글일 수 있습니다. 색이 있는 문장만 해당합니다.",
    };
  }
  if (score <= 42) {
    return {
      score,
      confidence,
      headline: "사람이 쓴 글에 더 가깝습니다.",
      detail: "문장 길이가 일정하지 않고, AI 글에 흔한 연결 표현이 적습니다. 확정은 아닙니다.",
    };
  }
  return {
    score,
    confidence,
    headline: "AI인지 사람이 썼는지 확실하지 않습니다.",
    detail: "아래 단서를 하나씩 보세요. 퍼센트 하나만으로 결론을 내리지 않는 것이 맞습니다.",
  };
}
