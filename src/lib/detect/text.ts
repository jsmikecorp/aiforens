import type { Signal, Span } from "./types";

type Phrase = { phrase: string; weight: number; rare: boolean };

const KO: Phrase[] = [
  { phrase: "결론적으로", weight: 1.7, rare: true },
  { phrase: "종합하면", weight: 1.7, rare: true },
  { phrase: "요약하자면", weight: 1.6, rare: true },
  { phrase: "요약하면", weight: 1.5, rare: true },
  { phrase: "주목할 점은", weight: 1.6, rare: true },
  { phrase: "주목할 만한", weight: 1.3, rare: true },
  { phrase: "다양한 측면에서", weight: 1.6, rare: true },
  { phrase: "중요한 점은", weight: 1.3, rare: true },
  { phrase: "중요한 것은", weight: 1.15, rare: true },
  { phrase: "기대할 수 있습니다", weight: 1.5, rare: true },
  { phrase: "도움이 될 것입니다", weight: 1.6, rare: true },
  { phrase: "고려해 볼 수 있습니다", weight: 1.5, rare: true },
  { phrase: "도움이 되었으면", weight: 1.4, rare: true },
  { phrase: "궁금한 점이", weight: 1.2, rare: true },
  { phrase: "새로운 가능성", weight: 1.2, rare: true },
  { phrase: "긍정적인 영향", weight: 1.2, rare: true },
  { phrase: "균형 있게", weight: 1.05, rare: true },
  { phrase: "뿐만 아니라", weight: 0.95, rare: true },
  { phrase: "것으로 보입니다", weight: 0.85, rare: true },
  { phrase: "다음과 같습니다", weight: 1.45, rare: true },
  { phrase: "정리하면", weight: 1.35, rare: true },
  { phrase: "살펴보겠습니다", weight: 1.2, rare: true },
  { phrase: "알아보겠습니다", weight: 1.15, rare: true },
  { phrase: "도움이 되셨으면", weight: 1.4, rare: true },
  { phrase: "다각도로", weight: 1.25, rare: true },
  { phrase: "심층적으로", weight: 1.2, rare: true },
  { phrase: "시사하는", weight: 1.15, rare: true },
  { phrase: "주목할 필요", weight: 1.3, rare: true },
  { phrase: "이를 통해", weight: 0.35, rare: false },
  { phrase: "이와 같이", weight: 0.3, rare: false },
  { phrase: "결과적으로", weight: 0.35, rare: false },
  { phrase: "첫째", weight: 0.28, rare: false },
  { phrase: "둘째", weight: 0.32, rare: false },
  { phrase: "셋째", weight: 0.36, rare: false },
  { phrase: "마지막으로", weight: 0.16, rare: false },
  { phrase: "핵심은", weight: 0.22, rare: false },
  { phrase: "효과적으로", weight: 0.12, rare: false },
  { phrase: "체계적으로", weight: 0.14, rare: false },
  { phrase: "궁극적으로", weight: 0.16, rare: false },
  { phrase: "전반적으로", weight: 0.14, rare: false },
  { phrase: "실질적으로", weight: 0.1, rare: false },
  { phrase: "또한", weight: 0.08, rare: false },
  { phrase: "따라서", weight: 0.1, rare: false },
  { phrase: "그러므로", weight: 0.1, rare: false },
  { phrase: "이러한", weight: 0.06, rare: false },
  { phrase: "다양한", weight: 0.06, rare: false },
  { phrase: "하고자 합니다", weight: 1.55, rare: true },
  { phrase: "정리해 드립니다", weight: 1.5, rare: true },
  { phrase: "안내드립니다", weight: 1.35, rare: true },
  { phrase: "아래와 같이", weight: 1.4, rare: true },
  { phrase: "공유드립니다", weight: 1.35, rare: true },
];

const EN: Phrase[] = [
  { phrase: "it's important to note", weight: 1.6, rare: true },
  { phrase: "it is important to note", weight: 1.6, rare: true },
  { phrase: "in conclusion", weight: 1.4, rare: true },
  { phrase: "to summarize", weight: 1.3, rare: true },
  { phrase: "in summary", weight: 1.2, rare: true },
  { phrase: "plays a crucial role", weight: 1.5, rare: true },
  { phrase: "delve", weight: 1.3, rare: true },
  { phrase: "tapestry", weight: 1.2, rare: true },
  { phrase: "multifaceted", weight: 1.2, rare: true },
  { phrase: "i'd be happy to", weight: 1.4, rare: true },
  { phrase: "as an ai", weight: 1.8, rare: true },
  { phrase: "furthermore", weight: 0.35, rare: false },
  { phrase: "moreover", weight: 0.35, rare: false },
  { phrase: "leveraging", weight: 0.3, rare: false },
  { phrase: "in today's", weight: 0.25, rare: false },
  { phrase: "comprehensive", weight: 0.16, rare: false },
  { phrase: "streamline", weight: 0.22, rare: false },
  { phrase: "certainly", weight: 0.08, rare: false },
];

