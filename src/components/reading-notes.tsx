import { FAQ, SITE } from "@/lib/site";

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
        alternateName: ["AI 판독", "AI 판별", "AI 글 판독", "AI 이미지 판별"],
        url: `${SITE.origin}/`,
        email: SITE.email,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Web",
        inLanguage: "ko",
        isAccessibleForFree: true,
        keywords: SITE.keywords,
        offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
        description: SITE.description,
      },
      {
        "@type": "Organization",
        name: SITE.name,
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
