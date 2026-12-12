import { useEffect, useRef, useState } from "react";

const STEPS = [
  { name: "글을 받음", detail: "댓글, 카카오톡, 채팅, 파일" },
  { name: "문장을 나눔", detail: "이름과 시간을 제거" },
  { name: "표현을 셈", detail: "반복되는 말과 문장 길이" },
  { name: "점수를 맞춤", detail: "파일 기록과 함께 정리" },
] as const;

export function ScanStage({
  running,
  status,
  previewUrl,
  onSkip,
}: {
  running: boolean;
  status: string;
  previewUrl: string | null;
  onSkip: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!running) return;
    document.getElementById("scan-stage")?.scrollIntoView({ behavior: "smooth", block: "center" });
    setStep(0);
    const id = window.setInterval(() => {
      setStep((current) => (current >= STEPS.length - 1 ? current : current + 1));
    }, 1200);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!running || previewUrl) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let t = 0;

    function draw() {
      const node = canvasRef.current;
      if (!node || !ctx) return;
      const rect = node.parentElement?.getBoundingClientRect();
      const w = Math.max(280, Math.floor(rect?.width ?? 320));
      const h = Math.max(180, Math.floor(rect?.height ?? 220));
      if (node.width !== w || node.height !== h) {
        node.width = w;
        node.height = h;
      }
      ctx.fillStyle = "#040812";
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(34, 211, 238, 0.09)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 24) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const laserY = ((Math.sin(t) + 1) / 2) * (h - 84) + 22;
      for (let i = 0; i < 7; i += 1) {
        const ly = 26 + i * 18;
        const lw = (w - 150) * (0.48 + ((i * 37) % 45) / 100);
        const near = Math.abs(laserY - ly) < 16;
        ctx.fillStyle = near ? "rgba(34, 211, 238, 0.75)" : "rgba(148, 163, 184, 0.28)";
        ctx.fillRect(28, ly, lw, 5);
        if (near) {
          ctx.beginPath();
          ctx.arc(28 + lw + 10, ly + 2, 4, 0, Math.PI * 2);
          ctx.fillStyle = "#10b981";
          ctx.fill();
        }
      }

      const grad = ctx.createLinearGradient(0, laserY - 10, 0, laserY + 10);
      grad.addColorStop(0, "rgba(34, 211, 238, 0)");
      grad.addColorStop(0.5, "rgba(16, 185, 129, 0.9)");
      grad.addColorStop(1, "rgba(34, 211, 238, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, laserY - 10, w, 20);

      const cx = w - 58;
      const cy = 58;
      ctx.strokeStyle = "rgba(34, 211, 238, 0.85)";
      ctx.beginPath();
      ctx.arc(cx, cy, 28, t, t + Math.PI * 1.35);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 16, -t, -t + Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#22d3ee";
      ctx.fill();

      const bars = 22;
      const bw = (w - 56) / bars;
      for (let i = 0; i < bars; i += 1) {
        const bh = 6 + Math.abs(Math.sin(t * 2.4 + i * 0.5)) * 28;
        ctx.fillStyle = i % 3 === 0 ? "#10b981" : "#22d3ee";
        ctx.fillRect(28 + i * bw, h - 12 - bh, Math.max(3, bw - 4), bh);
      }

      if (reduce) return;
      t += 0.045;
      frame = window.requestAnimationFrame(draw);
    }

    draw();
    return () => window.cancelAnimationFrame(frame);
  }, [running, previewUrl]);

  if (!running) return null;

  const progress = Math.round(((step + 1) / STEPS.length) * 100);

  return (
    <section id="scan-stage" className="mt-6 rounded-2xl border border-slate-800 bg-hud p-5 text-white shadow-md" aria-live="polite">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <p className="inline-flex items-center gap-2 text-sm font-bold text-cyan">
          <span className="pulse-dot size-2 rounded-full bg-safe" />
          판독하는 중
        </p>
        <button type="button" className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-1.5 text-xs font-semibold" onClick={onSkip}>
          바로 결과 보기
        </button>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_1fr]">
        <div className="relative min-h-56 overflow-hidden rounded-xl border border-slate-800 bg-hud">
          {previewUrl ? (
            <img src={previewUrl} alt="" className="mx-auto max-h-56 object-contain" />
          ) : (
            <canvas ref={canvasRef} className="h-56 w-full" />
          )}
          <span className="pointer-events-none absolute top-3 left-3 size-4 border-t-2 border-l-2 border-cyan" />
          <span className="pointer-events-none absolute top-3 right-3 size-4 border-t-2 border-r-2 border-cyan" />
          <span className="pointer-events-none absolute bottom-8 left-3 size-4 border-b-2 border-l-2 border-cyan" />
          <span className="pointer-events-none absolute right-3 bottom-8 size-4 border-r-2 border-b-2 border-cyan" />
          <span className="laser pointer-events-none absolute right-0 left-0 h-0.5 bg-cyan" />
          <p className="absolute right-3 bottom-2 left-3 text-xs font-semibold text-cyan">{status || "단서를 모으는 중입니다"}</p>
        </div>
        <div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <div className="h-2 bg-cyan transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
          <ol className="mt-3 space-y-2">
            {STEPS.map((item, index) => {
              const state = index < step ? "done" : index === step ? "now" : "wait";
              return (
                <li
                  key={item.name}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-2 ${
                    state === "now" ? "border-cyan bg-cyan/10" : state === "done" ? "border-safe bg-safe/10" : "border-slate-800"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold">
                      {index + 1}. {item.name}
                    </p>
                    <p className="text-xs text-slate-400">{item.detail}</p>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-slate-300">{state === "done" ? "완료" : state === "now" ? "진행" : "대기"}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
