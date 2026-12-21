import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { SubPageLayout } from "@/components/site-layout";
import { buildPageHead } from "@/lib/head";
import { SITE } from "@/lib/site";

const TITLE = "과제·자소서·PDF 보고서 AI 작성 여부 점검 가이드: 오탐 줄이는 실전 기준";
const DESC =
  "대학 과제, 자기소개서, PDF·DOCX 보고서의 AI 작성 여부를 스스로 점검하거나 검토할 때 확인해야 할 문서 속성, 문체 신호, 오탐 방지 기준을 안내합니다.";

export const Route = createFileRoute("/guides/detect-ai-pdf-assignments")({
  head: () =>
    buildPageHead({
      title: `${TITLE} - AIForens`,
      description: DESC,
      path: "/guides/detect-ai-pdf-assignments",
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
            mainEntityOfPage: `${SITE.origin}/guides/detect-ai-pdf-assignments`,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "홈", item: `${SITE.origin}/` },
              { "@type": "ListItem", position: 2, name: "가이드", item: `${SITE.origin}/guides` },
              { "@type": "ListItem", position: 3, name: TITLE, item: `${SITE.origin}/guides/detect-ai-pdf-assignments` },
            ],
          },
        ],
      },
    }),
  component: DetectAiPdfAssignmentsPage,
});

function DetectAiPdfAssignmentsPage() {
  return (
    <SubPageLayout
      eyebrow="문서 · PDF 판독 가이드 · 2026-12-21"
      title={TITLE}
      subtitle="자기소개서나 리포트를 제출하기 전 불필요한 AI 오해를 줄이거나, PDF·DOCX 문서의 AI 작성 가능성을 1차 점검할 때 반드시 알아야 할 기준을 정리했습니다."
    >
      <article className="space-y-8 rounded-2xl border border-line bg-card p-6 text-sm leading-relaxed text-ink shadow-sm sm:p-7">
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-navy">1. PDF · DOCX 문서에서 함께 확인하는 두 가지 축</h2>
          <p>
            문서 파일은 일반 텍스트보다 단서가 많습니다. <strong>AIForens</strong>는 업로드한 PDF·DOCX를 서버로 보내지 않고 브라우저 안에서 본문 텍스트를 추출해 분석합니다.
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-muted">
            <li><strong className="text-ink">본문 문체 패턴:</strong> 서론·본론·결론의 균일한 길이, "첫째·둘째·셋째"와 같은 기계적 나열, 추상적 요약 문구 반복 여부를 점검합니다.</li>
            <li><strong className="text-ink">문서 메타데이터:</strong> 작성자(Author), 생성 프로그램(Producer/Creator), 수정 이력 등에 특이 기록이 남아 있는지 함께 확인합니다.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-navy">2. 사람이 직접 쓴 글이 AI로 오탐(False Positive)되는 대표 사례</h2>
          <ol className="list-decimal space-y-2 pl-5 text-muted">
            <li><strong className="text-ink">교정 도구로 문장을 과도하게 다듬은 경우:</strong> 맞춤법·윤문 도구를 여러 번 거치면 문장 호흡이 균일해져 AI 점수가 올라갈 수 있습니다.</li>
            <li><strong className="text-ink">공문서·보도자료·교과서식 요약문:</strong> 원래 격식체와 정형 표현을 쓰는 문서는 사람 작성 글이라도 통계적으로 AI 문체와 비슷하게 측정됩니다.</li>
            <li><strong className="text-ink">분량이 너무 짧은 항목(200자 미만):</strong> 단문은 통계적 신뢰도가 낮아 판독 점수가 중립(50) 근처에 머물거나 변동 폭이 큽니다.</li>
          </ol>
        </section>

        <section className="space-y-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-amber-900">
            <AlertTriangle className="size-4 shrink-0" aria-hidden="true" />
            중요: AI 판독 점수는 징계·탈락의 단독 근거가 될 수 없습니다
          </h2>
          <p className="text-amber-950/90">
            어떤 AI 판독기도 100% 정확도를 보장하지 않습니다. 학교 과제·채용 평가에서는 자동 판독 점수만 단독으로 사용하지 말고,
            작성 과정(구글 문서 버전 기록, 초안 파일, 참고문헌 실존 여부, 질의응답)을 함께 확인해야 합니다.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-navy">
            <CheckCircle2 className="size-4 shrink-0 text-accent" aria-hidden="true" />
            자소서·보고서 제출 전 셀프 점검 팁
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-muted">
            <li>추상적인 수식어 대신 본인이 직접 겪은 구체적 수치·상황·시행착오를 문단에 포함하세요.</li>
            <li>참고문헌·통계 인용 시 실제 원문 출처와 연도가 일치하는지 반드시 직접 확인하세요.</li>
            <li>PDF로 변환하기 전 목차·머리글·각주 노이즈가 섞이지 않았는지 본문만 복사해 교차 점검해 보세요.</li>
          </ul>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <Link to="/guides/how-to-detect-ai-text" className="text-sm font-bold text-accent hover:underline">
            관련 가이드: AI 작성 글 핵심 언어 신호 6가지 →
          </Link>
          <Link to="/" className="btn-fill inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-white">
            PDF · DOCX 지금 판독하기
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </SubPageLayout>
  );
}
