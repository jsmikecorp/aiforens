import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ScanSearch } from "lucide-react";
import { SITE } from "@/lib/site";

export function SiteHeader({ isHome = false }: { isHome?: boolean }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-card/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <span className="brand-mark grid size-10 shrink-0 place-items-center rounded-xl text-white">
            <ScanSearch className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-lg font-extrabold tracking-tight text-navy" translate="no">
                AI 판독기
              </p>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-bold text-safe">
                브라우저 안에서만 판독
              </span>
            </div>
            <p className="text-xs text-muted">단정이 아닌, 문장과 파일 기록으로 하는 1차 판독</p>
          </div>
        </Link>
        <nav className="flex flex-wrap gap-2" aria-label="주요 메뉴">
          {isHome ? (
            <>
              <a href="#principles" className="rounded-xl border border-line-strong bg-card px-3 py-2 text-sm font-semibold text-navy hover:bg-subtle">
                판독 방법
              </a>
              <Link to="/guides" className="rounded-xl border border-line-strong bg-card px-3 py-2 text-sm font-semibold text-navy hover:bg-subtle">
                가이드
              </Link>
              <a href="#faq" className="rounded-xl border border-line-strong bg-card px-3 py-2 text-sm font-semibold text-navy hover:bg-subtle">
                자주 묻는 질문
              </a>
              <Link to="/about" className="rounded-xl border border-line-strong bg-card px-3 py-2 text-sm font-semibold text-navy hover:bg-subtle">
                소개
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 rounded-xl border border-accent/30 bg-accent-soft px-3 py-2 text-sm font-bold text-accent hover:bg-emerald-100/70"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                판독기 홈
              </Link>
              <Link to="/guides" className="rounded-xl border border-line-strong bg-card px-3 py-2 text-sm font-semibold text-navy hover:bg-subtle">
                가이드
              </Link>
              <Link to="/about" className="rounded-xl border border-line-strong bg-card px-3 py-2 text-sm font-semibold text-navy hover:bg-subtle">
                소개
              </Link>
              <Link to="/contact" className="rounded-xl border border-line-strong bg-card px-3 py-2 text-sm font-semibold text-navy hover:bg-subtle">
                문의
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-8 space-y-4 border-t border-line pt-6 text-sm text-muted">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p>
          <span className="font-bold text-navy" translate="no">
            {SITE.brand}
          </span>
          {" · "}
          <span translate="no">{SITE.domain}</span>
          {" · "}
          <a className="font-semibold text-ink underline" href={`mailto:${SITE.email}`} translate="no">
            {SITE.email}
          </a>
        </p>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-2" aria-label="사이트 정책 및 안내">
          <Link to="/about" className="font-semibold text-ink hover:text-accent hover:underline">
            서비스 소개
          </Link>
          <Link to="/guides" className="font-semibold text-ink hover:text-accent hover:underline">
            판독 가이드
          </Link>
          <Link to="/privacy" className="font-semibold text-ink hover:text-accent hover:underline">
            개인정보처리방침
          </Link>
          <Link to="/terms" className="font-semibold text-ink hover:text-accent hover:underline">
            이용약관
          </Link>
          <Link to="/contact" className="font-semibold text-ink hover:text-accent hover:underline">
            문의
          </Link>
        </nav>
      </div>
      <p className="text-xs text-muted">
        결과는 문장 패턴과 파일 기록을 종합한 1차 참고 판독입니다. 학교 처벌, 채용 심사, 법적 판별의 단독 증거로 사용할 수 없습니다.
      </p>
    </footer>
  );
}

export function SubPageLayout({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-page">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl px-4 py-8 pb-12">
        <div className="mb-6 space-y-2">
          <p className="text-xs font-bold tracking-wide text-accent uppercase">{eyebrow}</p>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">{title}</h1>
          <p className="text-sm text-muted sm:text-base">{subtitle}</p>
        </div>
        <div className="space-y-6">{children}</div>
        <SiteFooter />
      </main>
    </div>
  );
}
