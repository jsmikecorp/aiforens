import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { SubPageLayout } from "@/components/site-layout";
import { buildPageHead } from "@/lib/head";
import { SITE } from "@/lib/site";

const TITLE = "AI 생성 이미지·그림·화면 캡처 판별 가이드: 메타데이터와 시각 단서 7가지";
const DESC =
  "AI가 만든 사진·일러스트·화면 캡처를 판별할 때 EXIF·PNG 텍스트 청크·C2PA 메타데이터 확인법과 배경·글자·조명 등 7가지 실전 체크리스트를 정리합니다.";

export const Route = createFileRoute("/guides/detect-ai-images")({
  head: () =>
    buildPageHead({
      title: `${TITLE} - AIForens`,
      description: DESC,
      path: "/guides/detect-ai-images",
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
            mainEntityOfPage: `${SITE.origin}/guides/detect-ai-images`,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "홈", item: `${SITE.origin}/` },
              { "@type": "ListItem", position: 2, name: "가이드", item: `${SITE.origin}/guides` },
              { "@type": "ListItem", position: 3, name: TITLE, item: `${SITE.origin}/guides/detect-ai-images` },
            ],
          },
        ],
      },
    }),
  component: DetectAiImagesPage,
});

function DetectAiImagesPage() {
  return (
    <SubPageLayout
      eyebrow="이미지 판독 가이드 · 2026-12-21"
      title={TITLE}
      subtitle="최신 이미지 생성 모델은 손가락이나 얼굴 왜곡을 크게 줄였기 때문에 겉모습만으로 AI 그림을 구분하기 어렵습니다. 파일 내부 메타데이터와 시각적 단서를 함께 확인하는 7가지 실전 기준을 정리했습니다."
    >
      <article className="space-y-8 rounded-2xl border border-line bg-card p-6 text-sm leading-relaxed text-ink shadow-sm sm:p-7">
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-navy">1. 가장 먼저 볼 단서: 파일 메타데이터 (EXIF · PNG 청크 · C2PA)</h2>
          <p>
            원본 이미지 파일에는 카메라 기종, 촬영 시각, 편집 소프트웨어, 또는 생성 도구가 남긴 기록이 들어 있을 수 있습니다.
            <strong>AIForens</strong>는 이미지를 외부 서버로 전송하지 않고 브라우저 안에서 파일 헤더와 EXIF·XMP·PNG 텍스트 정보를 직접 읽습니다.
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-muted">
            <li><strong className="text-ink">생성 도구 흔적:</strong> 일부 도구는 PNG 파라미터나 XMP 필드에 생성 소프트웨어·프롬프트·C2PA 서명을 남깁니다.</li>
            <li><strong className="text-ink">카메라 EXIF 부재 주의:</strong> 카카오톡·메신저·SNS를 거친 사진은 메타데이터가 자동 삭제되므로, EXIF가 없다는 이유만으로 AI 이미지라고 단정하면 안 됩니다.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-navy">2. 눈으로 교차 검증할 시각 단서 6가지</h2>
          <ol className="list-decimal space-y-2 pl-5 text-muted">
            <li><strong className="text-ink">간판·라벨·작은 한글 텍스트:</strong> 배경의 메뉴판, 책 제목, 상표 문구가 획이 뭉개지거나 의미 없는 조합으로 섞여 있는지 확인합니다.</li>
            <li><strong className="text-ink">조명 방향과 그림자 일치 여부:</strong> 인물에 닿는 광원 방향과 바닥·벽면 그림자 방향이 어긋나는지 살핍니다.</li>
            <li><strong className="text-ink">안경테·귀걸이·단추 등 좌우 대칭 소품:</strong> 양쪽 안경다리 모양이나 셔츠 단추 간격, 시계 바늘 구조가 부자연스럽게 변형되는 경우가 많습니다.</li>
            <li><strong className="text-ink">피부·옷감의 과도한 균일 질감:</strong> 확대했을 때 모공·잔주름·직물 패턴이 일정한 플라스틱 광택처럼 매끄럽게 반복되는지 확인합니다.</li>
            <li><strong className="text-ink">반사면(거울·유리·물웅덩이):</strong> 피사체와 반사된 상의 각도·색상·배치가 맞지 않는 오류가 자주 남습니다.</li>
            <li><strong className="text-ink">배경 직선의 연속성:</strong> 인물의 어깨나 머리 뒤로 지나가는 창틀·난간·타일 선이 반대편에서 어긋나는지 점검합니다.</li>
          </ol>
        </section>

        <section className="space-y-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-amber-900">
            <AlertTriangle className="size-4 shrink-0" aria-hidden="true" />
            화면 캡처(스크린샷) 판독 시 꼭 알아둘 주의사항
          </h2>
          <p className="text-amber-950/90">
            웹페이지나 메신저를 캡처한 이미지는 원본 사진의 메타데이터가 모두 사라지고 화면 해상도에 맞춰 재압축됩니다.
            글자가 중심인 캡처(카톡·댓글·문서 촬영)는 이미지 진위 점수보다 <strong>OCR 텍스트 추출 후 문체 판독</strong> 결과를 중심으로 해석하는 것이 정확합니다.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-navy">
            <CheckCircle2 className="size-4 shrink-0 text-accent" aria-hidden="true" />
            실전 판독 체크리스트
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-muted">
            <li>가능하면 메신저 압축본 대신 원본 파일(JPEG/PNG/WEBP)로 1차 검사를 진행하세요.</li>
            <li>판독 점수는 1차 참고 지표로 활용하고, 중요한 사실 확인은 출처 역검색과 원본 맥락 확인을 병행하세요.</li>
          </ul>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <Link to="/guides/detect-ai-pdf-assignments" className="text-sm font-bold text-accent hover:underline">
            다음 가이드: 과제·자소서·PDF AI 점검 가이드 →
          </Link>
          <Link to="/" className="btn-fill inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-white">
            이미지·파일 지금 판독하기
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </SubPageLayout>
  );
}
