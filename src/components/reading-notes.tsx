import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";
import { FAQ, GUIDES, SITE } from "@/lib/site";

export function ReadingNotes() {
  return (
    <section id="principles" className="mt-8 space-y-8 rounded-2xl border border-line bg-card p-5 shadow-sm sm:p-6" aria-labelledby="notes-title">
      <div className="max-w-3xl space-y-3">
        <h2 id="notes-title" className="text-2xl font-extrabold text-navy">
          AI 판독과 AI 판별
        </h2>
        <p className="text-muted">
          AI 판독은 문장 길이, 반복되는 표현, 문서 속성, 이미지에 남은 기록을 읽는 일입니다. AI 판별은 그 단서로 사람 글에 가까운지, AI 글에 가까운지 1차로 나누어 보는 표시입니다. 법적 판별은 하지 않습니다.
        </p>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <article className="rounded-xl border border-line bg-subtle p-4">
          <h3 className="font-bold text-navy">댓글, 카카오톡, 채팅</h3>
          <p className="text-sm text-muted">게시글, 댓글, 카카오톡, 그 밖의 채팅을 붙여 넣습니다. 이름, 시간, 답글과 좋아요 표시는 본문에서 제거합니다.</p>
        </article>
        <article className="rounded-xl border border-line bg-subtle p-4">
          <h3 className="font-bold text-navy">문서</h3>
          <p className="text-sm text-muted">PDF, DOCX, TXT에서 글과 작성 프로그램 기록을 읽습니다. 스캔 문서처럼 글자 데이터가 없으면 페이지를 이미지로 다시 읽습니다.</p>
        </article>
        <article className="rounded-xl border border-line bg-subtle p-4">
          <h3 className="font-bold text-navy">화면과 이미지</h3>
          <p className="text-sm text-muted">화면 캡처는 글자를 읽고, 사진과 그림은 파일 안의 생성 기록을 봅니다. 기록이 없으면 없다고만 말합니다.</p>
        </article>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-2xl font-extrabold text-navy">
            <BookOpen className="size-5 text-accent" aria-hidden="true" />
            AI 판독 실전 가이드
          </h2>
          <Link to="/guides" className="inline-flex items-center gap-1 text-sm font-bold text-accent hover:underline">
            전체 가이드 보기
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              to={guide.to}
              className="group flex flex-col justify-between rounded-xl border border-line bg-subtle p-4 transition-colors hover:border-accent/50 hover:bg-accent-soft/40"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                  <span>{guide.category}</span>
                  <span>·</span>
                  <span className="text-muted">{guide.readTime}</span>
                </div>
                <h3 className="font-bold text-navy group-hover:text-accent">{guide.shortTitle}</h3>
                <p className="text-sm text-muted">{guide.description}</p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-accent">
                가이드 읽기
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div id="faq" className="space-y-3">
        <h2 className="text-2xl font-extrabold text-navy">자주 묻는 질문</h2>
        <div className="space-y-2">
          {FAQ.map((item) => (
            <details key={item.q} className="rounded-xl border border-line">
              <summary className="cursor-pointer px-4 py-3 font-bold text-navy">{item.q}</summary>
              <p className="border-t border-line px-4 py-3 text-sm text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function structuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: SITE.name,
        alternateName: ["AIForens", "AI 판독", "AI 판별", "AI 글 판별", "카톡 AI 판독", "AI 이미지 판별"],
        url: `${SITE.origin}/`,
        email: SITE.email,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Web",
        browserRequirements: "Requires JavaScript. Runs locally in browser.",
        inLanguage: "ko",
        isAccessibleForFree: true,
        keywords: SITE.keywords,
        offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
        description: SITE.description,
      },
      {
        "@type": "Organization",
        name: SITE.brand,
        alternateName: SITE.name,
        url: `${SITE.origin}/`,
        email: SITE.email,
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}
