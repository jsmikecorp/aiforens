import { fuse } from "./fuse";
import { provenanceBundle } from "./provenance";
import { analyzeProse, preparePassage } from "./text";
import type { AnalysisInput, Report, Signal } from "./types";

const KIND_LABEL: Record<AnalysisInput["kind"], string> = {
  text: "붙여 넣은 글",
  document: "문서",
  screenshot: "화면 캡처",
  image: "이미지",
};

export function buildReport(input: AnalysisInput): Report {
  const prepared = preparePassage(input.passage);
  const prose = analyzeProse(prepared.text, prepared.message);
  const prov = provenanceBundle(input.fields);
  const signals: Signal[] = [...prov.signals, ...prose.signals, ...(input.extraSignals ?? [])].sort(
    (a, b) => b.strength * b.weight - a.strength * a.weight,
  );
  const models = [...prov.models, ...(input.strongNames ?? [])];
  const fused = fuse(signals, prose.sufficiency, prov.lock || models.length > 0);
  const warnings = [...input.warnings];
  if (prepared.note) warnings.push(prepared.note);
  if (!prov.lock && prepared.text.replace(/\s/g, "").length > 0 && prepared.text.replace(/\s/g, "").length < 80) {
    warnings.push("글이 짧아서 점수를 50 근처로 조정했습니다.");
  }
  if ((input.kind === "image" || input.kind === "screenshot") && models.length === 0 && !prov.lock) {
    warnings.push("파일에 AI 모델 이름이 없습니다. 픽셀만으로 모델 이름을 정하지 않습니다.");
  }
  if (prepared.text.replace(/\s/g, "").length < 8 && !prov.lock) {
    warnings.push("읽을 글자가 거의 없습니다.");
  }
  const chars = prepared.text.replace(/\s/g, "").length;
  return {
    subject: input.subject,
    kindLabel: KIND_LABEL[input.kind],
    score: fused.score,
    confidence: fused.confidence,
    headline: fused.headline,
    detail: fused.detail,
    models,
    modelNote: models.length
      ? "파일에 적힌 이름만 보여 줍니다. 확률로 나누지 않습니다."
      : "파일에 이름이 없습니다. 없는 이름은 목록에 넣지 않습니다.",
    signals,
    spans: prose.spans,
    metaLines: [`글자 수 ${chars.toLocaleString("ko-KR")}`, `신뢰도 ${fused.confidence === "보통" ? "중간" : fused.confidence}`],
    warnings: [...new Set(warnings)],
  };
}
