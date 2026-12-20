import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, MessageSquareWarning, Bug, ShieldQuestion, Handshake } from "lucide-react";
import { SubPageLayout } from "@/components/site-layout";
import { buildPageHead } from "@/lib/head";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () =>
    buildPageHead({
      title: "문의 안내 - AIForens AI 판독기",
      description:
        "AIForens(aiforens.com) 오탐·미탐 제보, 기능 개선 요청, 오류 신고, 개인정보 및 제휴 문의를 위한 공식 이메일 연락처를 안내합니다.",
      path: "/contact",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "AIForens 문의 안내",
        url: `${SITE.origin}/contact`,
        inLanguage: "ko",
      },
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SubPageLayout
      eyebrow="Contact"
      title="문의 안내"
      subtitle="오탐·미탐 제보, 오류 신고, 정책 문의, 제휴 제안 등 AIForens 운영팀에 전달할 내용이 있다면 아래 이메일로 연락해 주세요."
    >
      <section className="rounded-2xl border border-accent/30 bg-card p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold tracking-wide text-accent uppercase">공식 운영 이메일</p>
            <p className="text-xl font-extrabold text-navy" translate="no">
              {SITE.email}
            </p>
            <p className="text-sm text-muted">접수된 문의는 확인 후 순차적으로 회신드립니다.</p>
          </div>
          <a
            href={`mailto:${SITE.email}?subject=[AIForens%20문의]`}
            className="btn-fill inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white"
          >
            <Mail className="size-4" aria-hidden="true" />
            이메일 보내기
          </a>
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-2">
        <article className="rounded-2xl border border-line bg-card p-5 shadow-sm">
          <h2 className="flex items-center gap-2 font-bold text-navy">
            <MessageSquareWarning className="size-4 text-accent" aria-hidden="true" />
            오탐·미탐 및 판독 개선 제보
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            특정 문서 형식(PDF/DOCX)이나 메신저 내보내기 포맷에서 전처리가 어색한 경우, 상황 설명을 보내 주시면 판독 규칙 개선에 참고합니다.
          </p>
        </article>
        <article className="rounded-2xl border border-line bg-card p-5 shadow-sm">
          <h2 className="flex items-center gap-2 font-bold text-navy">
            <Bug className="size-4 text-accent" aria-hidden="true" />
            접속 및 브라우저 오류 신고
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            사용 중인 기기·브라우저(Chrome, Safari 등)와 오류 메시지를 함께 알려 주시면 빠르게 재현하고 수정할 수 있습니다.
          </p>
        </article>
        <article className="rounded-2xl border border-line bg-card p-5 shadow-sm">
          <h2 className="flex items-center gap-2 font-bold text-navy">
            <ShieldQuestion className="size-4 text-accent" aria-hidden="true" />
            개인정보 · 저작권 · 정책 문의
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            개인정보처리방침, 이용약관, 광고 표시, 콘텐츠 권리 관련 문의는 제목에 [정책 문의]를 붙여 보내 주세요.
          </p>
        </article>
        <article className="rounded-2xl border border-line bg-card p-5 shadow-sm">
          <h2 className="flex items-center gap-2 font-bold text-navy">
            <Handshake className="size-4 text-accent" aria-hidden="true" />
            제휴 및 기타 제안
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            교육·미디어 협업, 기능 제안, 기타 운영 관련 제안도 이메일로 편하게 전달해 주세요.
          </p>
        </article>
      </section>

      <section className="rounded-2xl border border-line bg-subtle p-5 text-sm text-muted">
        <p className="font-bold text-navy">문의 전 확인해 주세요</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>개인정보 보호를 위해 타인의 실명, 연락처, 주민등록번호, 기밀 문서 원본 파일은 이메일에 첨부하지 마세요.</li>
          <li>
            자주 묻는 질문은{" "}
            <Link to="/" hash="faq" className="font-semibold text-accent underline">
              홈 화면 FAQ
            </Link>
            와{" "}
            <Link to="/about" className="font-semibold text-accent underline">
              서비스 소개
            </Link>
            에서 바로 확인하실 수 있습니다.
          </li>
        </ul>
      </section>
    </SubPageLayout>
  );
}