export type Prepared = {
  text: string;
  note?: string;
  message: boolean;
};

export function preparePassage(raw: string): Prepared {
  const stripped = raw.replace(/답글달기|답글\s*\d+|좋아요\s*\d*|싫어요\s*\d*|신고하기|공유하기|번역 보기|수정됨/g, "");
  const lines = stripped.replace(/\r/g, "").split("\n");
  const nonempty = lines.map((line) => line.trim()).filter(Boolean);
  if (nonempty.length === 0) return { text: "", message: false };

  let kakao = 0;
  let colon = 0;
  const bodies: string[] = [];

  for (const line of nonempty) {
    if (/^\d{4}년\s*\d{1,2}월\s*\d{1,2}일/.test(line)) {
      kakao += 1;
      continue;
    }
    const bubble = line.match(/^\[(.+?)\]\s*\[[^\]]+\]\s*(.*)$/);
    if (bubble) {
      kakao += 1;
      if (bubble[2].trim()) bodies.push(bubble[2].trim());
      continue;
    }
    const spoken = line.match(/^([^\s:]{1,12})\s*:\s+(.+)$/);
    if (spoken && !/^https?$/.test(spoken[1])) {
      colon += 1;
      bodies.push(spoken[2].trim());
      continue;
    }
    bodies.push(line);
  }

  const useChat =
    (kakao >= 3 && kakao / nonempty.length >= 0.3) ||
    (colon >= 4 && colon / nonempty.length >= 0.55);

  const message = useChat || looksLikeMessage(useChat ? bodies : nonempty);

  if (!useChat) return { text: stripped.trim(), message };

  return {
    text: bodies.join("\n"),
    note: "대화 형식이라서 이름과 시간 줄은 빼고, 말한 내용만 확인했습니다.",
    message: true,
  };
}

function looksLikeMessage(lines: string[]): boolean {
  if (lines.length < 3) return false;
  const chars = lines.join("").replace(/\s/g, "").length;
  if (chars < 40 || chars > 1400) return false;
  return chars / lines.length <= 90;
}

export function segments(text: string): { text: string; analyzable: boolean }[] {
  const out: { text: string; analyzable: boolean }[] = [];
  const re = /(\n+|(?<=[.!?。…])\s+)/gu;
  let last = 0;
  for (const match of text.matchAll(re)) {
    const idx = match.index ?? 0;
    if (idx > last) out.push({ text: text.slice(last, idx), analyzable: true });
    out.push({ text: match[0], analyzable: false });
    last = idx + match[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last), analyzable: true });
  return out;
}

