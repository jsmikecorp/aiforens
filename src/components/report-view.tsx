import type { Reliability, Report } from "@/lib/detect/types";

const LEAN_LABEL = { ai: "AI에 가까움", human: "사람 글에 가까움", none: "중립" } as const;

function reliabilityWord(value: Reliability): string {
  if (value === "보통") return "중간";
  return value;
}

function gaugeColor(score: number): string {
  if (score >= 68) return "var(--color-danger)";
  if (score <= 42) return "var(--color-safe)";
  return "var(--color-caution)";
}

export function ReportView({ report }: { report: Report }) {
  const arc = 282.74;
  const offset = arc - (report.score / 100) * arc;
  const color = gaugeColor(report.score);

  async function copySummary() {
    const lines = [
      `AIForens AI 판독 요약`,
      `${report.headline} · ${report.score}%`,
      report.detail,
      ...report.signals.map((signal) => `- ${signal.title}: ${signal.detail}`),
      "이 결과는 1차 판독이며 법적 판별이 아닙니다.",
      "https://aiforens.com",
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
    } catch {
      /* 복사 권한이 없으면 조용히 둡니다. */
    }
  }

  return (
    <section className="mt-6 space-y-4" aria-live="polite">
      <div className="grid gap-4 lg:grid-cols-[5fr_7fr]">
        <article className="rounded-2xl border border-line bg-card p-5 shadow-sm">
          <h2 className="text-base font-extrabold text-navy">AI 판독 결과</h2>
          <div className="relative mx-auto mt-2 h-36 w-60">
            <svg viewBox="0 0 220 120" className="h-full w-full" role="img" aria-label={`AI가 만들었을 가능성 ${report.score}%`}>
              <path d="M20 110 A90 90 0 0 1 200 110" fill="none" stroke="#e2e8f0" strokeWidth="14" strokeLinecap="round" />
              <path
                d="M20 110 A90 90 0 0 1 200 110"
                fill="none"
                stroke={color}
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={arc}
                strokeDashoffset={offset}
              />
            </svg>
            <p className="absolute inset-x-0 bottom-0 text-center text-4xl font-extrabold tabular-nums text-navy">{report.score}%</p>
          </div>
          <p className="mt-2 text-center text-sm font-bold" style={{ color }}>
            {report.headline}
          </p>
          <p className="mt-3 rounded-lg bg-subtle px-3 py-2 text-center text-xs text-muted">
            {report.kindLabel} · {report.metaLines.join(" · ")}. 100%여도 확정은 아닙니다.
          </p>
        </article>

        <article className="rounded-2xl border border-line bg-card p-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-base font-extrabold text-navy">파일에 남은 이름</h2>
            <button type="button" className="rounded-lg border border-line-strong px-3 py-1.5 text-xs font-semibold" onClick={() => void copySummary()}>
              요약 복사
            </button>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">{report.detail}</p>
          {report.models.length ? (
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {report.models.map((model) => (
                <li key={`${model.name}-${model.basis}`} className="flex items-baseline justify-between gap-3 py-3 text-sm">
                  <span className="font-bold" translate="no">
                    {model.name}
                  </span>
                  <span className="text-muted">{model.basis}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-xl bg-subtle px-3 py-3 text-sm text-muted">{report.modelNote}</p>
          )}
          {report.models.length ? <p className="mt-2 text-xs text-muted">{report.modelNote}</p> : null}
        </article>
      </div>

      <article className="rounded-2xl border border-line bg-card p-5 shadow-sm">
        <h2 className="text-base font-extrabold text-navy">판독에 쓴 단서</h2>
        {report.signals.length ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {report.signals.map((signal) => (
              <li key={signal.id} className="rounded-xl border border-line bg-subtle p-3">
                <p className="text-xs text-muted">
                  {LEAN_LABEL[signal.lean]} · 신뢰도 {reliabilityWord(signal.reliability)}
                </p>
                <p className="mt-1 font-bold text-navy">{signal.title}</p>
                <p className="mt-1 text-sm text-muted">{signal.detail}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-muted">판독할 단서가 적습니다.</p>
        )}
      </article>

      {report.spans.some((span) => span.text.trim()) ? (
        <article className="rounded-2xl border border-line bg-card p-5 shadow-sm">
          <h2 className="text-base font-extrabold text-navy">표시한 문장</h2>
          <p className="mt-1 text-xs text-muted">붉은 표시는 AI 글에 자주 나오는 표현이 있는 문장입니다.</p>
          <div className="mt-4 rounded-xl border border-line bg-subtle p-4 text-sm leading-8 whitespace-pre-wrap">
            {report.spans.map((span, index) =>
              span.flagged ? (
                <mark key={`${index}-${span.text.slice(0, 12)}`} title={span.note}>
                  {span.text}
                </mark>
              ) : (
                <span key={`${index}-${span.text.slice(0, 12)}`}>{span.text}</span>
              ),
            )}
          </div>
        </article>
      ) : null}

      {report.warnings.length ? (
        <ul className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-caution">
          {report.warnings.map((warning) => (
            <li key={warning}>{warning}</li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
