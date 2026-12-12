import { useEffect, useRef, useState, type ClipboardEvent, type DragEvent } from "react";
import { Camera, FileText, ImageIcon, ScanSearch } from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { ReadingNotes } from "@/components/reading-notes";
import { ReportView } from "@/components/report-view";
import { ScanStage } from "@/components/scan-stage";
import { inspectFile, type LoadedFile } from "@/lib/detect/browser";
import { buildReport } from "@/lib/detect/report";
import { SAMPLE_AI, SAMPLE_HUMAN } from "@/lib/detect/samples";
import { SITE } from "@/lib/site";
import type { Report } from "@/lib/detect/types";

type Tab = "text" | "doc" | "ocr" | "image";

const TABS: { id: Tab; label: string }[] = [
  { id: "text", label: "텍스트 · 대화 · 댓글" },
  { id: "doc", label: "문서 파일" },
  { id: "ocr", label: "화면 캡처" },
  { id: "image", label: "이미지 · 그림" },
];

const MESSENGER = `2026년 12월 12일 토요일
[김민수] [오후 3:12] 방금 받은 제안서 읽어봤는데 문장이 너무 일정하지 않아?
[박지영] [오후 3:13] 어느 부분이 어색해?
[김민수] [오후 3:14] 결론적으로, 다양한 측면에서 같은 말이 문단마다 반복돼.
[박지영] [오후 3:15] 초안을 기계가 쓰고 사람이 고치지 않았을 수도 있겠다. 일정부터 보자.
답글달기 좋아요 12 수정됨`;

type DraftFile = { file: File; url?: string };

