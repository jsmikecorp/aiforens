import { createFileRoute } from "@tanstack/react-router";
import { SubPageLayout } from "@/components/site-layout";
import { buildPageHead } from "@/lib/head";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  head: () =>
    buildPageHead({
      title: "이용약관 - AIForens AI 판독기",
      description:
        "AIForens(aiforens.com) 무료 AI 판독 서비스의 이용 조건, 1차 확률 판독 결과의 면책 범위, 이용자 의무 및 저작권 안내입니다.",
      path: "/terms",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "AIForens 이용약관",
        url: `${SITE.origin}/terms`,
        inLanguage: "ko",
      },
    }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <SubPageLayout
      eyebrow="Terms of Service"
      title="이용약관"
      subtitle="시행일: 2026년 12월 21일 · AIForens(aiforens.com) 서비스 이용과 관련한 기본 조건과 책임 범위를 안내합니다."
    >
      <article className="space-y-6 rounded-2xl border border-line bg-card p-6 text-sm leading-relaxed text-ink shadow-sm">
        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-navy">제1조 (목적)</h2>
          <p className="text-muted">
            본 약관은 AIForens(이하 &ldquo;서비스&rdquo;, 도메인{" "}
            <span translate="no">{SITE.domain}</span>)가 제공하는 브라우저 기반 AI 글·대화·문서·이미지 1차 판독 도구 및 관련 가이드 콘텐츠의 이용 조건과 책임 사항을 규정함을 목적으로 합니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-navy">제2조 (서비스의 내용 및 무료 제공)</h2>
          <p className="text-muted">
            서비스는 이용자의 브라우저 안에서 텍스트 패턴과 파일 메타데이터를 분석하여 1차 참고 지표를 제공하는 무료 웹 도구입니다. 서비스 운영 유지를 위해 페이지 내에 Google AdSense 등 광고가 게재될 수 있습니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-navy">제3조 (판독 결과의 한계 및 면책)</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-muted">
            <li>
              서비스가 제공하는 점수와 신호는 통계적·휴리스틱 단서에 기반한 <strong>1차 참고 판독</strong>이며, 특정 콘텐츠의 AI 작성 여부나 진위를 100% 보증하지 않습니다.
            </li>
            <li>
              오탐(사람이 작성한 글을 AI로 분류) 및 미탐(AI가 작성한 글을 사람으로 분류)이 발생할 수 있습니다.
            </li>
            <li>
              이용자는 본 서비스의 판독 결과를 학교 징계·성적 평가, 채용·인사 결정, 명예훼손 판단, 법적 소송 등 중대한 의사결정의 단독 근거로 사용해서는 안 되며, 그로 인해 발생하는 직·간접적 손해에 대해 서비스 운영자는 책임을 지지 않습니다.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-navy">제4조 (이용자의 의무)</h2>
          <p className="text-muted">이용자는 서비스를 이용함에 있어 다음 행위를 하여서는 안 됩니다.</p>
          <ul className="list-disc space-y-1.5 pl-5 text-muted">
            <li>판독 결과를 과장하거나 확정적 사실인 것처럼 왜곡하여 타인의 명예를 훼손하거나 피해를 주는 행위</li>
            <li>자동화 스크립트·비정상 트래픽 등으로 서비스 인프라에 과도한 부하를 주거나 정상 운영을 방해하는 행위</li>
            <li>서비스의 가이드 콘텐츠 및 화면 구성을 무단 복제·재배포하여 상업적으로 이용하는 행위</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-navy">제5조 (지식재산권)</h2>
          <p className="text-muted">
            서비스가 제작한 UI 디자인, 판독 로직, 가이드 문서 및 텍스트 콘텐츠의 저작권은 서비스 운영자에게 있습니다. 이용자가 판독을 위해 입력한 텍스트와 파일의 권리는 해당 원권리자에게 그대로 귀속되며, 서비스는 이를 수집하거나 저장하지 않습니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-navy">제6조 (서비스 변경 및 중단)</h2>
          <p className="text-muted">
            서비스 운영자는 품질 개선, 기술적 점검, 호스팅 환경 변경 등의 사유로 서비스의 전부 또는 일부를 사전 예고 없이 수정하거나 일시 중단할 수 있습니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-navy">제7조 (문의처)</h2>
          <p className="text-muted">
            본 약관 및 서비스 이용과 관련한 문의는 이메일{" "}
            <a href={`mailto:${SITE.email}`} className="font-semibold text-ink underline" translate="no">
              {SITE.email}
            </a>
            로 보내 주시기 바랍니다.
          </p>
        </section>
      </article>
    </SubPageLayout>
  );
}
