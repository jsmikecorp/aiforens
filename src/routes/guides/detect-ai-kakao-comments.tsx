import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { SubPageLayout } from "@/components/site-layout";
import { buildPageHead } from "@/lib/head";
import { SITE } from "@/lib/site";

const TITLE = "카카오톡·커뮤니티 댓글 AI 작성·봇 판독 가이드: 대화 캡처 분석과 주의사항";
const DESC =
  "카카오톡 대화 내보내기와 커뮤니티 댓글을 판독할 때 이름·시간·좋아요 노이즈를 제거하는 이유, 화면 캡처 OCR 활용법, 단문 판독 시 주의사항을 안내합니다.";

export const Route = createFileRoute("/guides/detect-ai-kakao-comments")({
  head: () =>
    buildPageHead({
      title: `${TITLE} - AIForens`,
      description: DESC,
      path: "/guides/detect-ai-kakao-comments",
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
            mainEntityOfPage: `${SITE.origin}/guides/detect-ai-kakao-comments`,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "홈", item: `${SITE.origin}/` },
              { "@type": "ListItem", position: 2, name: "가이드", item: `${SITE.origin}/guides` },
              { "@type": "ListItem", position: 3, name: TITLE, item: `${SITE.origin}/guides/detect-ai-kakao-comments` },
            ],
          },
        ],
      },
    }),
  component: DetectAiKakaoCommentsPage,
});

