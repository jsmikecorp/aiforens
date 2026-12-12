import type { ErrorComponentProps } from "@tanstack/react-router";

const FALLBACK_MESSAGE = "예기치 않은 문제가 생겼습니다. 페이지를 다시 열어 보세요.";

function errorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === "string" && error) return error;
  return FALLBACK_MESSAGE;
}

export function AppErrorComponent({ error }: ErrorComponentProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-paper px-6 text-center text-ink">
      <h1 className="font-serif text-2xl font-semibold">페이지를 열지 못했습니다</h1>
      <p className="max-w-md text-sm break-words text-muted">{errorMessage(error)}</p>
    </main>
  );
}
