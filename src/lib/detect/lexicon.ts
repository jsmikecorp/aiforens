export const KO_PHRASES: { phrase: string; weight: number }[] = [
  { phrase: "결론적으로", weight: 1.4 },
  { phrase: "종합하면", weight: 1.4 },
  { phrase: "요약하자면", weight: 1.4 },
  { phrase: "주목할 만한", weight: 1.2 },
  { phrase: "주목할 점", weight: 1.3 },
  { phrase: "중요한 것은", weight: 1.2 },
  { phrase: "뿐만 아니라", weight: 1.15 },
  { phrase: "이와 함께", weight: 1.1 },
  { phrase: "균형 있게", weight: 1.0 },
  { phrase: "긍정적인 영향", weight: 1.1 },
  { phrase: "새로운 가능성", weight: 1.0 },
  { phrase: "전반적으로", weight: 1.0 },
  { phrase: "핵심은", weight: 0.8 },
  { phrase: "효과적으로", weight: 0.7 },
  { phrase: "따라서", weight: 0.7 },
  { phrase: "할 수 있습니다", weight: 0.55 },
  { phrase: "또한", weight: 0.55 },
  { phrase: "다양한", weight: 0.45 },
  { phrase: "필요합니다", weight: 0.35 },
];

export const EN_PHRASES: { phrase: string; weight: number }[] = [
  { phrase: "it's important to note", weight: 1.6 },
  { phrase: "it is important to note", weight: 1.6 },
  { phrase: "plays a crucial role", weight: 1.4 },
  { phrase: "in conclusion", weight: 1.3 },
  { phrase: "delve", weight: 1.4 },
  { phrase: "tapestry", weight: 1.5 },
  { phrase: "in today's", weight: 1.0 },
  { phrase: "furthermore", weight: 0.9 },
  { phrase: "moreover", weight: 0.8 },
  { phrase: "leverage", weight: 0.7 },
  { phrase: "comprehensive", weight: 0.6 },
  { phrase: "robust", weight: 0.6 },
];

export type GeneratorRule = {
  name: string;
  re: RegExp;
  softOk: boolean;
};

export const GENERATORS: GeneratorRule[] = [
  { name: "ChatGPT", re: /chatgpt|gpt-4o|gpt-4|gpt-3\.5|openai/i, softOk: true },
  { name: "Claude", re: /\bclaude\b|anthropic/i, softOk: false },
  { name: "Gemini", re: /\bgemini\b/i, softOk: false },
  { name: "Midjourney", re: /midjourney/i, softOk: true },
  { name: "DALL·E", re: /dall[·.\- ]?e/i, softOk: true },
  { name: "Stable Diffusion", re: /stable\s*diffusion|\bcomfyui\b|automatic1111/i, softOk: true },
  { name: "Flux", re: /\bflux(?:\.1)?\b|black forest labs/i, softOk: false },
  { name: "Firefly", re: /adobe firefly|\bfirefly\b/i, softOk: false },
];

const HARD_KEYS = new Set([
  "creator",
  "author",
  "artist",
  "software",
  "history",
  "parameters",
  "comment",
  "producer",
  "generator",
  "tool",
  "imagecreator",
  "creatortool",
  "application",
]);

export function fieldIsHard(key: string): boolean {
  const leaf = key.split(".").pop()?.toLowerCase().replace(/[^a-z]/g, "") ?? "";
  return HARD_KEYS.has(leaf);
}
