import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { SubPageLayout } from "@/components/site-layout";
import { buildPageHead } from "@/lib/head";
import { SITE } from "@/lib/site";

const TITLE = "AI 작성 글 판별하는 법: 핵심 언어 신호 6가지와 판독기의 한계";
const DESC =
  "AI가 생성한 한국어·영어 글에서 자주 나타나는 정형 표현, 문장 길이 균일성, 구조 반복 신호 6가지와 오탐을 피하기 위한 실전 판독 절차를 정리합니다.";

export const Route = createFileRoute("/guides/how-to-detect-ai-text")({
  head: () =>
    buildPageHead({
      title: `${TITLE} - AIForens`,
      description: DESC,
      path: "/guides/how-to-detect-ai-text",
      type: "article",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            headline: TITLE,
            description: DESC,
            inLanguage: "ko",
            datePublished: "2026-12-21",
            dateModified: "2026-12-21",
            author: { "@type": "Organization", name: SITE.brand, url: `${SITE.origin}/` },
            publisher: { "@type": "Organization", name: SITE.brand, url: `${SITE.origin}/` },
            mainEntityOfPage: `${SITE.origin}/guides/how-to-detect-ai-text`,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "홈", item: `${SITE.origin}/` },
              { "@type": "ListItem", position: 2, name: "가이드", item: `${SITE.origin}/guides` },
              { "@type": "ListItem", position: 3, name: TITLE, item: `${SITE.origin}/guides/how-to-detect-ai-text` },
            ],
          },
        ],
      },
    }),
  component: HowToDetectAiTextPage,
});

