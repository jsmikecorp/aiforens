import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { SubPageLayout } from "@/components/site-layout";
import { buildPageHead } from "@/lib/head";
import { GUIDES, SITE } from "@/lib/site";

export const Route = createFileRoute("/guides/")({
  head: () =>
    buildPageHead({
      title: "AI 판독 가이드 · AI 글·댓글·카톡 진위 판별법 - AIForens",
      description:
        "AI가 쓴 글과 카카오톡·커뮤니티 댓글을 판독할 때 확인해야 할 핵심 언어 신호, 전처리 방법, 오탐을 피하는 실전 기준을 정리한 AIForens 가이드 모음입니다.",
      path: "/guides",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "AIForens AI 판독 가이드",
        url: `${SITE.origin}/guides`,
        inLanguage: "ko",
      },
    }),
  component: GuidesIndexPage,
});

function GuidesIndexPage() {
  return (
    <SubPageLayout
      eyebrow="Guides"
      title="AI 판독 실전 가이드"
      subtitle="AI 판독 점수를 정확히 해석하고 오탐·미탐을 줄이기 위해 알아두어야 할 텍스트·메신저·댓글 판별 기준을 정리했습니다."
    >
      <div className="grid gap-4">
        {GUIDES.map((guide) => (
          <article key={guide.slug} className="rounded-2xl border border-line bg-card p-6 shadow-sm transition-colors hover:border-accent/40">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-accent">{guide.category}</span>
              <span className="inline-flex items-center gap-1 text-muted">
                <Clock className="size-3.5" aria-hidden="true" />
                {guide.readTime}
              </span>
              <span className="text-muted">· {guide.publishedAt}</span>
            </div>
            <h2 className="mt-2 text-xl font-extrabold text-navy">
              <Link to={guide.to} className="hover:text-accent">
                {guide.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm text-muted">{guide.description}</p>
            <div className="mt-4">
              <Link to={guide.to} className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline">
                <BookOpen className="size-4" aria-hidden="true" />
                가이드 전문 읽기
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-subtle p-5">
        <div>
          <h2 className="font-bold text-navy">직접 텍스트나 파일을 판독해 보고 싶으신가요?</h2>
          <p className="text-sm text-muted">회원가입 없이 브라우저 안에서 무료로 1차 판독을 실행할 수 있습니다.</p>
        </div>
        <Link to="/" className="btn-fill inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-white">
          AI 판독기 열기
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </section>
    </SubPageLayout>
  );
}
