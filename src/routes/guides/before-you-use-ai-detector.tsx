import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SubPageLayout } from "@/components/site-layout";
import { buildPageHead } from "@/lib/head";
import { SITE } from "@/lib/site";

const PATH = "/guides/before-you-use-ai-detector";
const TITLE = "이 글, AI가 쓴 걸까? 판독 전에 알아야 할 것들";
const DESC =
  "AI 판독 도구를 직접 써 보니 점수보다 근거와 한계를 먼저 봐야 하더라고요. AI 글의 특징, 판독이 흔들리는 경우, 결과를 안전하게 쓰는 원칙을 정리했습니다.";

export const Route = createFileRoute("/guides/before-you-use-ai-detector")({
  head: () =>
    buildPageHead({
      title: TITLE + " - AIForens",
      description: DESC,
      path: PATH,
      type: "article",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            headline: TITLE,
            description: DESC,
            inLanguage: "ko",
            datePublished: "2026-12-22",
            dateModified: "2026-12-22",
            author: { "@type": "Organization", name: SITE.brand, url: SITE.origin + "/" },
            publisher: { "@type": "Organization", name: SITE.brand, url: SITE.origin + "/" },
            mainEntityOfPage: SITE.origin + PATH,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "홈", item: SITE.origin + "/" },
              { "@type": "ListItem", position: 2, name: "가이드", item: SITE.origin + "/guides" },
              { "@type": "ListItem", position: 3, name: TITLE, item: SITE.origin + PATH },
            ],
          },
        ],
      },
    }),
  component: BeforeYouUseAiDetectorPage,
});

function BeforeYouUseAiDetectorPage() {
  return (
    <SubPageLayout
      eyebrow="텍스트 판독 가이드 · 2026-12-22"
      title={TITLE}
      subtitle="판독 결과를 어떻게 읽어야 하는지, 어디까지 믿을 수 있는지를 정리했습니다."
    >
      <article className="space-y-8 rounded-2xl border border-line bg-card p-6 text-sm leading-relaxed text-ink shadow-sm sm:p-7">
        <section className="space-y-3">
          <p>
            내가 직접 사용해보니, AI 판독에서 제일 먼저 봐야 할 건 점수 숫자가 아니라 그 점수가 어디까지 믿을 만한지더라고요. 댓글,
            카카오톡 대화, 과제, 캡처 이미지까지. 요즘은 "이거 AI가 만든 거 아니야?"라는 의심이 일상이 됐으니까요.
          </p>
          <p>판독 결과를 어떻게 읽어야 하는지, 어디까지 믿을 수 있는지를 정리해 드릴게요.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-navy">AI 글에서 자주 보이는 특징</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-muted">
            <li><strong className="text-ink">너무 매끄러운 문장</strong>: 오타도, 구어체도 없이 교과서처럼 정돈된 글이 이어진다</li>
            <li><strong className="text-ink">뻔한 구조</strong>: "첫째, 둘째, 마지막으로" 같은 나열과 무난한 결론이 반복된다</li>
            <li><strong className="text-ink">구체성 부족</strong>: 날짜, 장소, 개인 경험 같은 디테일 없이 일반론만 길게 이어진다</li>
            <li><strong className="text-ink">어색한 번역투</strong>: 한국어인데 영어 문장을 옮긴 듯한 표현이 섞여 있다</li>
          </ul>
          <p>
            다만 이 특징들은 사람이 정성껏 쓴 글에서도 나타날 수 있습니다. 특징이 보인다고 곧바로 AI 글이라고 단정할 수는 없어요.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-navy">판독 도구는 어떻게 동작하나</h2>
          <p>
            판독 도구는 글의 패턴을 분석해 "AI가 만들었을 가능성"을 점수로 보여 줍니다. 중요한 건 이 점수가{" "}
            <strong>확정이 아니라 추정</strong>이라는 점이에요. 확정 판정이 아닌 1차 판독으로 봐야 합니다.
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-muted">
            <li>짧은 글일수록 판단 재료가 적어 오차가 커집니다</li>
            <li>사람이 쓴 글을 AI가 다듬은 경우, 경계가 흐릿해집니다</li>
            <li>AI 글을 사람이 고쳐 쓰면 판독이 어려워집니다</li>
          </ul>
          <p>
            그래서 좋은 판독 도구는 점수만 던지지 않고, <strong>왜 그렇게 판단했는지 근거를 함께</strong> 보여 줍니다.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-navy">
            <CheckCircle2 className="size-4 shrink-0 text-accent" aria-hidden="true" />
            결과를 쓸 때의 원칙
          </h2>
          <ol className="list-decimal space-y-2 pl-5 text-muted">
            <li><strong className="text-ink">단독 근거로 쓰지 않기</strong>: 처벌, 채용, 법적 판단처럼 무거운 결정은 판독 결과 하나로 내리면 안 됩니다.</li>
            <li><strong className="text-ink">여러 신호와 함께 보기</strong>: 글의 맥락, 작성 과정, 본인 설명을 함께 확인하세요.</li>
            <li><strong className="text-ink">의심보다 확인</strong>: "AI 같다"는 느낌과 "AI다"라는 판정은 다릅니다. 1차 확인용으로 쓰는 게 가장 안전해요.</li>
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-navy">개인정보는 지키면서 확인하기</h2>
          <p>
            판독하려고 남의 대화나 문서를 외부 서버에 올리는 것 자체가 부담스러울 수 있습니다. <strong>AIForens</strong>는 입력한
            내용을 서버로 보내지 않고 브라우저 안에서만 분석하는 무료 도구입니다. 텍스트, PDF·DOCX·TXT 문서, 스크린샷과 이미지까지
            1차 판독할 수 있고, 근거를 함께 보여 줍니다.
          </p>
          <p>궁금한 글이 있다면, 단정하기 전에 가볍게 한 번 확인해 보세요. 판독은 답이 아니라 출발점이니까요.</p>
          <p className="text-muted">
            더 자세한 기준은{" "}
            <Link to="/guides/how-to-detect-ai-text" className="font-bold text-accent hover:underline">
              AI 작성 글 판별하는 법: 핵심 언어 신호 6가지와 판독기의 한계
            </Link>
            에서 이어집니다.
          </p>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <Link to="/guides" className="text-sm font-bold text-accent hover:underline">
            ← 가이드 전체 보기
          </Link>
          <Link to="/" className="btn-fill inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-white">
            텍스트·파일 지금 판독하기
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </SubPageLayout>
  );
}
