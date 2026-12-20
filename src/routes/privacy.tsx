import { createFileRoute } from "@tanstack/react-router";
import { SubPageLayout } from "@/components/site-layout";
import { buildPageHead } from "@/lib/head";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () =>
    buildPageHead({
      title: "개인정보처리방침 - AIForens AI 판독기",
      description:
        "AIForens(aiforens.com)의 입력 텍스트·파일 서버 미전송 원칙, OCR 리소스 요청, Google AdSense 광고 쿠키, 문의 정보 처리 및 보호 기준을 안내합니다.",
      path: "/privacy",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "AIForens 개인정보처리방침",
        url: `${SITE.origin}/privacy`,
        inLanguage: "ko",
      },
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <SubPageLayout
      eyebrow="Privacy Policy"
      title="개인정보처리방침"
      subtitle="시행일: 2026년 12월 21일 · AIForens(aiforens.com)는 이용자의 입력 데이터를 서버로 수집하지 않는 로컬 판독 원칙을 따릅니다."
    >
      <article className="space-y-6 rounded-2xl border border-line bg-card p-6 text-sm leading-relaxed text-ink shadow-sm">
        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-navy">1. 판독 입력 데이터 처리 방식 (서버 미전송)</h2>
          <p className="text-muted">
            AIForens는 별도의 회원가입이나 로그인 없이 이용할 수 있습니다. 이용자가 AI 판독기에 입력하거나 붙여 넣은 텍스트, 카카오톡·댓글 대화 내용, 업로드한 문서(PDF, DOCX, TXT) 및 이미지 파일은{" "}
            <strong className="text-navy">AIForens 서버로 전송되거나 데이터베이스에 저장되지 않습니다.</strong> 모든 텍스트 분석, 문서 파싱, 이미지 메타데이터 추출은 이용자의 웹 브라우저 내부 메모리에서만 수행되며, 페이지를 새로고침하거나 탭을 닫으면 즉시 삭제됩니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-navy">2. 화면 캡처 및 스캔 문서 OCR 시 외부 리소스 다운로드</h2>
          <p className="text-muted">
            이용자가 &apos;화면 캡처&apos; 탭을 사용하거나 텍스트 데이터가 없는 스캔 PDF를 분석할 때, 브라우저 내 OCR 엔진(Tesseract.js)이 한국어·영어 문자 인식용 언어 학습 데이터를 외부 CDN에서 내려받을 수 있습니다. 이 과정은 언어 모델 파일을 브라우저로 받아오는 단방향 요청이며, 이용자의 이미지 파일이나 추출된 문장은 외부 서버로 전송되지 않습니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-navy">3. 광고 게재 및 쿠키 사용 (Google AdSense)</h2>
          <p className="text-muted">
            본 사이트는 무료 서비스 운영을 위해 Google AdSense 광고를 게재할 수 있습니다. Google을 포함한 제3자 광고 사업자는 쿠키(Cookie)를 사용하여 이용자의 본 사이트 또는 다른 웹사이트 이전 방문 기록을 바탕으로 맞춤형 광고를 제공할 수 있습니다.
          </p>
          <ul className="list-disc space-y-1 pl-5 text-muted">
            <li>
              이용자는{" "}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent underline"
              >
                Google 광고 설정
              </a>
              에서 맞춤형 광고 사용을 해제할 수 있습니다.
            </li>
            <li>
              또한 이용자의 웹 브라우저 설정에서 쿠키 저장을 거부하거나 기존 쿠키를 삭제할 수 있습니다.
            </li>
            <li>
              Google의 파트너 사이트 데이터 사용 방식은{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent underline"
              >
                Google 개인정보처리방침 및 약관
              </a>
              에서 확인할 수 있습니다.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-navy">4. 호스팅 접속 로그</h2>
          <p className="text-muted">
            웹사이트 제공에 사용되는 호스팅 인프라(Netlify) 수준에서 서비스 안정성 유지, 보안 위협 탐지, 오류 진단을 위해 접속 IP 주소, 브라우저 정보(User-Agent), 요청 경로 및 시각 등 일반적인 웹 서버 접속 로그가 일시적으로 처리될 수 있습니다. 이 로그에는 이용자가 판독기에 입력한 텍스트나 파일 내용이 포함되지 않습니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-navy">5. 이메일 문의 시 개인정보 처리</h2>
          <p className="text-muted">
            이용자가 운영 이메일(
            <a href={`mailto:${SITE.email}`} className="font-semibold text-ink underline" translate="no">
              {SITE.email}
            </a>
            )로 문의를 보내는 경우, 문의 확인 및 회신 목적에 한해 발신자 이메일 주소와 문의 본문을 확인합니다. 수집된 문의 정보는 제3자에게 제공하지 않으며, 문의 처리 및 분쟁 대응 목적이 달성된 후 지체 없이 파기합니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-navy">6. 방침 변경 및 문의처</h2>
          <p className="text-muted">
            법령이나 서비스 기능 변경에 따라 본 개인정보처리방침이 수정될 수 있으며, 변경 시 본 페이지에 시행일과 함께 공지합니다. 개인정보 보호 관련 문의는{" "}
            <a href={`mailto:${SITE.email}`} className="font-semibold text-ink underline" translate="no">
              {SITE.email}
            </a>
            로 연락해 주세요.
          </p>
        </section>
      </article>
    </SubPageLayout>
  );
}