export function Workbench() {
  const [tab, setTab] = useState<Tab>("text");
  const [text, setText] = useState("");
  const [draft, setDraft] = useState<DraftFile | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [report, setReport] = useState<Report | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [over, setOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const urlRef = useRef<string | null>(null);
  const runRef = useRef(0);
  const skipRef = useRef(false);

  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key === "Enter") void analyze(tab === "ocr");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function rememberUrl(next: string | null) {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = next;
    setPreviewUrl(next);
  }

  function takeFile(file: File | null) {
    setError("");
    setReport(null);
    if (!file) {
      setDraft(null);
      rememberUrl(null);
      return;
    }
    const url = file.type.startsWith("image/") ? URL.createObjectURL(file) : null;
    setDraft({ file, url: url ?? undefined });
    rememberUrl(url);
  }

  function switchTab(next: Tab) {
    setTab(next);
    setError("");
    setOver(false);
    if (next === "text") takeFile(null);
  }

  async function analyze(forceOcr = false) {
    if (busy) return;
    const usingFile = tab !== "text";
    if (usingFile && !draft) return;
    if (!usingFile && !text.trim()) return;
    const id = ++runRef.current;
    skipRef.current = false;
    const started = performance.now();
    setBusy(true);
    setError("");
    setReport(null);
    setStatus(usingFile ? "파일을 읽는 중입니다" : "글을 나누는 중입니다");
    try {
      let loaded: LoadedFile | null = null;
      if (usingFile && draft) {
        loaded = await inspectFile(draft.file, {
          forceOcr: forceOcr || tab === "ocr",
          onStatus: (message) => {
            if (id === runRef.current) setStatus(message);
          },
        });
        if (id !== runRef.current) return;
        if (loaded.imageUrl) rememberUrl(loaded.imageUrl);
      }
      const body = loaded?.text?.trim() ? loaded.text : text;
      const kind = loaded?.kind ?? "text";
      const next = buildReport({
        subject: loaded?.filename || "붙여 넣은 글",
        passage: body,
        fields: loaded?.fields ?? [],
        warnings: loaded?.warnings ?? [],
        kind,
      });
      let left = Math.max(0, 5000 - (performance.now() - started));
      while (left > 0 && !skipRef.current && id === runRef.current) {
        const slice = Math.min(80, left);
        await new Promise((resolve) => setTimeout(resolve, slice));
        left -= slice;
      }
      if (id !== runRef.current) return;
      setReport(next);
      setStatus("");
    } catch (err) {
      if (id !== runRef.current) return;
      setReport(null);
      setStatus("");
      setError(err instanceof Error ? err.message : "판독하지 못했습니다.");
    } finally {
      if (id === runRef.current) setBusy(false);
    }
  }

  function onPaste(event: ClipboardEvent) {
    const file = [...event.clipboardData.files].find((item) => item.type.startsWith("image/"));
    if (!file) return;
    event.preventDefault();
    setTab(tab === "image" ? "image" : "ocr");
    takeFile(file);
  }

  function onDrop(event: DragEvent) {
    event.preventDefault();
    setOver(false);
    const file = event.dataTransfer.files[0];
    if (!file) return;
    if (tab === "text") setTab(file.type.startsWith("image/") ? "ocr" : "doc");
    takeFile(file);
  }

  const canRun = !busy && (tab === "text" ? text.trim().length > 0 : !!draft);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div onPaste={onPaste}>
      <header className="sticky top-0 z-20 border-b border-line bg-card/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="brand-mark grid size-10 shrink-0 place-items-center rounded-xl text-white">
              <ScanSearch className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-lg font-extrabold tracking-tight text-navy" translate="no">
                  AIForens
                </p>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-bold text-safe">
                  브라우저 안에서만 판독
                </span>
              </div>
              <p className="text-xs text-muted">단정이 아닌, 문장과 파일 기록으로 하는 1차 판독</p>
            </div>
          </div>
          <nav className="flex flex-wrap gap-2" aria-label="주요 메뉴">
            <a href="#principles" className="rounded-xl border border-line-strong bg-card px-3 py-2 text-sm font-semibold">
              판독 방법
            </a>
            <a href="#faq" className="rounded-xl border border-line-strong bg-card px-3 py-2 text-sm font-semibold">
              자주 묻는 질문
            </a>
          </nav>
        </div>
      </header>

      <div className="mx-auto w-full max-w-6xl px-4 pb-10">
        <AdSlot place="top" />
        <section className="py-4 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            <span translate="no">AIForens</span> 무료 AI 글·문서·이미지 판독
          </h1>
          <p className="mx-auto mt-2 max-w-3xl text-sm text-muted sm:text-base">
            댓글, 카카오톡, 채팅, PDF, 화면 캡처, 이미지가 AI로 만들어졌는지 이 브라우저에서 판독하고 판별합니다. 서버로 보내지 않고, 맞다 또는 틀리다로 확정하지 않습니다.
          </p>
        </section>

        <section className="overflow-hidden rounded-2xl border border-line bg-card shadow-sm">
          <div className="grid grid-cols-2 border-b border-line bg-subtle md:grid-cols-4" role="tablist">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                className={`border-b-[3px] px-3 py-3 text-sm font-semibold ${
                  tab === item.id ? "border-accent bg-card text-accent" : "border-transparent text-muted"
                }`}
                onClick={() => switchTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="p-4 sm:p-5">
            {tab === "text" ? (
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className="rounded-lg border border-line-strong px-3 py-1.5 text-xs font-semibold" onClick={() => setText(SAMPLE_AI)}>
                      AI 글 예시
                    </button>
                    <button type="button" className="rounded-lg border border-line-strong px-3 py-1.5 text-xs font-semibold" onClick={() => setText(SAMPLE_HUMAN)}>
                      사람 글 예시
                    </button>
                    <button type="button" className="rounded-lg border border-line-strong px-3 py-1.5 text-xs font-semibold" onClick={() => setText(MESSENGER)}>
                      카카오톡 · 댓글 예시
                    </button>
                  </div>
                </div>
                <label className="sr-only" htmlFor="passage">
                  판독할 글
                </label>
                <textarea
                  id="passage"
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  placeholder="게시글, 댓글, 카카오톡, 채팅을 붙여 넣으세요. 화면 캡처는 Ctrl+V로 넣을 수 있습니다."
                  className="min-h-44 w-full resize-y rounded-xl border border-line-strong bg-card p-3 text-sm leading-relaxed"
                />
                <p className="mt-2 text-xs font-semibold text-muted">
                  {text.trim().length.toLocaleString()}자 · {words.toLocaleString()}단어 · 이름, 시간, 답글, 좋아요 표시는 본문에서 제거합니다.
                </p>
              </div>
            ) : (
              <div>
                <button
                  type="button"
                  className={`w-full rounded-2xl border-2 border-dashed px-4 py-10 text-center ${over ? "border-accent bg-accent-soft" : "border-line-strong bg-subtle"}`}
                  onClick={() => inputRef.current?.click()}
                  onDragOver={(event) => {
                    event.preventDefault();
                    setOver(true);
                  }}
                  onDragLeave={() => setOver(false)}
                  onDrop={onDrop}
                >
                  {tab === "doc" ? <FileText className="mx-auto size-8 text-accent" /> : null}
                  {tab === "ocr" ? <Camera className="mx-auto size-8 text-accent" /> : null}
                  {tab === "image" ? <ImageIcon className="mx-auto size-8 text-accent" /> : null}
                  <p className="mt-2 font-bold text-navy">
                    {tab === "doc" ? "PDF, DOCX, TXT를 끌어다 놓거나 선택하세요" : "이미지를 끌어다 놓거나 Ctrl+V로 붙여 넣으세요"}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {tab === "ocr"
                      ? "화면 속 글자를 읽은 뒤, 댓글과 카카오톡의 시간 표시를 제거하고 본문만 판독합니다."
                      : tab === "image"
                        ? "파일 안에 남은 이름만 봅니다. 이름이 없으면 AI 모델 이름을 판별하지 않습니다."
                        : "문서 글과 작성 프로그램 기록을 이 브라우저에서 읽습니다."}
                  </p>
                </button>
                <input
                  ref={inputRef}
                  type="file"
                  className="sr-only"
                  accept={tab === "doc" ? ".pdf,.docx,.txt,.md,application/pdf" : "image/*"}
                  onChange={(event) => takeFile(event.target.files?.[0] ?? null)}
                />
                {draft ? (
                  <div className="mt-3 flex items-center gap-3 rounded-xl border border-line bg-subtle p-3">
                    {previewUrl ? <img src={previewUrl} alt="" className="size-14 rounded-lg object-cover" /> : <FileText className="size-6 text-accent" />}
                    <p className="min-w-0 truncate text-sm font-semibold">{draft.file.name}</p>
                  </div>
                ) : null}
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                className="min-h-12 rounded-xl bg-blue px-6 text-base font-extrabold text-white shadow-md transition-transform duration-150 ease-out active:scale-[0.96]"
                onClick={() => {
                  runRef.current += 1;
                  setText("");
                  takeFile(null);
                  setReport(null);
                  setError("");
                  setStatus("");
                  setBusy(false);
                }}
              >
                입력 지우기
              </button>
              <button
                type="button"
                disabled={!canRun}
                className="min-h-12 rounded-xl bg-danger px-6 text-base font-extrabold text-white shadow-md transition-transform duration-150 ease-out active:scale-[0.96] disabled:opacity-40"
                onClick={() => void analyze(tab === "ocr")}
              >
                {busy ? "판독하는 중" : "AI 판독 시작"}
              </button>
            </div>
            {error ? <p className="mt-3 text-sm font-semibold text-danger">{error}</p> : null}
            <ScanStage running={busy} status={status} previewUrl={previewUrl} onSkip={() => (skipRef.current = true)} />
          </div>
        </section>

        {report ? <ReportView report={report} /> : null}
        <ReadingNotes />
        <AdSlot place="bottom" />
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-sm text-muted">
          <p>
            <span translate="no">{SITE.domain}</span>
            {" · "}
            <a className="font-semibold text-ink underline" href={`mailto:${SITE.email}`} translate="no">
              {SITE.email}
            </a>
          </p>
          <p>결과는 1차 판독입니다. 학교 처벌이나 법적 판별의 증거가 아닙니다.</p>
        </footer>
      </div>
    </div>
  );
}
