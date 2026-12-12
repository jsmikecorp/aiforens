export const SITE = {
  name: "AIForens",
  domain: "aiforens.com",
  origin: "https://aiforens.com",
  email: "jsmikecorp@gmail.com",
  title: "AI 판독 · AI 판별 | AIForens 글·문서·이미지",
  description:
    "AI 글, 댓글, 카카오톡, PDF, 화면 캡처, 이미지를 무료로 판독하고 판별합니다. 브라우저 안에서만 처리하며 저장하지 않습니다. 모델 이름은 파일에 있을 때만 보여 줍니다.",
  keywords: "AI 판독, AI 판별, AI 글 판독, AI 이미지 판별, AI 댓글 판독, 카카오톡 AI 판독",
  googleSiteVerification: "",
  naverSiteVerification: "a203969c24e00c51379a74e93bc4ad0511e9c0cd",
  adsenseClient: "ca-pub-6148439325789983",
  adsenseSlots: {
    top: "",
    inContent: "",
    bottom: "",
  },
  naverScriptSrc: "",
  naverUnits: {
    top: "",
    inContent: "",
    bottom: "",
  },
} as const;

export type AdPlace = keyof typeof SITE.adsenseSlots;

export const FAQ = [
  {
    q: "AI 판독과 AI 판별은 어떻게 다른가요?",
    a: "판독은 문장 길이, 반복되는 표현, 파일 기록을 읽는 과정입니다. 판별은 그 단서로 AI에 가까운지, 사람이 쓴 글에 가까운지 1차로 나누어 보는 표시입니다. 법적 판별은 아닙니다.",
  },
  {
    q: "이 AI 판독 결과는 법적 증거가 되나요?",
    a: "아닙니다. 문장 패턴과 파일 기록을 모은 1차 판독입니다. 학교 처벌이나 법적 판별에 그대로 쓰지 마세요.",
  },
  {
    q: "글과 파일을 서버로 보내나요?",
    a: "보내지 않습니다. 판독과 계산은 브라우저 안에서 끝납니다. 페이지를 새로고침하면 사라집니다. 화면의 글자를 읽을 때만 언어 데이터를 다운로드합니다. 그 요청에도 이미지는 포함되지 않습니다.",
  },
  {
    q: "카카오톡, 댓글, 채팅도 AI 판독이 되나요?",
    a: "됩니다. 게시글, 댓글, 카카오톡, 그 밖의 채팅을 붙여 넣거나 화면 캡처로 넣을 수 있습니다. 이름, 시간, 날짜, 답글과 좋아요 표시는 제거한 뒤, 말한 내용만 판독합니다.",
  },
  {
    q: "ChatGPT인지 Claude인지 퍼센트로 판별해 주나요?",
    a: "나누지 않습니다. 모델 이름은 문서 속성이나 이미지 기록에 적혀 있을 때만 보여 줍니다. 문체만으로 제품 이름을 추측하지 않습니다.",
  },
  {
    q: "짧은 글의 AI 판독은 왜 50 근처에 남나요?",
    a: "단서가 적으면 점수를 50 근처로 조정합니다. 50은 사람이 썼다는 뜻도 아니고, AI가 썼다는 뜻도 아닙니다.",
  },
] as const;

export function publicOrigin(request: Request): string {
  const url = new URL(request.url);
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? url.host).split(",")[0].trim();
  const bare = host.replace(/:\d+$/, "");
  if (bare === SITE.domain || bare === `www.${SITE.domain}`) return SITE.origin;
  const proto = (request.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "")).split(",")[0].trim() || "https";
  return `${proto}://${host}`;
}

export function adsensePublisherId(): string {
  const client = SITE.adsenseClient.trim();
  if (!client) return "";
  return client.startsWith("ca-") ? client.slice(3) : client;
}