function DetectAiKakaoCommentsPage() {
  return (
    <SubPageLayout
      eyebrow="대화 · 댓글 판독 가이드 · 2026-12-21"
      title={TITLE}
      subtitle="메신저 대화와 온라인 댓글은 일반 보고서와 구조가 완전히 다릅니다. 이름·시간·UI 문구를 그대로 넣으면 판독 결과가 왜곡되므로, 대화형 텍스트에 맞는 전처리와 해석 기준이 필요합니다."
    >
      <article className="space-y-8 rounded-2xl border border-line bg-card p-6 text-sm leading-relaxed text-ink shadow-sm sm:p-7">
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-navy">1. 댓글·카카오톡에서 AI 작성이나 봇을 의심하게 되는 패턴</h2>
          <p className="text-muted">
            최근 커뮤니티 댓글, 오픈채팅, 업무 메신저에서도 AI로 초안을 뽑아 그대로 붙여 넣거나 자동 댓글 봇을 돌리는 사례가 늘고 있습니다. 대표적인 신호는 다음과 같습니다.
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-muted">
            <li>
              <strong className="text-navy">대화 온도와 맞지 않는 교과서적 정리체:</strong> 짧은 일상 대화가 오가는 방에서 갑자기 &ldquo;결론적으로 다양한 측면에서 고려해 볼 수 있습니다&rdquo;처럼 보고서 문체가 등장합니다.
            </li>
            <li>
              <strong className="text-navy">질문을 그대로 되풀이하는 도입부:</strong> &ldquo;말씀하신 사안에 대해 정리해 드립니다&rdquo;, &ldquo;흥미로운 주제네요. 첫째… 둘째…&rdquo;처럼 전형적인 AI 응답 서두가 붙습니다.
            </li>
            <li>
              <strong className="text-navy">댓글마다 반복되는 동일 문장 구조:</strong> 여러 게시글에 달린 댓글을 모아 보면 핵심 주장만 바뀌고 문단 구성·어미·길이가 거의 똑같습니다.
            </li>
            <li>
              <strong className="text-navy">감정이나 현장 디테일이 빠진 중립 멘트:</strong> 구체적 경험 대신 누구에게나 통하는 무난한 칭찬·위로·요약 문장만 길게 늘어놓습니다.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-navy">2. 왜 이름·시간·&lsquo;좋아요&rsquo; 표시를 먼저 제거해야 할까요?</h2>
          <p className="text-muted">
            카카오톡 대화 내보내기나 커뮤니티 댓글을 그대로 복사하면 아래와 같은 시스템 문구가 본문보다 더 많이 섞입니다.
          </p>
          <div className="rounded-xl border border-line bg-subtle p-4 font-mono text-xs text-ink">
            <p className="text-muted">2026년 12월 21일 월요일</p>
            <p>[홍길동] [오후 2:15] 결론적으로, 다양한 측면에서 검토해 볼 필요가 있습니다.</p>
            <p className="text-muted">답글달기 · 좋아요 14 · 수정됨</p>
          </div>
          <p className="text-muted">
            이런 메타 문구가 문장 길이 계산과 반복도 분석에 그대로 들어가면 판독기가 사람의 말투가 아니라 메신저 UI 형식을 분석하게 됩니다. AIForens는 텍스트를 붙여 넣거나 화면 캡처를 읽을 때 날짜선, 시간(<span className="font-mono">[오후 2:15]</span>), 화자 표기, &ldquo;답글달기&rdquo;·&ldquo;좋아요&rdquo; 같은 노이즈를 자동으로 걷어내고 실제 발화 본문만 남깁니다.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-navy">3. 텍스트 복사 vs 화면 캡처(OCR), 언제 무엇을 쓰나요?</h2>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-line bg-subtle p-4">
              <h3 className="font-bold text-navy">텍스트 복사 붙여넣기 (권장)</h3>
              <p className="mt-1 text-muted">
                오타나 글자 깨짐이 전혀 없고 처리 속도가 즉각적입니다. 카카오톡 대화 내보내기(.txt)나 웹 댓글을 드래그해서 복사할 수 있다면 항상 텍스트 탭이 가장 정확합니다.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-subtle p-4">
              <h3 className="font-bold text-navy">화면 캡처 탭 (OCR)</h3>
              <p className="mt-1 text-muted">
                모바일 앱 스크린샷만 가지고 있거나 복사가 막힌 화면일 때 유용합니다. 브라우저 내 Tesseract.js가 글자를 읽은 뒤 본문만 추출하므로, 해상도가 선명하고 글자가 잘리지 않은 캡처를 올릴수록 정확도가 높아집니다.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-navy">4. 짧은 댓글 판독 시 반드시 알아야 할 3가지</h2>
          <ol className="space-y-2 text-muted">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
              <span>
                <strong className="text-navy">한 줄 댓글은 점수가 50 부근에 머뭅니다:</strong> 30~50자짜리 짧은 댓글은 사람과 AI를 구분할 통계 단서가 부족합니다. 점수가 50 근처라면 &ldquo;판단 유보&rdquo;로 해석하세요.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
              <span>
                <strong className="text-navy">동일 작성자의 발화를 여러 개 모아 확인하세요:</strong> 한 사람의 긴 메시지나 연속된 댓글 3~5개를 함께 넣으면 개별 단문보다 문체 패턴이 훨씬 또렷하게 드러납니다.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
              <span>
                <strong className="text-navy">특정 상대의 말만 따로 분리하세요:</strong> 여러 명이 섞인 단톡방 전체를 한꺼번에 넣으면 사람 말투와 AI 말투가 섞여 평균화됩니다. 확인하려는 화자의 발화만 추려 넣는 편이 정확합니다.
              </span>
            </li>
          </ol>
        </section>

        <section className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
          <p className="flex items-center gap-2 font-bold text-navy">
            <ShieldAlert className="size-4 text-caution" aria-hidden="true" />
            커뮤니티·메신저 공개 저격 주의사항
          </p>
          <p className="mt-1.5 text-ink">
            AI 판독 점수는 1차 참고 지표일 뿐 확정 증거가 아닙니다. 판독 화면 캡처만으로 특정 계정을 &ldquo;AI 봇&rdquo;이나 &ldquo;대필&rdquo;로 공개 단정하면 오탐으로 인한 분쟁이나 명예훼손 문제가 생길 수 있습니다. 항상 계정 활동 이력, 작성 간격, 맥락과 함께 종합적으로 판단하세요.
          </p>
        </section>
      </article>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-subtle p-5">
        <div className="space-y-1">
          <p className="font-bold text-navy">카톡 대화나 댓글을 바로 테스트해 보세요</p>
          <p className="text-xs text-muted">대화 내용과 캡처 이미지는 서버로 전송되지 않고 내 브라우저에서만 판독됩니다.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/guides/how-to-detect-ai-text"
            className="rounded-xl border border-line-strong bg-card px-4 py-2.5 text-sm font-bold text-navy hover:bg-page"
          >
            이전 가이드: AI 작성 글 판별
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
