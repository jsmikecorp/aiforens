import { fieldIsHard, GENERATORS } from "./lexicon";
import type { Field, ModelHit, Signal } from "./types";

function signal(
  id: string,
  title: string,
  detail: string,
  lean: Signal["lean"],
  strength: number,
  weight: number,
  reliability: Signal["reliability"],
): Signal {
  return { id, title, detail, lean, strength, weight, reliability };
}

const CAMERA =
  /canon|nikon|sony|fujifilm|fuji photo|olympus|panasonic|leica|hasselblad|\bapple\b|iphone|samsung|pixel|xiaomi|huawei|\bdji\b/i;

export function matchGenerators(fields: Field[]): ModelHit[] {
  const hits: ModelHit[] = [];
  const seen = new Set<string>();
  for (const field of fields) {
    if (field.label === "C2PA") continue;
    const hard = fieldIsHard(field.label);
    for (const rule of GENERATORS) {
      if (!hard && !rule.softOk) continue;
      if (!rule.re.test(field.value)) continue;
      if (seen.has(rule.name)) continue;
      seen.add(rule.name);
      hits.push({ name: rule.name, basis: field.label });
    }
  }
  return hits;
}

export function provenanceBundle(fields: Field[]): {
  signals: Signal[];
  models: ModelHit[];
  lock: boolean;
} {
  const models = matchGenerators(fields);
  const signals: Signal[] = [];
  const c2pa = fields.some((field) => field.label === "C2PA");
  if (models.length) {
    signals.push(
      signal(
        "generator",
        "파일에 생성 도구 이름이 있음",
        `${models.map((model) => model.name).join(", ")}. ${models.map((model) => model.basis).join(", ")} 항목에서 읽었습니다. 확률로 나누지 않습니다.`,
        "ai",
        1,
        3.4,
        "높음",
      ),
    );
  }
  if (c2pa) {
    signals.push(
      signal(
        "c2pa",
        "Content Credentials 표시",
        "파일에서 C2PA 또는 JUMBF 표시를 찾았습니다. 파일에 없는 모델 이름은 만들지 않습니다.",
        "ai",
        0.95,
        models.length ? 0.6 : 3,
        "높음",
      ),
    );
  }
  const camera = fields.find((field) => /make|model|camera/i.test(field.label) && CAMERA.test(field.value));
  if (camera && !models.length && !c2pa) {
    signals.push(
      signal(
        "camera",
        "카메라 제조사 정보",
        `${camera.label}: ${camera.value}. 카메라로 찍은 기록일 수 있습니다. 이것만으로 사람이 찍었다고 확정하지 않습니다.`,
        "human",
        0.35,
        0.7,
        "보통",
      ),
    );
  }
  return { signals, models, lock: models.length > 0 || c2pa };
}