function HowToDetectAiTextPage() {
  return (
    <SubPageLayout
      eyebrow="텍스트 판독 가이드 · 2026-12-21"
      title={TITLE}
      subtitle="생성형 AI가 만든 글은 겉보기에 매끄럽지만 여러 문단을 함께 보면 뚜렷한 통계적 습관이 남습니다. 실제 판독 시 확인해야 할 6가지 신호와 반드시 알아야 할 오탐 주의사항을 정리했습니다."
    >
      <article className="space-y-8 rounded-2xl border border-line bg-card p-6 text-sm leading-relaxed text-ink shadow-sm sm:p-7">
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-navy">1. AI 작성 글에서 자주 나타나는 핵심 신호 6가지</h2>
          <p className="text-muted">
            단일 문장만 보고 AI 여부를 단정하기는 어렵습니다. 하지만 300자 이상 분량의 글에서 아래 신호가 동시에 겹친다면 AI 초안일 가능성이 높아집니다.
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-line bg-subtle p-4">
              <h3 className="font-bold text-navy">① 정형화된 요약·전환 표현 반복</h3>
              <p className="mt-1 text-muted">
                한국어에서는 &ldquo;결론적으로&rdquo;, &ldquo;종합하면&rdquo;, &ldquo;다양한 측면에서&rdquo;, &ldquo;주목할 점은&rdquo;, &ldquo;도움이 될 것입니다&rdquo; 같은 표현이, 영어에서는 &ldquo;In conclusion&rdquo;, &ldquo;It&apos;s important to note&rdquo;, &ldquo;multifaceted&rdquo; 같은 상투구가 짧은 간격으로 반복되는 경향이 있습니다.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-subtle p-4">
              <h3 className="font-bold text-navy">② 문장 길이의 지나친 균일성</h3>
              <p className="mt-1 text-muted">
                사람은 강조하고 싶은 대목에서 아주 짧은 문장과 긴 설명 문장을 자연스럽게 섞습니다. 반면 AI 생성문은 문장별 글자 수 편차가 좁고 리듬이 일정하게 유지되는 경우가 많습니다.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-subtle p-4">
              <h3 className="font-bold text-navy">③ 교과서적 3단 구조와 나열 패턴</h3>
              <p className="mt-1 text-muted">
                도입(&ldquo;~에 대해 알아보겠습니다&rdquo;) → &ldquo;첫째, 둘째, 셋째&rdquo; 나열 → 균형 잡힌 마무리(&ldquo;긍정적인 영향과 과제를 균형 있게 고려해야 합니다&rdquo;) 구조가 주제와 무관하게 기계적으로 반복됩니다.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-subtle p-4">
              <h3 className="font-bold text-navy">④ 구체적 경험·고유 맥락의 부재</h3>
              <p className="mt-1 text-muted">
                어느 상황에 붙여도 틀리지 않는 일반론이 길게 이어지며, 작성자 본인만 알 수 있는 날짜·수치·현장 시행착오·구체적 고유명사가 빠져 있는 경우가 많습니다.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-subtle p-4">
              <h3 className="font-bold text-navy">⑤ 과도하게 매끄러운 어조와 무결점 문법</h3>
              <p className="mt-1 text-muted">
                커뮤니티 글이나 메신저 초안인데도 구어체 생략이나 감정 기복 없이 끝까지 일정한 안내문 톤(&ldquo;~하고자 합니다&rdquo;, &ldquo;~정리해 드립니다&rdquo;)을 유지한다면 AI 개입 신호가 됩니다.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-subtle p-4">
              <h3 className="font-bold text-navy">⑥ 문서 파일 메타데이터 흔적</h3>
              <p className="mt-1 text-muted">
                PDF나 DOCX 파일 자체를 받았다면 본문 문체뿐 아니라 작성 프로그램·변환 도구·생성 메타데이터를 함께 확인하는 것이 훨씬 객관적인 단서가 됩니다.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-navy">2. 사람 글 vs AI 초안, 한눈에 비교하기</h2>
          <div className="overflow-x-auto rounded-xl border border-line">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-subtle text-navy">
                <tr>
                  <th className="border-b border-line px-3 py-2.5 font-bold">비교 항목</th>
                  <th className="border-b border-line px-3 py-2.5 font-bold">사람이 직접 쓴 글</th>
                  <th className="border-b border-line px-3 py-2.5 font-bold">AI 생성 초안</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-muted">
                <tr>
                  <td className="px-3 py-2.5 font-semibold text-navy">문장 길이 변화</td>
                  <td className="px-3 py-2.5">짧은 단문과 긴 복문이 불규칙하게 섞임</td>
                  <td className="px-3 py-2.5">문장 길이가 고르고 호흡이 일정함</td>
                </tr>
                <tr>
                  <td className="px-3 py-2.5 font-semibold text-navy">결론 방식</td>
                  <td className="px-3 py-2.5">주장이 뚜렷하거나 여운을 남기고 끝남</td>
                  <td className="px-3 py-2.5">&ldquo;결론적으로&rdquo;·&ldquo;종합하면&rdquo;으로 양측을 균형 정리</td>
                </tr>
                <tr>
                  <td className="px-3 py-2.5 font-semibold text-navy">어휘 선택</td>
                  <td className="px-3 py-2.5">필자 특유의 구어·은어·전문 용어 편중</td>
                  <td className="px-3 py-2.5">안전하고 범용적인 표준어·추상어 위주</td>
                </tr>
                <tr>
                  <td className="px-3 py-2.5 font-semibold text-navy">짧은 글(1~2문장)</td>
                  <td className="px-3 py-2.5" colSpan={2}>
                    단서가 부족해 통계 판독으로 구분 불가 (중립 50 부근으로 해석해야 함)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-navy">3. 오탐(False Positive)이 자주 생기는 4가지 경우</h2>
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <p className="flex items-center gap-2 font-bold text-navy">
              <AlertTriangle className="size-4 text-caution" aria-hidden="true" />
              점수가 높게 나와도 바로 단정하면 안 되는 유형
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-ink">
              <li>
                <strong>공식 안내문·보도자료·약관:</strong> 원래부터 정형화된 격식체(&ldquo;안내드립니다&rdquo;, &ldquo;아래와 같이&rdquo;)를 쓰기 때문에 AI 신호가 높게 잡힐 수 있습니다.
              </li>
              <li>
                <strong>외국어 번역문 및 문법 교정본:</strong> 사람이 쓴 원문을 번역기나 맞춤법 교정 도구로 다듬으면 문장 리듬이 균일해져 AI 점수가 올라갑니다.
              </li>
              <li>
                <strong>300자 미만의 짧은 문단:</strong> 표본이 작아 우연히 한두 개의 상투어만 들어가도 점수가 크게 흔들립니다. AIForens는 단서가 적을 때 점수를 50 근처로 보정합니다.
              </li>
              <li>
                <strong>시험 답안·자기소개서 템플릿:</strong> 정해진 합격 공식에 맞춰 쓴 글은 사람 글이라도 구조가 기계적으로 보일 수 있습니다.
              </li>
            </ul>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-navy">4. 실전에서 가장 안전한 3단계 판독 절차</h2>
          <ol className="space-y-2 text-muted">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
              <span>
                <strong className="text-navy">1단계 — 최소 2~3문단 이상 원문 확보:</strong> 제목·출처·꼬리말을 빼고 실제 작성 본문만 넣어 판독합니다.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
              <span>
                <strong className="text-navy">2단계 — 총점보다 개별 단서(하이라이트) 확인:</strong> 점수 숫자 하나만 보지 말고, 어떤 문장과 표현이 왜 AI 신호로 잡혔는지 직접 읽어 봅니다.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
              <span>
                <strong className="text-navy">3단계 — 문서 기록·작성 이력 교차 검증:</strong> 중요한 검토(과제·제안서·계약)라면 파일 메타데이터, 수정 이력(버전 기록), 구두 확인 등 보조 근거를 함께 확인하세요.
              </span>
            </li>
          </ol>
        </section>
      </article>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-subtle p-5">
        <div className="space-y-1">
          <p className="font-bold text-navy">의심되는 글이 있다면 지금 바로 1차 판독해 보세요</p>
          <p className="text-xs text-muted">입력한 글은 서버로 전송되지 않으며 브라우저 안에서만 분석됩니다.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/guides/detect-ai-kakao-comments"
            className="rounded-xl border border-line-strong bg-card px-4 py-2.5 text-sm font-bold text-navy hover:bg-page"
          >
            다음 가이드: 카톡·댓글 판독
          </Link>
          <Link to="/" className="btn-fill inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-white">
            AI 판독기 실행
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </SubPageLayout>
  );
}
