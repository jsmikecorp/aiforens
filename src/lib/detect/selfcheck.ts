import { buildReport } from "./report";
import { SAMPLE_AI, SAMPLE_HUMAN, SHORT_SAMPLE } from "./samples";

function report(passage: string, fields: { label: string; value: string }[] = []) {
  return buildReport({
    subject: "점검",
    passage,
    fields,
    warnings: [],
    kind: fields.length ? "document" : "text",
  });
}

export function runSelfCheck(): { ai: number; human: number; short: number; prov: number } {
  const ai = report(SAMPLE_AI);
  const human = report(SAMPLE_HUMAN);
  const short = report(SHORT_SAMPLE);
  const prov = report("안녕하세요. 자료입니다.", [{ label: "Creator", value: "ChatGPT" }]);
  const trap = report("전시 안내입니다. 제목만 적힌 짧은 메모입니다.", [
    { label: "Title", value: "Claude Monet at the garden" },
  ]);
  const ya = report("이 일을 해야 합니다. 내일 다시 보겠습니다. 자료는 첨부합니다. 검토 부탁드립니다.");
  const formal = report(
    [
      "지난주 목요일에 을지로 인쇄소에 다녀왔습니다. 명함 500장 견적이 8만 7천 원이었습니다.",
      "종이 두께는 지금 쓰는 것보다 조금 두껍고, 색은 남색으로 맞추기로 했습니다. 납기는 다음 주 화요일입니다.",
      "김 부장님은 회사 주소를 한 줄로 넣자고 하셨고, 저는 전화번호를 더 크게 하자고 말했습니다.",
      "그 의견은 회의에서 보류됐습니다. 금요일 오전에 시안 두 장을 메일로 보내야 합니다.",
      "하나는 가로형이고 하나는 세로형입니다. 오탈자가 있으면 그때 고치겠습니다.",
    ].join(" "),
  );
  const chatAi = report(
    [
      "[김민수] [오후 3:12] 안녕하세요. 오늘 일정과 정산 금액을 정리해 드립니다.",
      "[김민수] [오후 3:13] 오후 3시에 강남역에서 만나 30만 원을 정산하고자 합니다.",
      "[김민수] [오후 3:13] 첫째, 입금 후 확인 메시지를 보내 주시기 바랍니다.",
      "[김민수] [오후 3:14] 둘째, 일정 변경이 있으면 사전에 말씀해 주시면 도움이 될 것입니다.",
      "[김민수] [오후 3:14] 정리하면, 위 내용대로 진행하는 것이 좋겠습니다.",
    ].join("\n"),
  );
  const chatHuman = report(
    [
      "[민수] [오후 3:12] 야 오늘 3시에 강남역에서 보자",
      "[민수] [오후 3:12] 나 30만원 갖고 갈게 ㅋㅋ",
      "[민수] [오후 3:13] 밥은 네가 사라",
      "[민수] [오후 3:13] ㅇㅋ? 늦지 마라 진짜",
    ].join("\n"),
  );
  const plain = report(
    [
      "인공지능은 현대 사회에서 중요한 역할을 하고 있습니다. 많은 사람들이 일상에서 이 기술을 활용하고 있습니다.",
      "교육 현장에서도 학습 효율을 높이는 데 쓰이고 있습니다. 기업은 업무 과정을 개선하기 위해 도입을 검토하고 있습니다.",
      "다만 개인정보 보호에 대한 주의도 필요합니다. 사용자는 결과의 정확성을 스스로 확인하는 습관이 필요합니다.",
      "앞으로 관련 제도가 정비되면 활용 범위는 더 넓어질 수 있습니다. 기술과 사람이 함께 방향을 정하는 일이 중요합니다.",
    ].join(" "),
  );
  const fails: string[] = [];
  if (ai.score < 68) fails.push(`ai ${ai.score} ${ai.headline}`);
  if (human.score > 42) fails.push(`human ${human.score} ${human.headline}`);
  if (ai.score - human.score < 24) fails.push(`gap ${ai.score - human.score}`);
  if (Math.abs(short.score - 50) > 12) fails.push(`short ${short.score} ${short.headline}`);
  if (!ai.headline.includes("AI")) fails.push(`ai headline ${ai.headline}`);
  if (!human.headline.includes("사람")) fails.push(`human headline ${human.headline}`);
  if (short.headline.includes("AI 글")) fails.push(`short headline ${short.headline}`);
  if (!prov.models.some((model) => model.name === "ChatGPT")) fails.push("missing chatgpt");
  if (prov.score < 80) fails.push(`prov ${prov.score}`);
  if (trap.models.some((model) => model.name === "Claude")) fails.push("false claude");
  if (ya.signals.some((signal) => signal.id === "spoken")) fails.push("false 야");
  if (formal.score >= 68) fails.push(`formal human ${formal.score} ${formal.headline}`);
  if (formal.headline.includes("AI가 자주")) fails.push(`formal headline ${formal.headline}`);
  if (chatAi.score < 68) fails.push(`chat ai ${chatAi.score} ${chatAi.headline}`);
  if (!chatAi.signals.some((signal) => signal.id === "rewrite")) fails.push("chat ai missing rewrite");
  if (chatHuman.score >= 68) fails.push(`chat human ${chatHuman.score} ${chatHuman.headline}`);
  if (plain.score < 68) fails.push(`plain ai ${plain.score} ${plain.headline}`);
  if (!plain.headline.includes("AI")) fails.push(`plain headline ${plain.headline}`);
  if (ai.spans.filter((span) => span.flagged).length < 1) fails.push("few highlights");
  if (fails.length) {
    throw new Error(
      JSON.stringify({
        fails,
        ai: { score: ai.score, headline: ai.headline, signals: ai.signals.map((s) => [s.id, s.lean, s.strength]) },
        human: { score: human.score, headline: human.headline, signals: human.signals.map((s) => [s.id, s.lean, s.strength]) },
        short: short.score,
        prov: prov.score,
      }),
    );
  }
  return { ai: ai.score, human: human.score, short: short.score, prov: prov.score };
}
