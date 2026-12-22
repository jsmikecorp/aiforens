export const SITE = {
  name: "AI 판독기",
  brand: "AIForens",
  domain: "aiforens.com",
  origin: "https://aiforens.com",
  email: "jsmikecorp@gmail.com",
  title: "AI 판독기 | AI 글·댓글·카톡·PDF·이미지 진위 판별 - AIForens",
  description:
    "AI가 쓴 글, 댓글, 카카오톡 대화, PDF·DOCX 문서, 화면 캡처, 이미지를 무료로 판독·판별합니다. 입력한 파일과 텍스트는 서버로 전송하지 않고 브라우저 안에서만 분석합니다.",
  keywords:
    "AI 판독기, AI 판독, AI 판별, AI 글 판별, AI 글 판독, 카톡 AI 판독, AI 댓글 판독, AI 이미지 판별, PDF AI 판독, AIForens",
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

export const GUIDES = [
  {
    slug: "how-to-detect-ai-text",
    to: "/guides/how-to-detect-ai-text" as const,
    title: "AI 작성 글 판별하는 법: 핵심 언어 신호 6가지와 판독기의 한계",
    shortTitle: "AI 작성 글 판별 핵심 신호와 한계",
    description:
      "AI가 생성한 한국어·영어 글에서 자주 나타나는 정형 표현, 문장 길이 균일성, 구조 반복 신호 6가지와 오탐을 피하기 위한 실전 판독 절차를 정리합니다.",
    category: "텍스트 판독",
    readTime: "약 5분",
    publishedAt: "2026-12-21",
  },
  {
    slug: "detect-ai-kakao-comments",
    to: "/guides/detect-ai-kakao-comments" as const,
    title: "카카오톡·커뮤니티 댓글 AI 작성·봇 판독 가이드: 대화 캡처 분석과 주의사항",
    shortTitle: "카톡·커뮤니티 댓글 AI 작성·봇 판독 가이드",
    description:
      "카카오톡 대화 내보내기와 커뮤니티 댓글을 판독할 때 이름·시간·좋아요 노이즈를 제거하는 이유, 화면 캡처 OCR 활용법, 단문 판독 시 주의사항을 안내합니다.",
    category: "대화 · 댓글 판독",
    readTime: "약 5분",
    publishedAt: "2026-12-21",
  },
  {
    slug: "detect-ai-images",
    to: "/guides/detect-ai-images" as const,
    title: "AI 생성 이미지·그림·화면 캡처 판별 가이드: 메타데이터와 시각 단서 7가지",
    shortTitle: "AI 이미지·그림·화면 캡처 판별 가이드",
    description:
      "AI가 만든 사진·일러스트·화면 캡처를 판별할 때 EXIF·PNG 청크·C2PA 메타데이터 확인법과 배경·글자·조명 등 7가지 실전 체크리스트를 정리합니다.",
    category: "이미지 · 캡처 판독",
    readTime: "약 5분",
    publishedAt: "2026-12-21",
  },
  {
    slug: "detect-ai-pdf-assignments",
    to: "/guides/detect-ai-pdf-assignments" as const,
    title: "과제·자소서·PDF 보고서 AI 작성 여부 점검 가이드: 오탐 줄이는 실전 기준",
    shortTitle: "과제·자소서·PDF AI 작성 여부 점검 가이드",
    description:
      "대학 과제, 자기소개서, PDF·DOCX 보고서의 AI 작성 여부를 점검할 때 확인해야 할 문서 속성, 문체 신호, 오탐 방지 기준을 안내합니다.",
    category: "문서 · PDF 판독",
    readTime: "약 5분",
    publishedAt: "2026-12-21",
  },
  {
    slug: "before-you-use-ai-detector",
    to: "/guides/before-you-use-ai-detector" as const,
    title: "이 글, AI가 쓴 걸까? 판독 전에 알아야 할 것들",
    shortTitle: "AI 판독 전에 알아야 할 것들",
    description:
      "AI 판독 도구를 직접 써 보니 점수보다 근거와 한계를 먼저 봐야 하더라고요. AI 글의 특징, 판독이 흔들리는 경우, 결과를 안전하게 쓰는 원칙을 정리했습니다.",
    category: "텍스트 판독",
    readTime: "약 5분",
    publishedAt: "2026-12-22",
  },
] as const;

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
  const bare = host.replace(/:d+$/, "");
  if (bare === SITE.domain || bare === `www.${SITE.domain}`) return SITE.origin;
  const proto = (request.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "")).split(",")[0].trim() || "https";
  return `${proto}://${host}`;
}

export function adsensePublisherId(): string {
  const client = SITE.adsenseClient.trim();
  if (!client) return "";
  return client.startsWith("ca-") ? client.slice(3) : client;
}