function analyzablePieces(text: string): string[] {
  return segments(text)
    .filter((part) => part.analyzable)
    .map((part) => part.text.trim())
    .filter((part) => part.length > 0);
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

type PhraseHit = { density: number; sum: number; hits: string[]; rareHits: string[]; rareSum: number };

function phraseDensity(text: string, phrases: Phrase[]): PhraseHit {
  const chars = Math.max(text.replace(/\s/g, "").length, 1);
  const lower = text.toLowerCase();
  let sum = 0;
  let rareSum = 0;
  const hits: string[] = [];
  const rareHits: string[] = [];
  for (const item of phrases) {
    const latin = /[a-z]/i.test(item.phrase);
    const hay = latin ? lower : text;
    const needle = latin ? item.phrase.toLowerCase() : item.phrase;
    let count = 0;
    let from = 0;
    while (count < 3) {
      const at = hay.indexOf(needle, from);
      if (at < 0) break;
      count += 1;
      from = at + needle.length;
    }
    if (count > 0) {
      sum += item.weight * count;
      hits.push(item.phrase);
      if (item.rare) {
        rareSum += item.weight * count;
        rareHits.push(item.phrase);
      }
    }
  }
  return { density: sum / (chars / 400), sum, hits, rareHits, rareSum };
}

function coefficient(lengths: number[]): number {
  const mean = lengths.reduce((sum, n) => sum + n, 0) / lengths.length;
  if (mean === 0) return 0;
  const variance = lengths.reduce((sum, n) => sum + (n - mean) ** 2, 0) / lengths.length;
  return Math.sqrt(variance) / mean;
}

function heatOf(sentence: string): { heat: number; hits: string[] } {
  const ko = phraseDensity(sentence, KO);
  const en = phraseDensity(sentence, EN);
  let heat = ko.rareSum + en.rareSum;
  const hits = [...ko.rareHits, ...en.rareHits];
  if (/^(결론적으로|종합하면|요약하면|요약하자면)/.test(sentence)) heat += 0.45;
  if (/^(in conclusion|to summarize|in summary)\b/i.test(sentence)) heat += 0.45;
  return { heat, hits };
}

export function sufficiencyOf(text: string, sentenceCount: number): number {
  const chars = text.replace(/\s/g, "").length;
  const byChar = clamp((chars - 40) / 260, 0, 1);
  const bySentence = clamp(sentenceCount / 5, 0, 1);
  return clamp(byChar * 0.6 + bySentence * 0.4, 0, 1);
}

export function analyzeProse(text: string, message = false): {
  signals: Signal[];
  spans: Span[];
  sufficiency: number;
} {
  const pieces = analyzablePieces(text);
  const long = pieces.filter((piece) => piece.length >= 4);
  let sufficiency = sufficiencyOf(text, long.length);
  const signals: Signal[] = [];
  const lexicon = phraseDensity(text, [...KO, ...EN]);
  const rareCount = lexicon.rareHits.length;
  const chars = text.replace(/\s/g, "").length;

  if (long.length >= 4) {
    const cv = coefficient(long.map((piece) => piece.length));
    const shown = cv.toFixed(2);
    const backed = rareCount >= 2;
    if (cv <= 0.22) {
      signals.push(signal("burst", "문장 길이", `길이 차이 ${shown}. 문장 길이가 거의 같습니다.`, "ai", backed ? 0.78 : 0.28, backed ? 1.3 : 0.7, "보통"));
    } else if (cv <= 0.34) {
      signals.push(signal("burst", "문장 길이", `길이 차이 ${shown}. 문장 길이가 비슷합니다.`, "ai", backed ? 0.48 : 0.16, backed ? 1.1 : 0.55, "보통"));
    } else if (cv >= 0.72) {
      signals.push(signal("burst", "문장 길이", `길이 차이 ${shown}. 긴 문장과 짧은 문장이 함께 있습니다.`, "human", 0.66, 1.3, "보통"));
    } else if (cv >= 0.52) {
      signals.push(signal("burst", "문장 길이", `길이 차이 ${shown}. 문장 길이 차이가 조금 있습니다.`, "human", 0.38, 1.15, "보통"));
    }
  }

  const rareDensity = lexicon.rareSum / Math.max(chars / 400, 0.25);
  if (rareCount >= 4 && rareDensity >= 2) {
    signals.push(lexiconSignal(0.9, lexicon));
  } else if (rareCount >= 3 && rareDensity >= 1.2) {
    signals.push(lexiconSignal(0.68, lexicon));
  } else if (rareCount >= 2 && rareDensity >= 0.7) {
    signals.push(lexiconSignal(0.42, lexicon));
  }

  const listLines = (text.match(/(^|\n)\s*(\d{1,2}[.)]|[-*•]|#{1,3})\s+\S/g) ?? []).length;
  if (listLines >= 3 && rareCount >= 2) {
    signals.push(
      signal(
        "lists",
        "목록 형식",
        `번호나 기호로 나눈 줄이 ${listLines}개입니다. 특이한 표현과 같이 있을 때만 약하게 반영합니다.`,
        "ai",
        0.32,
        0.4,
        "낮음",
      ),
    );
  }

  if (/\*\*|__/.test(text)) {
    signals.push(
      signal(
        "markup",
        "굵게 표시하는 기호",
        "별표로 굵게 표시하는 기호가 글 안에 남아 있습니다. AI 도구에서 글을 붙여 넣을 때 자주 남습니다.",
        "ai",
        0.42,
        0.45,
        "낮음",
      ),
    );
  }

  const endings = long.filter((piece) => piece.length >= 6).map(endingOf).filter((item) => item !== "other");
  if (endings.length >= 4) {
    const counts = { formal: 0, yo: 0, da: 0, chat: 0 };
    for (const item of endings) counts[item] += 1;
    const kinds = (["formal", "yo", "da", "chat"] as const).filter((key) => counts[key] > 0).length;
    const formalRatio = counts.formal / endings.length;
    if (formalRatio >= 0.8 && rareCount >= 2) {
      signals.push(
        signal(
          "endings",
          "문장 끝맺음",
          "문장 끝이 「습니다·입니다」에 몰려 있고, AI 글에 흔한 표현도 함께 있습니다. 공문만으로 확정하지 않습니다.",
          "ai",
          0.46,
          0.8,
          "낮음",
        ),
      );
    } else if (kinds >= 2 && formalRatio <= 0.45 && counts.chat + counts.yo >= 2) {
      signals.push(
        signal(
          "endings",
          "문장 끝맺음",
          "문장 끝이 한 가지로 몰리지 않습니다. 말하듯 끝나는 문장과 다른 끝이 함께 있습니다.",
          "human",
          0.5,
          1,
          "보통",
        ),
      );
    }
  }

  const spoken = informalSignal(text, long);
  const rewrite = rewrittenMessage(text, long, message, Boolean(spoken), rareCount, listLines);
  const concrete = text.match(/\d+\s*(원|만|시|분|개|명|장|호)|[가-힣]{2,10}(역|동|구청)|어제|오늘|내일|아까|다음 주|지난주/g)?.length ?? 0;
  if (concrete >= 3 && rareCount < 2 && chars > 80 && !rewrite) {
    signals.push(
      signal(
        "concrete",
        "구체적인 사실",
        "날짜, 금액, 장소처럼 글쓴이만 알 만한 숫자가 여러 개 있습니다. AI도 지어낼 수 있어서 약하게만 반영합니다.",
        "human",
        0.42,
        0.85,
        "낮음",
      ),
    );
  }

  if (spoken) signals.push(spoken);
  if (rewrite) signals.push(rewrite);
  const polish = polishSignal(text, long, chars, rewrite ? 0 : concrete, Boolean(spoken));
  if (polish) signals.push(polish);

  const scored = pieces.map((piece) => ({ piece, ...heatOf(piece) }));

  const hot = scored.filter((item) => item.heat >= 1.05 && item.piece.length >= 12);
  const cap = Math.max(1, Math.ceil(pieces.length * 0.4));
  const picked = hot
    .sort((a, b) => b.heat - a.heat)
    .slice(0, cap)
    .map((item) => item.piece);
  if ((polish || rewrite) && picked.length === 0) {
    for (const piece of long) {
      if (picked.length >= cap) break;
      if (piece.length >= 16 && endingOf(piece) === "formal") picked.push(piece);
    }
  }
  const flagged = new Set(picked);
  const noteByPiece = new Map(scored.map((item) => [item.piece, item.hits.slice(0, 3).join(", ")]));

  const spans: Span[] = segments(text).map((part) => {
    const key = part.text.trim();
    const flaggedPart = part.analyzable && flagged.has(key);
    return {
      text: part.text,
      flagged: flaggedPart,
      note: flaggedPart ? noteByPiece.get(key) || "문장 길이와 끝맺음이 고릅니다." : "",
    };
  });

  if (rewrite && rewrite.strength >= 0.8) sufficiency = Math.max(sufficiency, 0.74);

  return { signals, spans, sufficiency };
}

function rewrittenMessage(
  text: string,
  pieces: string[],
  message: boolean,
  spoken: boolean,
  rareCount: number,
  listLines: number,
): Signal | null {
  if (!message || spoken || pieces.length < 3) return null;
  const endings = pieces.filter((piece) => piece.length >= 6).map(endingOf);
  const known = endings.filter((item) => item !== "other");
  const formalRatio = known.length === 0 ? 0 : known.filter((item) => item === "formal").length / known.length;
  const yoRatio = known.length === 0 ? 0 : known.filter((item) => item === "yo").length / known.length;
  const tidy = known.length >= 3 && (formalRatio >= 0.6 || yoRatio >= 0.75);
  const cv = coefficient(pieces.map((piece) => piece.length));
  const system = ["첫째", "둘째", "셋째", "정리하면", "결론적으로", "종합하면", "요약하면", "다음과 같습니다", "아래와 같이", "하고자 합니다", "정리해 드립니다", "도움이 될"].filter(
    (phrase) => text.includes(phrase),
  ).length;
  const hedges = ["또한", "따라서", "그러나", "더불어", "특히", "예를 들어", "이러한", "다양한", "필요합니다", "중요합니다"].filter((phrase) => text.includes(phrase)).length;
  const structured = listLines >= 2 || system >= 2 || (tidy && cv <= 0.42 && hedges >= 2);
  const unnatural = rareCount >= 1 || system >= 1;
  if (!structured && !unnatural) return null;
  if (!tidy && !unnatural && listLines < 2) return null;
  const strong = rareCount >= 1 || system >= 2 || listLines >= 2 || (tidy && cv <= 0.36);
  return signal(
    "rewrite",
    "다듬은 메시지",
    "금액이나 이름이 있어도 말투가 대화가 아니고, 문장이 체계적으로 다듬어져 있습니다. 카톡이나 문자를 AI로 고친 흔적으로 봅니다.",
    "ai",
    strong ? 0.84 : 0.7,
    1.7,
    "보통",
  );
}

function polishSignal(text: string, pieces: string[], chars: number, concrete: number, spoken: boolean): Signal | null {
  if (spoken || pieces.length < 5 || chars < 160 || concrete >= 2) return null;
  const endings = pieces.filter((piece) => piece.length >= 6).map(endingOf);
  const known = endings.filter((item) => item !== "other");
  if (known.length < 4) return null;
  const formalRatio = known.filter((item) => item === "formal").length / known.length;
  const yoRatio = known.filter((item) => item === "yo").length / known.length;
  const tidy = formalRatio >= 0.7 || yoRatio >= 0.75;
  if (!tidy) return null;
  const cv = coefficient(pieces.map((piece) => piece.length));
  const hedges = ["또한", "따라서", "그러나", "더불어", "특히", "예를 들어", "이러한", "다양한", "필요합니다", "중요합니다", "가능합니다", "활용", "효율", "다만", "앞으로"].filter(
    (phrase) => text.includes(phrase),
  ).length;
  if (cv > 0.5 && hedges < 3) return null;
  const strong = cv <= 0.36 && (formalRatio >= 0.75 || yoRatio >= 0.8);
  return signal(
    "polish",
    "문장 형태",
    strong
      ? "문장 길이가 고르고 끝맺음이 한 가지로 이어집니다. 구체적인 날짜나 금액은 거의 없습니다."
      : "끝맺음이 고르고, 설명하는 말투가 여러 문장에 반복됩니다. 구체적인 사실은 거의 없습니다.",
    "ai",
    strong ? 0.82 : hedges >= 3 ? 0.74 : 0.66,
    1.55,
    "보통",
  );
}

function informalSignal(text: string, pieces: string[]): Signal | null {
  const slang = text.match(/(^|\s)(ㅋㅋ+|ㅎㅎ+|ㅠㅠ|ㄹㅇ|존나|헐|야|진짜)(?=\s|$)/g)?.length ?? 0;
  const casual = pieces.filter((piece) => /(어|지|냐|래|임|음|걸|데|잖아|거든)\??\s*$/.test(piece.trim()) || /\?\s*$/.test(piece.trim()));
  const ratio = pieces.length === 0 ? 0 : casual.length / pieces.length;
  if (slang < 2 && ratio < 0.45) return null;
  return signal(
    "spoken",
    "말투",
    "친구에게 말하듯 짧은 말, 질문, 웃음 표현이 있습니다. 채팅에 흔하고, AI도 흉내 낼 수 있습니다.",
    "human",
    slang >= 2 && ratio >= 0.3 ? 0.72 : 0.48,
    1.25,
    "보통",
  );
}

function endingOf(sentence: string): "formal" | "yo" | "da" | "chat" | "other" {
  const trimmed = sentence.trim();
  if (/(습니다|입니다|합니다|됩니다|ㅂ니다)[.!?]?\s*$/.test(trimmed)) return "formal";
  if (/(네|지|거든|잖아|래|임|음|걸|데|냐)\??\s*$/.test(trimmed)) return "chat";
  if (/요[.!?]?\s*$/.test(trimmed)) return "yo";
  if (/다[.!?]?\s*$/.test(trimmed)) return "da";
  return "other";
}

function lexiconSignal(strength: number, lexicon: PhraseHit): Signal {
  const shown = lexicon.rareHits.slice(0, 6).join(", ");
  return signal(
    "lexicon",
    "자주 쓰는 표현",
    `같이 나온 표현: ${shown || "연결 표현"}. 흔한 말만 있는 글은 여기 세지 않습니다.`,
    "ai",
    strength,
    1.45,
    "보통",
  );
}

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
