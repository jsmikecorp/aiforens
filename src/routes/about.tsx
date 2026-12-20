import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, FileSearch, ShieldCheck, AlertTriangle } from "lucide-react";
import { SubPageLayout } from "@/components/site-layout";
import { buildPageHead } from "@/lib/head";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: "서비스 소개 · AI 판독 원리와 한계 - AIForens",
      description:
        "AIForens AI 판독기의 브라우저 내 로컬 분석 원리(텍스트·카카오톡·PDF·DOCX·OCR·이미지 메타데이터)와 1차 확률 판독의 한계 및 면책 기준을 안내합니다.",
      path: "/about",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "AIForens 서비스 소개",
        url: `${SITE.origin}/about`,
        inLanguage: "ko",
        isPartOf: { "@type": "WebSite", name: SITE.brand, url: `${SITE.origin}/` },
      },
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SubPageLayout
      eyebrow="About AIForens"
      title="서비스 소개 및 AI 판독 원리"
      subtitle="AIForens(aiforens.com)는 글, 댓글, 카카오톡 대화, 문서, 이미지를 서버로 전송하지 않고 브라우저 안에서 1차 판독하는 무료 웹 도구입니다."
    >
      <section className="space-y-3 rounded-2xl border border-line bg-card p-6 shadow-sm">
        <h2 className="flex items-center gap-2 text-xl font-extrabold text-navy">
          <FileSearch className="size-5 text-accent" aria-hidden="true" />
          어떻게 판독하나요?
        </h2>
        <p className="text-sm text-muted">
          AIForens는 하나의 숫자만 던져 주지 않고, 입력 유형에 따라 실제로 확인 가능한 언어·구조·파일 기록 단서를 나누어 보여 줍니다.
        </p>
        <div className="grid gap-3 pt-2 md:grid-cols-2">
          <article className="rounded-xl border border-line bg-subtle p-4">
            <h3 className="font-bold text-navy">1. 텍스트 · 댓글 · 카카오톡</h3>
            <p className="mt-1 text-sm text-muted">
              한국어·영어에서 AI 생성문에 자주 나타나는 정형 연결어와 정리 표현, 문장 길이 균일성, 반복 구조를 분석합니다. 카카오톡이나 댓글을 붙여 넣으면 날짜·시간·작성자 이름·답글/좋아요 표시를 먼저 제거한 뒤 본문만 판독합니다.
            </p>
          </article>
          <article className="rounded-xl border border-line bg-subtle p-4">
            <h3 className="font-bold text-navy">2. 문서 파일 (PDF · DOCX · TXT)</h3>
            <p className="mt-1 text-sm text-muted">
              브라우저 내에서 PDF와 DOCX 본문 텍스트와 함께 작성 도구·생성 프로그램 메타데이터를 읽습니다. 텍스트 층이 없는 스캔 PDF는 페이지를 이미지로 변환해 글자를 인식한 뒤 분석합니다.
            </p>
          </article>
          <article className="rounded-xl border border-line bg-subtle p-4">
            <h3 className="font-bold text-navy">3. 화면 캡처 (OCR)</h3>
            <p className="mt-1 text-sm text-muted">
              브라우저 내 광학 문자 인식(Tesseract.js 한·영 엔진)으로 캡처 이미지 속 글자를 추출한 뒤, 메신저 시간·UI 문구를 걸러내고 본문 문장을 판독합니다.
            </p>
          </article>
          <article className="rounded-xl border border-line bg-subtle p-4">
            <h3 className="font-bold text-navy">4. 이미지 · 그림 메타데이터</h3>
            <p className="mt-1 text-sm text-muted">
              EXIF, PNG 텍스트 청크(tEXt/iTXt), C2PA/JUMBF(Content Credentials) 표시 등 파일 내부에 실제로 남아 있는 생성 도구 기록과 카메라 제조사 정보를 확인합니다. 기록이 없으면 추측해서 모델명을 표시하지 않습니다.
            </p>
          </article>
        </div>
      </section>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-6 shadow-sm">
        <h2 className="flex items-center gap-2 text-xl font-extrabold text-navy">
          <ShieldCheck className="size-5 text-safe" aria-hidden="true" />
          브라우저 내 처리 원칙 (서버 미전송)
        </h2>
        <ul className="space-y-2 text-sm text-muted">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
            <span>입력한 텍스트, 붙여넣은 대화, 선택한 PDF·DOCX·이미지 파일은 AIForens 서버로 전송되거나 저장되지 않습니다.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
            <span>모든 파싱과 점수 계산은 사용자의 브라우저 메모리에서 실행되며, 페이지를 새로고침하거나 닫으면 즉시 사라집니다.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
            <span>화면 캡처나 스캔 PDF의 글자를 읽을 때만 OCR 언어 데이터를 브라우저로 내려받으며, 이 요청에도 사용자의 이미지는 포함되지 않습니다.</span>
          </li>
        </ul>
      </section>

      <section className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
        <h2 className="flex items-center gap-2 text-xl font-extrabold text-navy">
          <AlertTriangle className="size-5 text-caution" aria-hidden="true" />
          판독 한계 및 면책 원칙
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-ink">
          <li>
            <strong>1차 확률·단서 판독입니다:</strong> 어떤 AI 판독기도 100% 정확도를 보장할 수 없습니다. 사람이 격식체·보도자료 형식으로 쓴 글이 AI에 가깝게 나오거나, AI 초안을 사람이 많이 고친 글이 사람 글에 가깝게 나올 수 있습니다.
          </li>
          <li>
            <strong>짧은 글은 중립(50 부근)으로 보정합니다:</strong> 문장이 너무 짧아 통계적 단서가 부족하면 점수를 50 근처로 수렴시키며, 이는 단정할 수 없음을 뜻합니다.
          </li>
          <li>
            <strong>법적·징계 효력이 없습니다:</strong> 본 서비스의 결과는 검토 보조용 참고 자료일 뿐이며, 학교 표절 징계, 인사·채용 불이익, 법적 분쟁의 단독 증거로 사용해서는 안 됩니다.
          </li>
          <li>
            <strong>특정 AI 모델명을 문체로 추측하지 않습니다:</strong> ChatGPT·Claude 등 특정 제품명은 문서 속성이나 이미지 메타데이터에 실제로 기록되어 있을 때만 표시합니다.
          </li>
        </ul>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-card p-6 shadow-sm">
        <div className="space-y-1">
          <h2 className="text-lg font-extrabold text-navy">운영 및 문의</h2>
          <p className="text-sm text-muted">
            도메인: <span translate="no">{SITE.domain}</span> · 이메일:{" "}
            <a href={`mailto:${SITE.email}`} className="font-semibold text-ink underline" translate="no">
              {SITE.email}
            </a>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/guides"
            className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-subtle px-4 py-2.5 text-sm font-bold text-navy hover:bg-line/40"
          >
            판독 가이드 읽기
          </Link>
          <Link
            to="/"
            className="btn-fill inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-white"
          >
            AI 판독기 바로 쓰기
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </SubPageLayout>
  );
}
